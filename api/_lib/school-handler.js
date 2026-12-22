const crypto=require("crypto");
const {admin}=require("./supabase");
const {send,fail,method}=require("./http");
const {normalizeDisplayName,displayNameError}=require("./school-name");
const GAMES=new Set(["worm","quiz","sentence","spelling"]);
const BAD=/(?:fuck|f[u*]ck|shit|bitch|asshole|bastard|fan|jävlar|helvete|hora|fitta|kuk|knulla|hata|puta|mierda|joder|cabr[oó]n|coño)/iu;
function hash(s){return crypto.createHash("sha256").update(s).digest("hex")}
function secret(){return crypto.randomBytes(24).toString("base64url")}
function code(){return crypto.randomBytes(12).toString("hex").toUpperCase()}
function err(message,status=400){return Object.assign(new Error(message),{status})}
async function teacher(req){
 const token=(req.headers.authorization||"").replace(/^Bearer\s+/i,"");if(!token)throw err("Logga in med lärarkontot först.",401);
 const db=admin(),{data,error}=await db.auth.getUser(token);if(error||!data.user||!data.user.email_confirmed_at)throw err("Lärarinloggningen är ogiltig.",401);
 const allowedEmails=String(process.env.SCHOOL_TEACHER_EMAIL_ALLOWLIST||"").split(",").map(value=>value.trim().toLowerCase()).filter(Boolean);
 if(!allowedEmails.length)throw err("Skolläget är stängt tills en lärarlista har konfigurerats i Vercel.",503);
 if(!allowedEmails.includes(String(data.user.email||"").trim().toLowerCase()))throw err("E-postadressen är inte godkänd för läraråtkomst.",403);
 return {db,user:data.user};
}
async function ownedClass(db,userId,classId){
 const {data,error}=await db.from("school_classes").select("*").eq("id",classId).eq("teacher_id",userId).maybeSingle();
 if(error)throw error;if(!data)throw err("Klassen hittades inte.",404);return data;
}
module.exports=async function(req,res){
 if(req.method!=="POST")return method(req,res,"POST");
 try{
 const body=req.body||{},action=body.action,db=admin();
 if(["join","studentStatus","chooseGame","finishGame","requestNameChange"].includes(action))return await studentAction(db,body,res);
 const {user}=await teacher(req);const teacherId=user.id;
 if(action==="register"){
   const name=String(body.name||"").trim().slice(0,60);
   const {error}=await db.from("school_teachers").upsert({user_id:teacherId,display_name:name},{onConflict:"user_id"});
   if(error)throw error;return send(res,200,{ok:true});
 }
 if(action==="classes"){
   const {error}=await db.from("school_teachers").upsert({user_id:teacherId,display_name:""},{onConflict:"user_id"});if(error)throw error;
   const {data,error:e}=await db.from("school_classes").select("id,name,created_at").eq("teacher_id",teacherId).order("created_at");
   if(e)throw e;return send(res,200,{classes:data||[]});
 }
 if(action==="createClass"){
   const name=String(body.name||"").trim().replace(/\s+/g," ").slice(0,32);if(!name)throw err("Skriv ett klassnamn.");
   const {data,error}=await db.from("school_classes").insert({teacher_id:teacherId,name}).select("id,name").single();
   if(error){if(error.code==="23505")throw err("Du har redan en klass med det namnet.");throw error}return send(res,201,{class:data});
 }
 if(action==="createInvite"){
   const cls=await ownedClass(db,teacherId,body.classId),games=[...new Set(Array.isArray(body.games)?body.games:[])];
   if(!games.length||games.some(g=>!GAMES.has(g)))throw err("Välj minst ett giltigt spel.");
   const {data:previous,error:previousError}=await db.from("school_sessions").select("id").eq("class_id",cls.id).neq("state","ended");if(previousError)throw previousError;
   for(const old of previous||[]){const {error:e}=await db.from("school_sessions").update({state:"ended",ended_at:new Date().toISOString()}).eq("id",old.id);if(e)throw e}
   const {error:resetStudentsError}=await db.from("school_students").update({status:"pending",pending_nickname:null,reentry_hash:null,reentry_expires_at:null,current_game:null,game_locked:false,forced_stop:false}).eq("class_id",cls.id);if(resetStudentsError)throw resetStudentsError;
   const invite=code(),now=Date.now();
   const {data,error}=await db.from("school_sessions").insert({class_id:cls.id,invite_hash:hash(invite),invite_expires_at:new Date(now+60*60*1000).toISOString(),started_at:null,ends_at:null,state:"setup",selected_games:games}).select("id,invite_expires_at,ends_at,state,selected_games").single();
   if(error)throw error;return send(res,201,{session:data,invite_code:invite,join_url:"/skollage.html?join="+encodeURIComponent(invite)});
 }
 if(action==="roster"||action==="sessionControl"||action==="moderate"){
   const cls=await ownedClass(db,teacherId,body.classId);
   let q=db.from("school_sessions").select("*").eq("class_id",cls.id).order("created_at",{ascending:false}).limit(1);
   const {data:rows,error}=await q;if(error)throw error;const session=rows?.[0];if(!session)throw err("Ingen lektion har startat.",404);
   if(session.ends_at&&Date.now()>new Date(session.ends_at).getTime()&&session.state!=="ended"){await db.from("school_sessions").update({state:"ended",ended_at:new Date().toISOString()}).eq("id",session.id);session.state="ended";}
   if(action==="roster"){
     const {data,error:e}=await db.from("school_students").select("id,nickname,pending_nickname,status,current_game,assigned_game,joined_at").eq("session_id",session.id).order("joined_at");
     if(e)throw e;return send(res,200,{session:{id:session.id,state:session.state,ends_at:session.ends_at,invite_expires_at:session.invite_expires_at,selected_games:session.selected_games},students:data||[]});
   }
   if(action==="sessionControl"){
     if(!["start","pause","resume","end"].includes(body.command))throw err("Ogiltig sessionsåtgärd.");
     if(body.command==="start"){const {count,error:pendingError}=await db.from("school_students").select("id",{count:"exact",head:true}).eq("session_id",session.id).eq("status","pending");if(pendingError)throw pendingError;if(count)throw err("Godkänn eller ta bort väntande elever innan du startar lektionen.");}
     const state={start:"active",pause:"paused",resume:"active",end:"ended"}[body.command],patch={state};
     if(body.command==="start"){if(session.state!=="setup")throw err("Lektionen kan bara startas från vänteläget.");patch.started_at=new Date().toISOString();patch.ends_at=new Date(Date.now()+90*60*1000).toISOString();}
     if(state==="ended")patch.ended_at=new Date().toISOString();
     if(session.state==="ended")throw err("Lektionen är redan avslutad.");
     if(body.command==="pause"&&session.state!=="active")throw err("Lektionen kan bara pausas när den pågår.");
     if(body.command==="resume"&&session.state!=="paused")throw err("Lektionen är inte pausad.");
     const {error:e}=await db.from("school_sessions").update(patch).eq("id",session.id);if(e)throw e;
     if(state==="ended"){const {error:studentEndError}=await db.from("school_students").update({current_game:null,game_locked:false,forced_stop:true,reentry_hash:null,reentry_expires_at:null}).eq("session_id",session.id);if(studentEndError)throw studentEndError;}
     return send(res,200,{ok:true,state});
   }
   if(action==="moderate"){
     if(!["approve","block","stopGame","assignGame","issueReentry","approveNameChange","rejectNameChange"].includes(body.command))throw err("Ogiltig deltagaråtgärd.");
     const {data:student,error:e}=await db.from("school_students").select("id,nickname,pending_nickname,status,current_game,assigned_game,game_locked,forced_stop").eq("id",body.studentId).eq("session_id",session.id).single();if(e||!student)throw err("Eleven hittades inte.",404);
     if(body.command==="approve"){if(student.status!=="pending")throw err("Eleven väntar inte på godkännande.");const {error:x}=await db.from("school_students").update({status:"approved",game_locked:false,forced_stop:false}).eq("id",student.id);if(x)throw x;}
     if(body.command==="block"){const {error:x}=await db.from("school_students").update({status:"blocked",pending_nickname:null,access_hash:hash(secret()),reentry_hash:null,reentry_expires_at:null,current_game:null,game_locked:false,forced_stop:true}).eq("id",student.id);if(x)throw x;}
     if(body.command==="issueReentry"){const reentry=code();const {error:x}=await db.from("school_students").update({status:"blocked",pending_nickname:null,access_hash:hash(secret()),reentry_hash:hash(reentry),reentry_expires_at:new Date(Date.now()+60*60*1000).toISOString(),current_game:null,game_locked:false,forced_stop:true}).eq("id",student.id);if(x)throw x;return send(res,200,{ok:true,reentry_code:reentry,expires_in_minutes:60});}
     if(body.command==="approveNameChange"){
       if(!student.pending_nickname)throw err("Det finns inget namnförslag att godkänna.");
       const {error:x}=await db.from("school_students").update({nickname:student.pending_nickname,pending_nickname:null}).eq("id",student.id);
       if(x?.code==="23505")throw err("Namnet används redan av en annan elev i klassen. Be eleven föreslå ett annat namn.");
       if(x)throw x;
     }
     if(body.command==="rejectNameChange"){
       if(!student.pending_nickname)throw err("Det finns inget namnförslag att neka.");
       const {error:x}=await db.from("school_students").update({pending_nickname:null}).eq("id",student.id);if(x)throw x;
     }
     if(body.command==="stopGame"){const {error:x}=await db.from("school_students").update({current_game:null,game_locked:false,forced_stop:true}).eq("id",student.id);if(x)throw x;}
     if(body.command==="assignGame"){if(student.status!=="approved")throw err("Godkänn eleven innan du väljer spel.");if(!session.selected_games.includes(body.game))throw err("Spelet är inte tilldelat klassen.");const {error:x}=await db.from("school_students").update({current_game:body.game,assigned_game:body.game,game_locked:false,forced_stop:false}).eq("id",student.id);if(x)throw x;}
     return send(res,200,{ok:true});
   }
   throw err("Okänd åtgärd.");
 }}catch(e){return fail(res,e)}
};
async function studentAction(db,body,res){
 const action=body.action;
 let session=null,reentryStudent=null;
 if(action==="join"){
   const invite=String(body.invite||body.code||"").trim().toUpperCase();
   if(!invite)throw err("Skriv klassens inbjudningskod.");
   const digest=hash(invite);
   const {data:sessions,error}=await db.from("school_sessions").select("id,class_id,state,ends_at,invite_expires_at,selected_games").eq("invite_hash",digest).limit(1);
   if(error)throw error;
   session=sessions?.[0]||null;
   if(!session){
     const {data:students,error:studentError}=await db.from("school_students").select("id,session_id,class_id,nickname,status,reentry_expires_at").eq("reentry_hash",digest).limit(1);
     if(studentError)throw studentError;
     reentryStudent=students?.[0]||null;
     if(reentryStudent&&reentryStudent.reentry_expires_at&&Date.now()<new Date(reentryStudent.reentry_expires_at).getTime()){
       const {data:row,error:e}=await db.from("school_sessions").select("id,class_id,state,ends_at,invite_expires_at,selected_games").eq("id",reentryStudent.session_id).maybeSingle();
       if(e)throw e;session=row||null;
     }else reentryStudent=null;
   }
   if(!session||session.state==="ended"||(session.state==="active"&&session.ends_at&&Date.now()>new Date(session.ends_at).getTime()))throw err("Inbjudan eller återanslutningskod har gått ut. Be läraren om en ny.",410);
   if(!reentryStudent&&Date.now()>new Date(session.invite_expires_at).getTime())throw err("Inbjudan har gått ut. Be läraren om en ny kod.",410);
   const nickname=normalizeDisplayName(body.nickname);
   const nicknameError=displayNameError(nickname);if(nicknameError)throw err(nicknameError);
   const access=secret();let data,e;
   if(reentryStudent){
     if(reentryStudent.nickname.toLocaleLowerCase("sv-SE")!==nickname.toLocaleLowerCase("sv-SE"))throw err("Använd ditt tidigare visningsnamn i klassen.");
     const result=await db.from("school_students").update({access_hash:hash(access),status:"pending",pending_nickname:null,reentry_hash:null,reentry_expires_at:null,current_game:null,assigned_game:null,game_locked:false,forced_stop:false,joined_at:new Date().toISOString()}).eq("id",reentryStudent.id).select("id,status").single();data=result.data;e=result.error;
   }else{
     const {data:existing,error:lookupError}=await db.from("school_students").select("id,nickname,status,session_id").eq("class_id",session.class_id);
     if(lookupError)throw lookupError;
     const prior=(existing||[]).find(x=>x.nickname.toLocaleLowerCase("sv-SE")===nickname.toLocaleLowerCase("sv-SE"));
     if(prior?.status==="blocked")throw err("Be läraren om en personlig återanslutningskod.");
     if(prior&&prior.session_id===session.id)throw err("Namnet används redan i lektionen. Välj ett annat.");
     if(prior){const result=await db.from("school_students").update({session_id:session.id,access_hash:hash(access),status:"pending",pending_nickname:null,current_game:null,assigned_game:null,game_locked:false,forced_stop:false,joined_at:new Date().toISOString()}).eq("id",prior.id).select("id,status").single();data=result.data;e=result.error;}
     else{const result=await db.from("school_students").insert({session_id:session.id,class_id:session.class_id,nickname,access_hash:hash(access),status:"pending"}).select("id,status").single();data=result.data;e=result.error;}
   }
   if(e)throw e;return send(res,201,{student:data,access_token:access,state:session.state});
 }
 const access=reqToken(body);if(!access)throw err("Elevsessionen saknas.",401);
 const {data:student,error:e}=await db.from("school_students").select("id,session_id,class_id,nickname,pending_nickname,status,current_game,assigned_game,game_locked,forced_stop").eq("access_hash",hash(access)).maybeSingle();
 if(e||!student)throw err("Elevsessionen är ogiltig.",401);
 if(student.status==="blocked")throw err("Läraren behöver ge dig en ny personlig kod.",403);
 const {data:activeSession,error:sessionError}=await db.from("school_sessions").select("id,class_id,state,ends_at,selected_games").eq("id",student.session_id).maybeSingle();
 if(sessionError)throw sessionError;
 session=activeSession;
 if(!session||session.state==="ended"||(session.state==="active"&&session.ends_at&&Date.now()>new Date(session.ends_at).getTime()))throw err("Lektionssessionen har avslutats. Be läraren om en ny inbjudan.",410);
 if(action==="studentStatus")return send(res,200,{status:student.status,session_state:session.state,games:session.selected_games,ends_at:session.ends_at,nickname:student.nickname,pending_nickname:student.pending_nickname,current_game:student.current_game,assigned_game:student.assigned_game,game_locked:student.game_locked,forced_stop:student.forced_stop});
 if(action==="requestNameChange"){
   if(student.status!=="approved")throw err("Du måste vara godkänd av läraren innan du kan föreslå ett nytt namn.",403);
   if(session.state!=="active")throw err("Du kan föreslå ett nytt namn när lektionen pågår.");
   if(student.pending_nickname)throw err("Ditt tidigare namnförslag väntar redan på läraren.");
   const nextName=normalizeDisplayName(body.nickname),nameError=displayNameError(nextName);if(nameError)throw err(nameError);
   if(nextName.toLocaleLowerCase("sv-SE")===student.nickname.toLocaleLowerCase("sv-SE"))throw err("Det nya namnet är samma som ditt nuvarande namn.");
   const {data:others,error:lookupError}=await db.from("school_students").select("id,nickname,pending_nickname").eq("class_id",session.class_id).neq("id",student.id);
   if(lookupError)throw lookupError;
   const normalized=nextName.toLocaleLowerCase("sv-SE");
   if((others||[]).some(other=>[other.nickname,other.pending_nickname].filter(Boolean).some(value=>value.toLocaleLowerCase("sv-SE")===normalized)))throw err("Namnet är redan upptaget eller föreslaget av en annan elev.");
   const {error:updateError}=await db.from("school_students").update({pending_nickname:nextName}).eq("id",student.id).is("pending_nickname",null);
   if(updateError)throw updateError;
   return send(res,200,{ok:true,pending_nickname:nextName});
 }
 if(action==="chooseGame"){
   if(session.state!=="active")throw err("Lektionen är pausad eller avslutad.");
   if(student.status!=="approved")throw err("Vänta på lärarens godkännande.");
   if(!session.selected_games.includes(body.game))throw err("Spelet är inte tilldelat.");
   if(student.assigned_game&&student.assigned_game!==body.game)throw err("Din lärare har valt ett bestämt spel åt dig.");
   if(student.game_locked){if(student.current_game!==body.game)throw err("Slutför spelomgången innan du väljer ett annat spel.");return send(res,200,{ok:true});}
   const {data:started,error:x}=await db.from("school_students").update({current_game:body.game,game_locked:true,forced_stop:false}).eq("id",student.id).eq("game_locked",false).select("id").maybeSingle();
   if(x)throw x;if(!started)throw err("Ett annat spel har redan startats. Slutför omgången först.",409);
   return send(res,200,{ok:true});
 }
 if(action==="finishGame"){
   if(session.state!=="active"||student.status!=="approved")throw err("Lektionen är inte aktiv.");
   if(!student.current_game||student.current_game!==body.game||!student.game_locked)throw err("Det spelet är inte aktivt.");
   const {data:finished,error:x}=await db.from("school_students").update({current_game:null,game_locked:false,forced_stop:false}).eq("id",student.id).eq("current_game",body.game).eq("game_locked",true).select("id").maybeSingle();
   if(x)throw x;if(!finished)throw err("Spelet avslutades redan eller avbröts av läraren.",409);
   return send(res,200,{ok:true});
 }
 throw err("Okänd åtgärd.");
}
function reqToken(body){return String(body.access_token||"")}

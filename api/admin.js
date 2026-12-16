const {createClient}=require("@supabase/supabase-js");
const {send,fail,method}=require("./_lib/http");

const ADMIN_EMAIL="spanskasidan.kontakt@gmail.com";
const UUID=/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
const USERNAME=/^[a-zA-Z0-9_-]{3,30}$/;
const REQUEST_TYPES=new Set(["access","deletion","correction","other"]);
const REQUEST_STATUSES=new Set(["new","in_progress","completed"]);
const SCORE_REASONS=new Set(["invalid","inappropriate","test","other"]);

function client(){
  const url=process.env.SUPABASE_URL, key=process.env.SUPABASE_SECRET_KEY;
  if(!url||!key)throw Object.assign(new Error("Adminverktyget saknar serverkonfiguration."),{status:503});
  return createClient(url,key,{auth:{autoRefreshToken:false,persistSession:false}});
}
async function requireAdmin(req){
  const token=(req.headers.authorization||"").replace(/^Bearer\\s+/i,"");
  if(!token)throw Object.assign(new Error("Logga in som administratör."),{status:401});
  const db=client();
  const [{data:claimsData,error:claimsError},{data:userData,error:userError}]=await Promise.all([
    db.auth.getClaims(token),db.auth.getUser(token)
  ]);
  const u=userData?.user;
  if(claimsError||userError||!u||u.email?.toLowerCase()!==ADMIN_EMAIL||!u.email_confirmed_at)
    throw Object.assign(new Error("Admininloggningen är inte giltig."),{status:403});
  if(claimsData?.claims?.aal!=="aal2")
    throw Object.assign(new Error("Bekräfta även koden i autentiseringsappen."),{status:403});
  return {db,user:u};
}
async function audit(db,actor,action,{targetType=null,targetLabel=null,reason=null}={}){
  const {error}=await db.from("admin_audit_log").insert({
    actor_id:actor.id,action,target_type:targetType,target_label:targetLabel,reason
  });
  if(error)throw Object.assign(new Error("Åtgärden kunde inte loggas. Kontrollera att adminmigrationen är installerad."),{status:503});
}
async function listScores(db){
  const columns="id,user_id,score,total,created_at,admin_hidden_at,admin_hidden_reason";
  const [quiz,games]=await Promise.all([
    db.from("quiz_results").select(columns).order("created_at",{ascending:false}).limit(100),
    db.from("game_highscores").select(columns+",game").order("created_at",{ascending:false}).limit(300)
  ]);
  if(quiz.error||games.error)throw Object.assign(new Error("Highscorelistan är inte tillgänglig. Kontrollera att adminmigrationen är installerad."),{status:503});
  const rows=[...(quiz.data||[]).map(r=>({...r,game:"quiz"})),...(games.data||[])];
  const ids=[...new Set(rows.map(r=>r.user_id))];
  const {data:profiles,error}=ids.length?await db.from("profiles").select("id,nickname").in("id",ids):{data:[],error:null};
  if(error)throw error;
  const names=new Map((profiles||[]).map(p=>[p.id,p.nickname]));
  return rows.sort((a,b)=>new Date(b.created_at)-new Date(a.created_at)).slice(0,200).map(r=>({
    id:r.id,game:r.game,nickname:names.get(r.user_id)||"Spelare",score:r.score,total:r.total,
    created_at:r.created_at,hidden:Boolean(r.admin_hidden_at),reason:r.admin_hidden_reason||null
  }));
}
module.exports=async(req,res)=>{
  res.setHeader("Cache-Control","no-store, private");
  try{
    const {db,user}=await requireAdmin(req);
    if(req.method==="GET"){
      if(!method(req,res,"GET"))return;
      const view=String(req.query?.view||"summary");
      if(view==="summary"){
        const [profiles,children,suspended,quizScores,gameScores,requests]=await Promise.all([
          db.from("profiles").select("id",{count:"exact",head:true}).eq("role","parent"),
          db.from("profiles").select("id",{count:"exact",head:true}).eq("role","child"),
          db.from("profiles").select("id",{count:"exact",head:true}).not("admin_suspended_at","is",null),
          db.from("quiz_results").select("id",{count:"exact",head:true}),
          db.from("game_highscores").select("id",{count:"exact",head:true}),
          db.from("admin_privacy_requests").select("id",{count:"exact",head:true}).neq("status","completed")
        ]);
        const errors=[profiles,children,suspended,quizScores,gameScores,requests].filter(x=>x.error);
        if(errors.length)throw Object.assign(new Error("Översikten är inte tillgänglig. Kontrollera att adminmigrationen är installerad."),{status:503});
        return send(res,200,{summary:{parents:profiles.count||0,children:children.count||0,suspended:suspended.count||0,highscores:(quizScores.count||0)+(gameScores.count||0),openPrivacyRequests:requests.count||0}});
      }
      if(view==="users"){
        const {data,error}=await db.from("profiles").select("id,username,nickname,role,parent_id,created_at,admin_suspended_at").order("created_at",{ascending:false}).limit(500);
        if(error)throw error;
        return send(res,200,{users:(data||[]).map(p=>({id:p.id,username:p.username,nickname:p.nickname,role:p.role,parent_id:p.parent_id,created_at:p.created_at,suspended:Boolean(p.admin_suspended_at)}))});
      }
      if(view==="scores")return send(res,200,{scores:await listScores(db)});
      if(view==="privacy"){
        const {data,error}=await db.from("admin_privacy_requests").select("id,request_type,account_username,status,received_on,created_at,updated_at,completed_at").order("received_on",{ascending:false}).limit(250);
        if(error)throw error;
        return send(res,200,{requests:data||[]});
      }
      if(view==="audit"){
        const {data,error}=await db.from("admin_audit_log").select("action,target_type,target_label,reason,created_at").order("created_at",{ascending:false}).limit(100);
        if(error)throw error;
        return send(res,200,{events:data||[]});
      }
      throw Error("Okänd adminvy.");
    }
    if(!method(req,res,"POST"))return;
    const body=req.body||{};
    if(body.action==="session"){
      if(!["sign_in","sign_out"].includes(body.event))throw Error("Ogiltig sessionshändelse.");
      await audit(db,user,body.event);
      return send(res,200,{ok:true});
    }
    if(body.action==="user_status"){
      if(!UUID.test(String(body.id||""))||!["suspend","restore"].includes(body.status))throw Error("Kontrollera kontovalet.");
      const {data:profile,error:readError}=await db.from("profiles").select("id,username,role").eq("id",body.id).maybeSingle();
      if(readError)throw readError;
      if(!profile)throw Object.assign(new Error("Kontot hittades inte."),{status:404});
      const suspended=body.status==="suspend";
      const {data,error}=await db.from("profiles").update({admin_suspended_at:suspended?new Date().toISOString():null}).eq("id",profile.id).select("id").maybeSingle();
      if(error||!data)throw error||new Error("Kontostatusen ändrades inte.");
      await audit(db,user,suspended?"user_suspended":"user_restored",{targetType:"account",targetLabel:profile.username});
      return send(res,200,{ok:true});
    }
    if(body.action==="score_status"){
      const game=String(body.game||"");
      if(!["quiz","worm","sentence","spelling"].includes(game)||!/^\\d+$/.test(String(body.id||""))||!["hide","restore"].includes(body.status))throw Error("Kontrollera highscorevalet.");
      const hidden=body.status==="hide";
      const reason=String(body.reason||"");
      if(hidden&&!SCORE_REASONS.has(reason))throw Error("Välj en orsak till att dölja resultatet.");
      const table=game==="quiz"?"quiz_results":"game_highscores";
      let query=db.from(table).update({admin_hidden_at:hidden?new Date().toISOString():null,admin_hidden_reason:hidden?reason:null}).eq("id",Number(body.id));
      if(game!=="quiz")query=query.eq("game",game);
      const {data,error}=await query.select("id,user_id").maybeSingle();
      if(error||!data)throw error||Object.assign(new Error("Resultatet hittades inte."),{status:404});
      await audit(db,user,hidden?"score_hidden":"score_restored",{targetType:"score",targetLabel:game+":"+body.id,reason:hidden?reason:null});
      return send(res,200,{ok:true});
    }
    if(body.action==="privacy_create"){
      const type=String(body.requestType||""),account=body.username?String(body.username).trim():"";
      if(!REQUEST_TYPES.has(type)||account&&!USERNAME.test(account))throw Error("Kontrollera ärendetyp och användarnamn.");
      const {data,error}=await db.from("admin_privacy_requests").insert({request_type:type,account_username:account||null,created_by:user.id}).select("id").single();
      if(error)throw error;
      await audit(db,user,"privacy_request_created",{targetType:"privacy_request",targetLabel:data.id});
      return send(res,201,{ok:true,id:data.id});
    }
    if(body.action==="privacy_update"){
      if(!UUID.test(String(body.id||""))||!REQUEST_STATUSES.has(body.status))throw Error("Kontrollera ärendestatusen.");
      const completed=body.status==="completed";
      const {data,error}=await db.from("admin_privacy_requests").update({status:body.status,updated_at:new Date().toISOString(),completed_at:completed?new Date().toISOString():null}).eq("id",body.id).select("id").maybeSingle();
      if(error||!data)throw error||Object.assign(new Error("Integritetsärendet hittades inte."),{status:404});
      await audit(db,user,"privacy_request_updated",{targetType:"privacy_request",targetLabel:body.id});
      return send(res,200,{ok:true});
    }
    throw Error("Okänd adminåtgärd.");
  }catch(e){return fail(res,e);}
};

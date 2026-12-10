const {user,isTestAccount}=require("./_lib/supabase");
const {send,fail}=require("./_lib/http");
const LEVELS=["beginner","easy","medium","advanced"];
const LEVEL_SET=new Set(LEVELS);
const UUID=/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
const WORD=/^[a-záéíóúüñ]{1,48}$/iu;
const problem=(message,status=400)=>Object.assign(new Error(message),{status});
const denied=message=>{throw problem(message,403);};
const emptyLevel=()=>({sessionsStarted:0,sessionsCompleted:0,questionsPracticed:0,correctAttempts:0,incorrectAttempts:0,hardestWords:[],strongWords:[]});
function emptyProgress(){return{sessionsStarted:0,sessionsCompleted:0,questionsPracticed:0,correctAttempts:0,incorrectAttempts:0,byLevel:Object.fromEntries(LEVELS.map(level=>[level,emptyLevel()]))};}
async function selectedPlayer(ctx,id){
 if(ctx.profile.role==="child"){if(id&&id!==ctx.user.id)denied("Du kan bara se din egen övningshistorik.");return{id:ctx.user.id,nickname:ctx.profile.nickname,role:"child"};}
 if(ctx.profile.role!=="parent")denied("Kontotypen har inte åtkomst till övningshistorik.");
 if(!id||id===ctx.user.id)return{id:ctx.user.id,nickname:ctx.profile.nickname,role:"parent"};
 const {data,error}=await ctx.client.from("profiles").select("id,nickname,role").eq("id",id).eq("parent_id",ctx.user.id).eq("role","child").maybeSingle();
 if(error)throw error;if(!data)denied("Du kan bara se ditt eget konto och barnkonton i din familj.");return data;
}
async function playersFor(ctx){
 if(ctx.profile.role==="child")return[{id:ctx.user.id,nickname:ctx.profile.nickname,role:"child"}];
 if(ctx.profile.role!=="parent")denied("Kontotypen har inte åtkomst till övningshistorik.");
 const {data,error}=await ctx.client.from("profiles").select("id,nickname,role").eq("parent_id",ctx.user.id).eq("role","child").order("created_at",{ascending:true});
 if(error)throw error;return[{id:ctx.user.id,nickname:ctx.profile.nickname,role:"parent"},...(data||[])];
}
async function summary(ctx,userId){
 const [sr,ar]=await Promise.all([
  ctx.client.from("spelling_practice_sessions").select("id,level,score,completed_at").eq("user_id",userId).order("started_at",{ascending:false}).limit(10000),
  ctx.client.from("spelling_practice_attempts").select("session_id,level,word_id,swedish,is_correct").eq("user_id",userId).limit(20000)
 ]);
 if(sr.error)throw sr.error;if(ar.error)throw ar.error;
 const sessions=sr.data||[],attempts=ar.data||[],byLevel=Object.fromEntries(LEVELS.map(level=>[level,emptyLevel()])),words=new Map(),practiced=new Set();
 for(const session of sessions){const stats=byLevel[session.level];if(!stats)continue;stats.sessionsStarted++;if(session.completed_at)stats.sessionsCompleted++;}
 for(const attempt of attempts){
  const stats=byLevel[attempt.level];if(!stats||!WORD.test(attempt.word_id))continue;
  const key=attempt.level+":"+attempt.word_id,entry=words.get(key)||{id:attempt.word_id,es:attempt.word_id,sv:attempt.swedish||"",correctCount:0,incorrectCount:0};
  if(!entry.sv&&attempt.swedish)entry.sv=attempt.swedish;
  if(attempt.is_correct){stats.correctAttempts++;entry.correctCount++;}else{stats.incorrectAttempts++;entry.incorrectCount++;}
  words.set(key,entry);practiced.add(key);
 }
 for(const key of practiced){const level=key.slice(0,key.indexOf(":"));byLevel[level].questionsPracticed++;}
 for(const level of LEVELS){
  const rows=[...words.entries()].filter(([key])=>key.startsWith(level+":")).map(([,row])=>row);
  const accuracy=row=>row.correctCount/(row.correctCount+row.incorrectCount);
  byLevel[level].hardestWords=rows.filter(row=>row.incorrectCount>0).sort((a,b)=>b.incorrectCount-a.incorrectCount||accuracy(a)-accuracy(b)||a.correctCount-b.correctCount).slice(0,5);
  byLevel[level].strongWords=rows.filter(row=>row.correctCount>0).sort((a,b)=>b.correctCount-a.correctCount||accuracy(b)-accuracy(a)||a.incorrectCount-b.incorrectCount).slice(0,5);
 }
 const totals=LEVELS.reduce((all,level)=>{const item=byLevel[level];for(const key of ["sessionsStarted","sessionsCompleted","questionsPracticed","correctAttempts","incorrectAttempts"])all[key]+=item[key];return all;},{sessionsStarted:0,sessionsCompleted:0,questionsPracticed:0,correctAttempts:0,incorrectAttempts:0});
 return{...totals,byLevel};
}
module.exports=async(req,res)=>{try{
 const ctx=await user(req);
 if(req.method==="GET"){const players=await playersFor(ctx),id=typeof req.query?.player==="string"?req.query.player:null,player=await selectedPlayer(ctx,id);return send(res,200,{players,selectedPlayerId:player.id,selectedPlayer:player,progress:isTestAccount(ctx)?emptyProgress():await summary(ctx,player.id)});}
 if(req.method!=="POST"){res.setHeader("Allow","GET, POST");return send(res,405,{error:"Metoden stöds inte."});}
 if(!["parent","child"].includes(ctx.profile.role))denied("Kontotypen har inte åtkomst till övningshistorik.");
 const b=req.body||{};
 if(b.action==="start"){
  if(typeof b.sessionId!=="string"||!UUID.test(b.sessionId)||!LEVEL_SET.has(b.level)||!Array.isArray(b.wordIds)||b.wordIds.length!==15||new Set(b.wordIds).size!==15||b.wordIds.some(id=>typeof id!=="string"||!WORD.test(id)))throw problem("Rundan innehåller ogiltiga ord.");
  if(isTestAccount(ctx))return send(res,201,{ok:true,testMode:true,saved:false});
  const {error}=await ctx.client.from("spelling_practice_sessions").insert({id:b.sessionId,user_id:ctx.user.id,level:b.level,word_ids:b.wordIds});
  if(error?.code==="23505"){const {data:old,error:e}=await ctx.client.from("spelling_practice_sessions").select("level,word_ids").eq("id",b.sessionId).eq("user_id",ctx.user.id).maybeSingle();if(e)throw e;if(old?.level===b.level&&JSON.stringify(old.word_ids)===JSON.stringify(b.wordIds))return send(res,200,{ok:true,duplicate:true});}
  if(error)throw error;return send(res,201,{ok:true});
 }
 if(b.action==="answer"){
  if(typeof b.attemptId!=="string"||!UUID.test(b.attemptId)||typeof b.sessionId!=="string"||!UUID.test(b.sessionId)||!LEVEL_SET.has(b.level)||!WORD.test(b.wordId||"")||typeof b.correct!=="boolean"||(b.swedish!=null&&(typeof b.swedish!=="string"||b.swedish.length>100)))throw problem("Svaret innehåller ogiltiga uppgifter.");
  if(isTestAccount(ctx))return send(res,201,{ok:true,testMode:true,saved:false});
  const {data:session,error:se}=await ctx.client.from("spelling_practice_sessions").select("level,word_ids,completed_at").eq("id",b.sessionId).eq("user_id",ctx.user.id).maybeSingle();if(se)throw se;if(!session)denied("Övningsrundan hittades inte för ditt konto.");if(session.completed_at)throw problem("Rundan är redan avslutad.",409);if(session.level!==b.level||!session.word_ids.includes(b.wordId))throw problem("Ordet hör inte till den här rundan.");
  const row={id:b.attemptId,session_id:b.sessionId,user_id:ctx.user.id,level:b.level,word_id:b.wordId,swedish:b.swedish||null,is_correct:b.correct};
  const {error}=await ctx.client.from("spelling_practice_attempts").insert(row);
  if(error?.code==="23505"){const {data:old,error:e}=await ctx.client.from("spelling_practice_attempts").select("session_id,level,word_id,is_correct").eq("id",b.attemptId).eq("user_id",ctx.user.id).maybeSingle();if(e)throw e;if(old&&old.session_id===b.sessionId&&old.level===b.level&&old.word_id===b.wordId&&old.is_correct===b.correct)return send(res,200,{ok:true,duplicate:true});}
  if(error)throw error;return send(res,201,{ok:true});
 }
 if(b.action==="complete"){
  if(typeof b.sessionId!=="string"||!UUID.test(b.sessionId))throw problem("Rundans ID är ogiltigt.");
  if(isTestAccount(ctx))return send(res,200,{ok:true,testMode:true,saved:false});
  const {data:session,error:se}=await ctx.client.from("spelling_practice_sessions").select("level,completed_at,score,word_ids").eq("id",b.sessionId).eq("user_id",ctx.user.id).maybeSingle();if(se)throw se;if(!session)denied("Övningsrundan hittades inte för ditt konto.");if(session.completed_at)return send(res,200,{ok:true,score:session.score,total:session.word_ids.length,alreadyCompleted:true});
  const {data:answers,error:ae}=await ctx.client.from("spelling_practice_attempts").select("word_id,is_correct").eq("session_id",b.sessionId).eq("user_id",ctx.user.id).eq("level",session.level);if(ae)throw ae;
  const rows=answers||[],answered=new Set(rows.map(a=>a.word_id)),total=session.word_ids.length;if(answered.size!==total)throw problem("Alla ord behöver besvaras innan rundan avslutas.",409);
  const score=rows.filter(a=>a.is_correct).length;
  const {error}=await ctx.client.from("spelling_practice_sessions").update({score,total,completed_at:new Date().toISOString()}).eq("id",b.sessionId).eq("user_id",ctx.user.id).is("completed_at",null);if(error)throw error;
  return send(res,200,{ok:true,score,total});
 }
 throw problem("Åtgärden stöds inte.");
}catch(error){return fail(res,error);}};

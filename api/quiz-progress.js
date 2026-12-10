const {user,isTestAccount}=require("./_lib/supabase");
const {send,fail}=require("./_lib/http");

const LEVELS=["beginner","easy","medium","advanced"];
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
async function summarize(ctx,userId){
 const {data,error}=await ctx.client.from("quiz_sessions").select("id,questions,completed_at,created_at").eq("user_id",userId).order("created_at",{ascending:false}).limit(10000);
 if(error)throw error;
 const byLevel=Object.fromEntries(LEVELS.map(level=>[level,emptyLevel()])),words=new Map(),practiced=new Set();
 for(const session of data||[]){
  if(!Array.isArray(session.questions))continue;
  const level=session.questions.find(question=>LEVELS.includes(question.level))?.level;
  const stats=byLevel[level];if(!stats)continue;
  stats.sessionsStarted++;if(session.completed_at)stats.sessionsCompleted++;
  for(const question of session.questions){
   if(question.level!==level||typeof question.wordId!=="string"||typeof question.isCorrect!=="boolean")continue;
   practiced.add(level+":"+question.wordId);
   const key=level+":"+question.wordId,item=words.get(key)||{id:question.wordId,es:String(question.spanish||""),sv:String(question.swedish||""),correctCount:0,incorrectCount:0};
   if(question.isCorrect){stats.correctAttempts++;item.correctCount++;}else{stats.incorrectAttempts++;item.incorrectCount++;}
   words.set(key,item);
  }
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
 if(req.method!=="GET"){res.setHeader("Allow","GET");return send(res,405,{error:"Metoden stöds inte."});}
 const players=await playersFor(ctx),id=typeof req.query?.player==="string"?req.query.player:null,player=await selectedPlayer(ctx,id);
 return send(res,200,{players,selectedPlayerId:player.id,selectedPlayer:player,progress:isTestAccount(ctx)?emptyProgress():await summarize(ctx,player.id)});
}catch(error){return fail(res,error);}};

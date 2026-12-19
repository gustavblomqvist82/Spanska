const {user,isTestAccount}=require("./_lib/supabase");
const {send,fail,method}=require("./_lib/http");

const GAMES=new Set(["quiz","worm","sentence","spelling"]);
const UUID=/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
function validResult(game,score,total){
  if(!GAMES.has(game)||!Number.isInteger(score)||score<0||score>10000)return false;
  if(game==="worm")return total===null;
  if(!Number.isInteger(total)||score>total)return false;
  if(game==="sentence")return total>0;
  if(game==="spelling")return total===15;
  return false;
}
module.exports=async(req,res)=>{
  try{
    if(req.query?.admin==="1")return require("./_lib/admin-handler")(req,res);
    if(req.query?.feature==="snake-room"||req.body?.feature==="snake-room")return require("./_lib/snake-room-handler")(req,res);
    const ctx=await user(req);
    if(req.method==="GET"){
      if(!method(req,res,"GET"))return;
      const game=String(req.query?.game||"");
      if(!GAMES.has(game))throw Error("Ogiltigt spel.");
      const scoresTable=game==="quiz"?"quiz_results":"game_highscores";
      const buildQuery=()=>{let q=ctx.client.from(scoresTable).select("user_id,score,total,created_at");if(game!=="quiz")q=q.eq("game",game);return q.order("score",{ascending:false}).order("total",{ascending:false,nullsFirst:false}).order("created_at",{ascending:true}).limit(5000);};
      let result=await buildQuery().is("admin_hidden_at",null);
      if(result.error&&(result.error.code==="42703"||result.error.code==="PGRST204"||String(result.error.message||"").includes("admin_hidden_at")))result=await buildQuery();
      const {data,error}=result;
      if(error)throw error;
      const ids=[...new Set((data||[]).map(row=>row.user_id))];
      const {data:profiles,error:pe}=ids.length?await ctx.client.from("profiles").select("id,nickname").in("id",ids):{data:[],error:null};
      if(pe)throw pe;
      const nicknames=new Map((profiles||[]).map(profile=>[profile.id,profile.nickname]));
      const best=new Map();
      const rate=row=>(row.total||0)>0?row.score/row.total:row.score;
      for(const row of data||[]){
        const existing=best.get(row.user_id);
        const better=game==="sentence"
          ?(!existing||rate(row)>rate(existing)||(rate(row)===rate(existing)&&(row.total||0)>(existing.total||0)))
          :(!existing||row.score>existing.score||(row.score===existing.score&&(row.total||0)>(existing.total||0)));
        if(better)best.set(row.user_id,row);
      }
      const scores=[...best.values()].sort((a,b)=>game==="sentence"
        ?rate(b)-rate(a)||(b.total||0)-(a.total||0)||new Date(a.created_at)-new Date(b.created_at)
        :b.score-a.score||(b.total||0)-(a.total||0)||new Date(a.created_at)-new Date(b.created_at)
      ).slice(0,5).map(row=>({nickname:nicknames.get(row.user_id)||"Spelare",score:row.score,total:row.total}));
      return send(res,200,{scores});
    }
    if(!method(req,res,"POST"))return;
    if(!["child","parent"].includes(ctx.profile.role))throw Object.assign(new Error("Endast inloggade konton kan spara spelresultat."),{status:403});if(isTestAccount(ctx))return send(res,201,{ok:true,testMode:true,saved:false});
    const {game,score,total=null,sessionId}=req.body||{};
    if(game==="quiz")throw Object.assign(new Error("Quizresultat verifieras och sparas av quizservern."),{status:403});
    if(!validResult(game,score,total))throw Error("Resultatet är ogiltigt.");
    if(game==="sentence"){
      if(typeof sessionId!=="string"||!UUID.test(sessionId))throw Error("Övningsrundan är ogiltig.");
      const {data:session,error:se}=await ctx.client.from("sentence_practice_sessions").select("score,total,completed_at").eq("id",sessionId).eq("user_id",ctx.user.id).maybeSingle();
      if(se)throw se;
      if(!session||!session.completed_at||session.score!==score||session.total!==total)throw Object.assign(new Error("Resultatet matchar inte en avslutad övningsrunda."),{status:403});
    }
    const {error}=await ctx.client.from("game_highscores").insert({user_id:ctx.user.id,game,score,total});
    if(error)throw error;
    return send(res,201,{ok:true});
  }catch(e){
    return fail(res,e);
  }
};

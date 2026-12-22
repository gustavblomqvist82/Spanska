const {user}=require("./_lib/supabase");
const {send,fail,method}=require("./_lib/http");

const LEVELS=new Set(["beginner","easy","medium","advanced"]);
const CODE=/^[A-HJ-NP-Z2-9]{6}$/;
function err(message,status=400){return Object.assign(new Error(message),{status});}
async function roomDetails(db,code,userId){
  const {data:room,error}=await db.from("snake_rooms")
    .select("id,code,host_user_id,level,status,max_players,created_at,expires_at")
    .eq("code",code).maybeSingle();
  if(error)throw error;
  if(!room)throw err("Rummet hittades inte.",404);
  if(room.status==="waiting"&&new Date(room.expires_at).getTime()<=Date.now())throw err("Rummet har gått ut.",404);
  const {data:membership,error:me}=await db.from("snake_room_players")
    .select("id").eq("room_id",room.id).eq("user_id",userId).maybeSingle();
  if(me)throw me;
  if(!membership)throw err("Du är inte medlem i det här rummet.",403);
  const {data:players,error:pe}=await db.from("snake_room_players")
    .select("user_id,nickname,joined_at").eq("room_id",room.id).order("joined_at");
  if(pe)throw pe;
  return {room:{code:room.code,level:room.level,status:room.status,maxPlayers:room.max_players,
    host:room.host_user_id===userId,expiresAt:room.expires_at},
    players:(players||[]).map(p=>({nickname:p.nickname,isHost:p.user_id===room.host_user_id}))};
}
module.exports=async(req,res)=>{
  try{
    const ctx=await user(req),db=ctx.client;
    const {error:cleanupError}=await db.from("snake_rooms").delete().eq("status","waiting").lt("expires_at",new Date().toISOString());
    if(cleanupError)throw cleanupError;
    if(req.method==="GET"){
      if(!method(req,res,"GET"))return;
      const code=String(req.query?.code||"").trim().toUpperCase();
      if(!CODE.test(code))throw err("Ange en giltig rumskod.");
      return send(res,200,await roomDetails(db,code,ctx.user.id));
    }
    if(!method(req,res,"POST"))return;
    if(!["child","parent"].includes(ctx.profile.role))throw err("Kontot kan inte delta i spelrum.",403);
    const body=req.body||{},action=body.action;
    const nickname=String(ctx.profile.nickname||ctx.profile.username||"Spelare").trim().slice(0,30);
    if(action==="create"){
      const {data:existingMembership,error:existingError}=await db.from("snake_room_players").select("room_id").eq("user_id",ctx.user.id).limit(1).maybeSingle();
      if(existingError)throw existingError;
      if(existingMembership){
        const {data:existingRoom,error:roomError}=await db.from("snake_rooms").select("code,status,expires_at").eq("id",existingMembership.room_id).maybeSingle();
        if(roomError)throw roomError;
        if(existingRoom&&existingRoom.status==="waiting"&&new Date(existingRoom.expires_at).getTime()>Date.now())throw err("Du är redan med i ett öppet rum. Lämna det först.");
      }
      const level=String(body.level||"beginner");
      if(!LEVELS.has(level))throw err("Välj en giltig svårighetsgrad.");
      let room=null,lastError=null;
      for(let attempt=0;attempt<5&&!room;attempt++){
        const code=Array.from(require("crypto").randomBytes(8)).map(n=>"ABCDEFGHJKLMNPQRSTUVWXYZ23456789"[n%32]).join("").slice(0,6);
        const result=await db.from("snake_rooms").insert({code,host_user_id:ctx.user.id,level}).select("id,code").single();
        if(!result.error)room=result.data;
        else if(result.error.code==="23505")lastError=result.error;
        else throw result.error;
      }
      if(!room)throw lastError||err("Kunde inte skapa ett rum. Försök igen.");
      const {error}=await db.from("snake_room_players").insert({room_id:room.id,user_id:ctx.user.id,nickname});
      if(error){await db.from("snake_rooms").delete().eq("id",room.id);throw error;}
      return send(res,201,await roomDetails(db,room.code,ctx.user.id));
    }
    if(action==="join"){
      const code=String(body.code||"").trim().toUpperCase();
      if(!CODE.test(code))throw err("Rumskoden ska bestå av sex tecken.");
      const {error}=await db.rpc("join_snake_room",{p_code:code,p_user_id:ctx.user.id,p_nickname:nickname});
      if(error)throw err(error.message||"Det gick inte att gå med i rummet.");
      return send(res,200,await roomDetails(db,code,ctx.user.id));
    }
    if(action==="leave"){
      const code=String(body.code||"").trim().toUpperCase();
      if(!CODE.test(code))throw err("Rummet kunde inte hittas.");
      const {data:room,error}=await db.from("snake_rooms").select("id,host_user_id").eq("code",code).maybeSingle();
      if(error)throw error;if(!room)throw err("Rummet finns inte längre.",404);
      const {data:membership,error:me}=await db.from("snake_room_players").select("id").eq("room_id",room.id).eq("user_id",ctx.user.id).maybeSingle();
      if(me)throw me;if(!membership)throw err("Du är inte med i rummet.",403);
      if(room.host_user_id===ctx.user.id){const {error:e}=await db.from("snake_rooms").delete().eq("id",room.id);if(e)throw e;}
      else {const {error:e}=await db.from("snake_room_players").delete().eq("id",membership.id);if(e)throw e;}
      return send(res,200,{ok:true});
    }
    throw err("Okänd rumsåtgärd.");
  }catch(e){return fail(res,e);}
};

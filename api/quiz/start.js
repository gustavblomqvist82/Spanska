const {user,isTestAccount}=require("../_lib/supabase");
const {send,fail,method}=require("../_lib/http");
const {randomUUID}=require("crypto");
const Bank=require("../../wordbank.js");

function shuffle(items){
  for(let i=items.length-1;i>0;i--){
    const j=Math.floor(Math.random()*(i+1));
    [items[i],items[j]]=[items[j],items[i]];
  }
  return items;
}

module.exports=async(req,res)=>{
  if(!method(req,res,"POST"))return;
  try{
    const ctx=await user(req);
    if(!["child","parent"].includes(ctx.profile.role)){
      throw Object.assign(new Error("Endast inloggade konton kan spela quiz."),{status:403});
    }

    const difficulty=["easy","medium","hard","expert"].includes(req.body?.difficulty)
      ?req.body.difficulty:"easy";
    const quizLevel={easy:"beginner",medium:"easy",hard:"medium",expert:"advanced"}[difficulty];
    const count=difficulty==="easy"?3:4;
    const words=shuffle(Bank.getWords({quizLevel}).slice());
    const selected=words.slice(0,15);
    if(selected.length<5)throw Error("Ordlistan innehåller för få ord.");

    const questions=selected.map((word,index)=>{
      const reverse=difficulty==="expert"&&index%2===1;
      const label=entry=>reverse?entry.swedish:entry.spanish;
      const answer=reverse?word.swedish:word.spanish;
      const candidates=Bank.getWords({quizLevel}).filter(entry=>entry.id!==word.id);
      const chooseDistinct=entries=>[...new Set(shuffle(entries.slice()).map(label).filter(value=>value&&value!==answer))]
        .slice(0,count-1);

      let distractors=[];
      if(difficulty==="hard"||difficulty==="expert"){
        distractors=chooseDistinct(candidates.filter(entry=>entry.topic===word.topic));
      }
      if(distractors.length<count-1)distractors=chooseDistinct(candidates);
      if(distractors.length<count-1)throw Error("Ordlistan innehåller för få olika svarsalternativ.");

      const options=shuffle([...distractors,answer]);
      return {
        prompt:reverse?`Vad betyder ”${word.spanish}” på svenska?`:`Vad betyder ”${word.swedish}” på spanska?`,
        options,
        answer,
        wordId:word.id,
        swedish:word.swedish,
        spanish:word.spanish,
        level:quizLevel
      };
    });

    if(isTestAccount(ctx)){
      return send(res,201,{sessionId:randomUUID(),questions,testMode:true});
    }

    const {data,error}=await ctx.client.from("quiz_sessions").insert({
      user_id:ctx.user.id,
      questions,
      question_index:0,
      score:0
    }).select("id").single();
    if(error)throw error;

    return send(res,201,{
      sessionId:data.id,
      questions:questions.map(({prompt,options})=>({prompt,options}))
    });
  }catch(error){
    return fail(res,error);
  }
};

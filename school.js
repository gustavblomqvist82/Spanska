(()=>{'use strict';
const $=s=>document.querySelector(s), api=async payload=>{const session=(await window.schoolSupabase.auth.getSession()).data.session;const res=await fetch('/api/account-role',{method:'POST',headers:{'Content-Type':'application/json',...(session?{Authorization:'Bearer '+session.access_token}:{})},body:JSON.stringify(payload)});const data=await res.json();if(!res.ok){const error=Error(data.error||'Något gick fel.');error.status=res.status;throw error}return data};
const say=(el,msg)=>{if(el)el.textContent=msg};let classId=null, inviteCode=null, poll=null, sessionState='none', currentStudentNickname=null;
function gameLabel(game){return ({worm:'Ordorm',quiz:'Quiz',sentence:'Meningsbyggnad',spelling:'Stavning'})[game]||game}
function updateSessionControls(){
 const live=['active','paused'].includes(sessionState);
 $('#start').disabled=live;
 $('#start').textContent=sessionState==='setup'?'Starta lektionen':sessionState==='active'?'Lektionen pågår':sessionState==='paused'?'Lektionen är pausad':'Skapa inbjudan och välj spel';
 $('#pause').disabled=!live;
 $('#pause').textContent=sessionState==='paused'?'Återuppta lektionen':'Pausa lektionen';
 $('#end').disabled=!['setup','active','paused'].includes(sessionState);
}
updateSessionControls();
function addClassButton(item){const b=document.createElement('button');b.className='pill';b.dataset.class=item.id;b.textContent=item.name;$('#classes').append(b)}
async function loadClasses(){const {classes}=await api({action:'classes'});$('#classes').replaceChildren();classes.forEach(addClassButton);if(classes.length){selectClass(classes[0].id,classes[0].name)}}
function selectClass(id,name){classId=id;sessionState='none';updateSessionControls();$('#class-title').textContent='Klass '+name;refreshRoster().catch(e=>{sessionState='none';updateSessionControls();say($('#session-state'),e.message)})}
async function refreshRoster(){
 if(!classId)return;
 const d=await api({action:'roster',classId});
 sessionState=d.session.state;updateSessionControls();
 say($('#session-state'),({setup:'Inbjudan öppen · granskar deltagare',active:'Lektionen pågår',paused:'Lektionen är pausad',ended:'Lektionen avslutad'})[sessionState]||'Ingen aktiv lektion');
 $('#invite').classList.toggle('hidden',!inviteCode);
 if(inviteCode){$('#code').textContent=inviteCode;$('#join-link').href=location.origin+'/skollage.html?join='+encodeURIComponent(inviteCode)}
 $('#roster').replaceChildren();say($('#count'),'('+d.students.length+')');
 d.students.forEach(s=>{
   const row=document.createElement('div');row.className='student';
   const identity=document.createElement('div');
   const name=document.createElement('strong');name.textContent=s.nickname;identity.append(name);
   if(s.pending_nickname){
     const proposal=document.createElement('p');proposal.className='muted name-change-proposal';proposal.textContent='Föreslaget namn: '+s.pending_nickname;identity.append(proposal);
     const approveName=document.createElement('button');approveName.className='secondary';approveName.textContent='Godkänn namnbyte';approveName.onclick=()=>api({action:'moderate',command:'approveNameChange',classId,studentId:s.id}).then(refreshRoster).catch(e=>alert(e.message));
     const rejectName=document.createElement('button');rejectName.className='secondary';rejectName.textContent='Neka namnbyte';rejectName.onclick=()=>api({action:'moderate',command:'rejectNameChange',classId,studentId:s.id}).then(refreshRoster).catch(e=>alert(e.message));
     row.append(identity,approveName,rejectName);
   }else row.append(identity);
   const game=document.createElement('span');game.className='game-name muted';game.textContent=s.current_game||'Väntar';row.append(game);
   if(s.status==='pending'){
     const ok=document.createElement('button');ok.className='secondary';ok.textContent='Godkänn elev';ok.onclick=()=>api({action:'moderate',command:'approve',classId,studentId:s.id}).then(refreshRoster).catch(e=>alert(e.message));
     const deny=document.createElement('button');deny.className='secondary';deny.textContent='Neka elev';deny.onclick=()=>api({action:'moderate',command:'block',classId,studentId:s.id}).then(refreshRoster).catch(e=>alert(e.message));
     row.append(ok,deny);
   }else if(s.status==='approved'){
     const select=document.createElement('select');select.setAttribute('aria-label','Välj spel åt '+s.nickname);
     [['worm','Ordorm'],['quiz','Quiz'],['sentence','Meningsbyggnad'],['spelling','Stavning']].forEach(([value,label])=>{
       if(document.querySelector('.game input[value="'+value+'"]')?.checked){const opt=document.createElement('option');opt.value=value;opt.textContent=label;opt.selected=s.assigned_game===value;select.append(opt)}
     });
     const assign=document.createElement('button');assign.className='secondary';assign.textContent=s.assigned_game?'Ändra elevens spel':'Välj åt eleven';assign.onclick=()=>api({action:'moderate',command:'assignGame',classId,studentId:s.id,game:select.value}).then(refreshRoster).catch(e=>alert(e.message));
     const stop=document.createElement('button');stop.className='secondary';stop.textContent='Avsluta spel';stop.disabled=!s.current_game;stop.onclick=()=>api({action:'moderate',command:'stopGame',classId,studentId:s.id}).then(refreshRoster).catch(e=>alert(e.message));
     const block=document.createElement('button');block.className='secondary';block.textContent='Stäng av elev';block.onclick=()=>api({action:'moderate',command:'block',classId,studentId:s.id}).then(refreshRoster).catch(e=>alert(e.message));
     row.append(select,assign,stop,block);
   }else if(s.status==='blocked'){
     const reentry=document.createElement('button');reentry.className='secondary';reentry.textContent='Skapa ny kod';reentry.onclick=async()=>{try{const d=await api({action:'moderate',command:'issueReentry',classId,studentId:s.id});alert('Personlig återanslutningskod: '+d.reentry_code+' (gäller i 1 timme). Dela den endast med eleven.')}catch(e){alert(e.message)}};
     row.append(reentry);
   }
   $('#roster').append(row);
 });
}
$('#signout').onclick=async()=>{await window.schoolSupabase.auth.signOut();$('#teacher-app').classList.add('hidden');$('#teacher-auth').classList.remove('hidden')};
$('#classes').addEventListener('click',e=>{const b=e.target.closest('[data-class]');if(!b)return;selectClass(b.dataset.class,b.textContent)});
$('#add-class').onclick=async()=>{try{const d=await api({action:'createClass',name:$('#new-class').value});addClassButton(d.class);$('#new-class').value='';selectClass(d.class.id,d.class.name)}catch(e){alert(e.message)}};
$('#start').onclick=async()=>{try{if(!classId)throw Error('Skapa eller välj en klass först.');if(sessionState==='active'||sessionState==='paused')throw Error('Avsluta eller återuppta den pågående lektionen innan du skapar en ny.');if(sessionState==='setup'){await api({action:'sessionControl',command:'start',classId});$('#start').textContent='Lektionen startad';}else{const games=[...document.querySelectorAll('.game input:checked')].map((x,i)=>['worm','quiz','sentence','spelling'][[...document.querySelectorAll('.game input')].indexOf(x)]);const d=await api({action:'createInvite',classId,games});inviteCode=d.invite_code;$('#start').textContent='Starta lektionen';}await refreshRoster()}catch(e){alert(e.message)}};
$('#pause').onclick=async()=>{try{await api({action:'sessionControl',command:sessionState==='paused'?'resume':'pause',classId});await refreshRoster()}catch(e){alert(e.message)}};
$('#end').onclick=async()=>{try{await api({action:'sessionControl',command:'end',classId});await refreshRoster()}catch(e){alert(e.message)}};
$('#teacher-email-form').addEventListener('submit',async e=>{e.preventDefault();try{const email=$('#teacher-email').value.trim();const {error}=await window.schoolSupabase.auth.signInWithOtp({email,options:{emailRedirectTo:location.origin+'/skollage.html'}});if(error)throw error;say($('#login-note'),'Inloggningslänk skickad till e-posten. Öppna den på den här enheten.')}catch(err){say($('#login-note'),err.message)}});
$('#student-form').addEventListener('submit',async e=>{e.preventDefault();try{const code=new URLSearchParams(location.search).get('join')||$('#class-code').value;const d=await api({action:'join',code,nickname:$('#student-name').value});sessionStorage.setItem('hola-school-access',d.access_token);sessionStorage.setItem('hola-school-code',code);$('#student-form').hidden=true;$('#name-error').classList.add('hidden');$('#student-games').classList.add('hidden');say($('#student-status'),'Ansluten · väntar på lärarens godkännande');startStudentPoll()}catch(err){say($('#name-error'),err.message);$('#name-error').classList.remove('hidden')}});
async function startStudentPoll(){
 clearInterval(poll);
 const check=async()=>{
   try{
     const d=await api({action:'studentStatus',code:sessionStorage.getItem('hola-school-code'),access_token:sessionStorage.getItem('hola-school-access')});
     let status=d.status==='approved'?(d.session_state==='active'?'Godkänd · '+(d.current_game?'spelar '+gameLabel(d.current_game):'väntar på spelval'):'Godkänd · väntar på att läraren startar eller återupptar lektionen'):d.status==='pending'?'Ansluten · väntar på lärarens godkännande':'Lektionsstatus: '+d.status;
     if(d.pending_nickname)status+=' · namnbyte väntar på läraren: '+d.pending_nickname;
     say($('#student-status'),status);
     const canPlay=d.status==='approved'&&d.session_state==='active';
     $('#student-games').classList.toggle('hidden',!canPlay);
     $('#student-name-change').classList.toggle('hidden',!canPlay||Boolean(d.pending_nickname));
     if(d.pending_nickname)say($('#name-change-status'),'Ditt förslag "'+d.pending_nickname+'" väntar på lärarens beslut.');
     else say($('#name-change-status'),'Nuvarande namn: '+d.nickname);
     if(d.nickname&&d.nickname!==currentStudentNickname){currentStudentNickname=d.nickname;$('#new-student-name').value=d.nickname;}
     document.querySelectorAll('#student-games [data-game]').forEach(b=>{
       b.hidden=!d.games.includes(b.dataset.game)||Boolean(d.assigned_game&&d.assigned_game!==b.dataset.game);
       b.disabled=Boolean(d.current_game&&d.current_game!==b.dataset.game);
       b.onclick=()=>api({action:'chooseGame',code:sessionStorage.getItem('hola-school-code'),access_token:sessionStorage.getItem('hola-school-access'),game:b.dataset.game}).then(()=>{sessionStorage.setItem('hola-school-selected-game',b.dataset.game);say($('#student-status'),'Spel valt: '+b.textContent);location.href='index.html#ovning'}).catch(x=>say($('#student-status'),x.message));
     });
     if(d.session_state==='ended'){
       sessionStorage.removeItem('hola-school-access');sessionStorage.removeItem('hola-school-code');clearInterval(poll);$('#student-form').hidden=false;$('#student-games').classList.add('hidden');say($('#student-status'),'Lektionen är avslutad. Be läraren om en ny inbjudan.');
     }
   }catch(e){
     say($('#student-status'),e.message);clearInterval(poll);
     if([401,403,410].includes(e.status)){
       sessionStorage.removeItem('hola-school-access');sessionStorage.removeItem('hola-school-code');
       $('#student-form').hidden=false;$('#student-games').classList.add('hidden');
       if(e.status===403)say($('#student-status'),'Din tidigare anslutning är inte längre aktiv. Ange lärarens nya personliga kod och ditt godkända namn.');
     }
   }
 };
 await check();poll=setInterval(check,3000);
}
$('#student-name-change-form').addEventListener('submit',async e=>{
 e.preventDefault();
 try{
   const d=await api({action:'requestNameChange',access_token:sessionStorage.getItem('hola-school-access'),nickname:$('#new-student-name').value});
   say($('#name-change-status'),'Förslaget "'+d.pending_nickname+'" har skickats till läraren för godkännande.');
   await startStudentPoll();
 }catch(error){say($('#name-change-status'),error.message)}
});
const params=new URLSearchParams(location.search);if(params.has('join')){$('#class-code').value=params.get('join');document.querySelectorAll('.tabs [data-view]').forEach(x=>x.setAttribute('aria-current',String(x.dataset.view==='student')));Object.entries({teacher:$('#teacher-view'),student:$('#student-view')}).forEach(([k,v])=>v.classList.toggle('hidden',k!=='student'))}
const cfg=window.SUPABASE_CONFIG||{};window.schoolSupabase=window.supabase.createClient(cfg.url,cfg.publishableKey);
window.schoolSupabase.auth.onAuthStateChange(async(_event,session)=>{if(!session)return;$('#teacher-auth').classList.add('hidden');$('#teacher-app').classList.remove('hidden');try{await api({action:'register'});await loadClasses();clearInterval(poll);poll=setInterval(()=>refreshRoster().catch(()=>{}),4000)}catch(e){$('#teacher-app').classList.add('hidden');$('#teacher-auth').classList.remove('hidden');say($('#login-note'),e.message)}});
if(!cfg.url||!cfg.publishableKey){say($('#login-note'),'Supabase är inte konfigurerat. Lärarinloggningen kan inte användas ännu.')}
const savedStudentAccess=sessionStorage.getItem('hola-school-access'),savedStudentCode=sessionStorage.getItem('hola-school-code');
if(savedStudentAccess&&savedStudentCode&&(!params.has('join')||params.get('join')===savedStudentCode)){$('#student-form').hidden=true;startStudentPoll()}
else if(params.has('join')){$('#class-code').value=params.get('join')}
})();
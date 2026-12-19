(function(){
  "use strict";
  const panel=document.getElementById("snake-panel");
  const game=panel&&panel.querySelector(".snake-game");
  if(!game||!window.SpanskaAuth)return;
  const section=document.createElement("section");
  section.className="snake-multiplayer";
  section.innerHTML=`
    <div class="snake-mp-heading"><div><span class="snake-mp-kicker">FLER SPELARE</span><h3>Spela med vänner</h3><p>Skapa ett privat rum eller gå med med en sexsiffrig kod. 2–4 spelare.</p></div><span class="snake-mp-badge">BETA · LOBBY</span></div>
    <div class="snake-mp-actions" id="snake-mp-actions">
      <label class="snake-mp-level">Svårighetsgrad
        <select id="snake-mp-level"><option value="beginner">Nybörjare</option><option value="easy">Lätt</option><option value="medium">Medel</option><option value="advanced">Avancerad</option></select>
      </label>
      <button class="button" type="button" id="snake-mp-create">Skapa rum</button>
      <span class="snake-mp-divider">eller</span>
      <label class="snake-mp-code">Rumskod
        <input id="snake-mp-code" maxlength="6" autocomplete="one-time-code" placeholder="ABC123" aria-label="Rumskod">
      </label>
      <button class="button snake-mp-join" type="button" id="snake-mp-join">Gå med</button>
    </div>
    <p class="snake-mp-message" id="snake-mp-message" role="status" aria-live="polite"></p>
    <div class="snake-mp-lobby" id="snake-mp-lobby" hidden>
      <div class="snake-mp-roomtop"><div><small>DIN RUMSKOD</small><strong id="snake-mp-roomcode"></strong></div><button class="button secondary" type="button" id="snake-mp-copy">Kopiera kod</button></div>
      <div class="snake-mp-roommeta"><span id="snake-mp-levelname"></span><span id="snake-mp-count"></span></div>
      <h4>Spelare i lobbyn</h4><ul id="snake-mp-players"></ul>
      <p class="snake-mp-wait">Väntar på fler spelare. När lobbyn är klar bygger vi nästa steg: själva onlinematchen.</p>
      <button class="button secondary" type="button" id="snake-mp-leave">Lämna rummet</button>
    </div>`;
  game.insertBefore(section,game.querySelector(".game-controls"));
  const style=document.createElement("style");
  style.textContent=`.snake-multiplayer{margin:24px 0 4px;padding:22px;border:1px solid var(--line);border-radius:18px;background:linear-gradient(145deg,#f3f5eb,#fffefa)}.snake-mp-heading,.snake-mp-roomtop,.snake-mp-roommeta{display:flex;align-items:center;justify-content:space-between;gap:14px}.snake-mp-heading h3{margin:4px 0;font:clamp(1.35rem,2vw,1.8rem) Georgia,serif}.snake-mp-heading p{margin:0}.snake-mp-kicker{font-size:.7rem;letter-spacing:.13em;font-weight:850;color:var(--green)}.snake-mp-badge{padding:6px 10px;border-radius:20px;background:#e6eadb;color:var(--green);font-size:.72rem;font-weight:800;white-space:nowrap}.snake-mp-actions{display:flex;align-items:end;gap:10px;flex-wrap:wrap;margin-top:18px}.snake-mp-level,.snake-mp-code{display:grid;gap:5px;font-size:.82rem;font-weight:750;color:var(--ink)}.snake-mp-level select,.snake-mp-code input{min-height:44px;padding:9px 12px;border:1px solid #d9d4c8;border-radius:10px;background:white}.snake-mp-level{min-width:145px}.snake-mp-code{width:140px}.snake-mp-code input{text-transform:uppercase;letter-spacing:.12em;font-weight:850}.snake-mp-divider{padding-bottom:12px;color:var(--muted);font-size:.85rem}.snake-mp-message{min-height:20px;margin:12px 0 0;color:#9b4430;font-size:.9rem}.snake-mp-message.ok{color:var(--green)}.snake-mp-lobby{margin-top:12px;padding:18px;border:1px solid #d9e1d0;border-radius:14px;background:white}.snake-mp-roomtop>div{display:grid;gap:2px}.snake-mp-roomtop small{color:var(--muted);font-size:.72rem;font-weight:800;letter-spacing:.1em}.snake-mp-roomtop strong{font:800 2rem ui-monospace,monospace;letter-spacing:.16em;color:var(--green)}.snake-mp-roommeta{justify-content:flex-start;flex-wrap:wrap;margin:12px 0;color:var(--muted);font-size:.86rem}.snake-mp-lobby h4{margin:14px 0 8px}.snake-mp-lobby ul{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;list-style:none;padding:0;margin:0}.snake-mp-lobby li{padding:10px 12px;border-radius:10px;background:#f4f3ec;font-weight:750}.snake-mp-lobby li span{display:block;color:var(--muted);font-size:.75rem;font-weight:500}.snake-mp-wait{font-size:.86rem;margin:14px 0}.snake-mp-actions button:disabled{opacity:.55;cursor:wait}@media(max-width:600px){.snake-multiplayer{padding:16px}.snake-mp-heading{align-items:flex-start}.snake-mp-roomtop{align-items:flex-start}.snake-mp-roomtop strong{font-size:1.55rem}.snake-mp-lobby ul{grid-template-columns:1fr}.snake-mp-actions{align-items:stretch}.snake-mp-actions>*{flex:1}.snake-mp-divider{display:none}}`;
  document.head.appendChild(style);
  const $=id=>section.querySelector("#"+id);
  const levels={beginner:"Nybörjare",easy:"Lätt",medium:"Medel",advanced:"Avancerad"};
  let activeCode=null,poll=null,working=false;
  function message(text,ok=false){$("snake-mp-message").textContent=text||"";$("snake-mp-message").classList.toggle("ok",ok);}
  function busy(value){working=value;["snake-mp-create","snake-mp-join","snake-mp-leave"].forEach(id=>$(id).disabled=value);}
  function render(data){
    const room=data.room,players=data.players||[];
    activeCode=room.code;$("snake-mp-actions").hidden=true;$("snake-mp-lobby").hidden=false;
    $("snake-mp-roomcode").textContent=room.code;
    $("snake-mp-levelname").textContent="Nivå: "+(levels[room.level]||room.level);
    $("snake-mp-count").textContent=players.length+" / "+room.maxPlayers+" spelare";
    $("snake-mp-players").innerHTML=players.map(p=>"<li>"+escapeHtml(p.nickname)+(p.isHost?"<span>Rumvärd</span>":"<span>Spelare</span>")+"</li>").join("");
    message("Du är i lobbyn. Dela koden med de andra spelarna.",true);
    if(poll)clearInterval(poll);
    poll=setInterval(refresh,4000);
  }
  function escapeHtml(value){return String(value).replace(/[&<>"']/g,ch=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));}
  async function refresh(){
    if(!activeCode||document.hidden)return;
    try{const data=await window.SpanskaAuth.api("/api/highscores?feature=snake-room&code="+encodeURIComponent(activeCode),undefined,"GET");renderPlayersOnly(data);}
    catch(error){if(/hittades inte|inte längre|inte medlem/i.test(error.message)){clearInterval(poll);poll=null;activeCode=null;$("snake-mp-lobby").hidden=true;$("snake-mp-actions").hidden=false;message("Rummet är inte längre tillgängligt.");}}
  }
  function renderPlayersOnly(data){
    const players=data.players||[];
    $("snake-mp-count").textContent=players.length+" / "+data.room.maxPlayers+" spelare";
    $("snake-mp-players").innerHTML=players.map(p=>"<li>"+escapeHtml(p.nickname)+(p.isHost?"<span>Rumvärd</span>":"<span>Spelare</span>")+"</li>").join("");
  }
  async function post(body){
    busy(true);
    try{const data=await window.SpanskaAuth.api("/api/highscores",body);render(data);}
    catch(error){message(error.message||"Något gick fel.");}
    finally{busy(false);}
  }
  $("snake-mp-create").addEventListener("click",()=>post({feature:"snake-room",action:"create",level:$("snake-mp-level").value}));
  $("snake-mp-join").addEventListener("click",()=>{
    const code=$("snake-mp-code").value.trim().toUpperCase();
    if(!code){message("Skriv in rumskoden först.");return;}
    post({feature:"snake-room",action:"join",code});
  });
  $("snake-mp-code").addEventListener("input",event=>{event.target.value=event.target.value.toUpperCase().replace(/[^A-HJ-NP-Z2-9]/g,"").slice(0,6);});
  $("snake-mp-copy").addEventListener("click",async()=>{
    try{await navigator.clipboard.writeText(activeCode);message("Rumskoden är kopierad.",true);}
    catch{message("Markera och kopiera rumskoden manuellt.");}
  });
  $("snake-mp-leave").addEventListener("click",async()=>{
    if(!activeCode)return;busy(true);
    try{await window.SpanskaAuth.api("/api/highscores",{feature:"snake-room",action:"leave",code:activeCode});clearInterval(poll);poll=null;activeCode=null;$("snake-mp-lobby").hidden=true;$("snake-mp-actions").hidden=false;message("Du har lämnat rummet.",true);}
    catch(error){message(error.message);}
    finally{busy(false);}
  });
})();
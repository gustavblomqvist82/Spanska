(() => {
  "use strict";
  const LEVELS = {
    beginner: { label: "Nybörjare", blanks: 1, note: "Fyll i ett enkelt ord i korta meningar." },
    easy: { label: "Lätt", blanks: 1, note: "Träna på vanliga verb, substantiv och beskrivningar." },
    medium: { label: "Medel", blanks: 2, note: "Nu saknas två ord i varje mening." },
    advanced: { label: "Avancerad", blanks: 2, note: "Längre meningar och två ord att hålla reda på." }
  };
  const BANK = {
    beginner: [
      ["Yo ___ pan.", "Jag äter bröd.", ["como","bebo","leo","tengo"], ["como"]],
      ["Ella ___ agua.", "Hon dricker vatten.", ["bebe","come","vive","abre"], ["bebe"]],
      ["El gato ___.", "Katten sover.", ["duerme","corre","canta","lee"], ["duerme"]],
      ["Nosotros ___ aquí.", "Vi bor här.", ["vivimos","bebemos","somos","vemos"], ["vivimos"]],
      ["Tú ___ un perro.", "Du har en hund.", ["tienes","tiene","tengo","quieres"], ["tienes"]],
      ["Mi madre ___.", "Min mamma sjunger.", ["canta","come","habla","trabaja"], ["canta"]],
      ["Yo ___ agua.", "Jag dricker vatten.", ["bebo","como","leo","abro"], ["bebo"]],
      ["El profesor ___ español.", "Läraren talar spanska.", ["habla","bebe","duerme","compra"], ["habla"]],
      ["Ana ___ la puerta.", "Ana öppnar dörren.", ["abre","lee","vive","juega"], ["abre"]],
      ["Los niños ___.", "Barnen leker.", ["juegan","comen","duermen","escriben"], ["juegan"]]
    ],
    easy: [
      ["La niña come una manzana ___.", "Flickan äter ett rött äpple.", ["roja","rojo","grande","pequeño"], ["roja"]],
      ["Mi hermano ___ español hoy.", "Min bror studerar spanska i dag.", ["estudia","estudio","estudian","estudiar"], ["estudia"]],
      ["Nosotros caminamos ___ el parque.", "Vi promenerar genom parken.", ["por","para","con","sobre"], ["por"]],
      ["El perro pequeño duerme ___.", "Den lilla hunden sover här.", ["aquí","ayer","mañana","nunca"], ["aquí"]],
      ["Mi amiga compra flores ___ el mercado.", "Min vän köper blommor på marknaden.", ["en","de","a","con"], ["en"]],
      ["La familia ___ a sus abuelos.", "Familjen hälsar på sina morföräldrar.", ["visita","visitan","visitamos","visitar"], ["visita"]],
      ["El autobús llega ___ a la estación.", "Bussen kommer sent till stationen.", ["tarde","temprano","bien","pronto"], ["tarde"]],
      ["Nosotros ___ en la terraza.", "Vi äter frukost på terrassen.", ["desayunamos","cenamos","comemos","bebemos"], ["desayunamos"]],
      ["La tienda abre ___ la tarde.", "Butiken öppnar på eftermiddagen.", ["por","para","desde","hasta"], ["por"]],
      ["Ella lleva una chaqueta ___ en invierno.", "Hon har på sig en blå jacka på vintern.", ["azul","azules","azula","azulo"], ["azul"]]
    ],
    medium: [
      ["No ___ café ahora.", "Jag vill inte ha kaffe nu.", ["quiero","quiere","quieres","queremos"], ["quiero"]],
      ["Mis amigos nunca ___ tarde.", "Mina vänner kommer aldrig sent.", ["llegan","llega","llegamos","llegar"], ["llegan"]],
      ["Mi hermana no puede venir porque ___.", "Min syster kan inte komma eftersom hon arbetar.", ["trabaja","trabajo","trabajan","trabajar"], ["trabaja"]],
      ["Cuando hace frío, ___ té caliente.", "När det är kallt dricker vi varmt te.", ["bebemos","bebéis","beben","bebo"], ["bebemos"]],
      ["No me ___ esperar en la fila.", "Jag tycker inte om att stå i kö.", ["gusta","gustan","gusto","gustas"], ["gusta"]],
      ["Ayer ___ los billetes, pero olvidamos el mapa.", "I går köpte vi biljetterna men glömde kartan.", ["compramos","compremos","compran","compra"], ["compramos"]],
      ["Si no tienes tiempo, podemos ___ mañana.", "Om du inte har tid kan vi prata i morgon.", ["hablar","hablo","hablando","habla"], ["hablar"]],
      ["Ella se despierta ___, aunque trabaja hasta tarde.", "Hon vaknar tidigt trots att hon arbetar till sent.", ["temprano","tarde","despacio","lejos"], ["temprano"]],
      ["Nunca dejo las llaves ___ la mesa.", "Jag lägger aldrig nycklarna på bordet.", ["sobre","entre","hacia","desde"], ["sobre"]],
      ["¿Por qué no me ___ después de la clase?", "Varför ringde du mig inte efter lektionen?", ["llamaste","llamó","llamaron","llamaba"], ["llamaste"]]
    ],
    advanced: [
      ["Aunque ___ cansado, quiero ___ contigo.", "Även om jag är trött vill jag prata med dig.", ["estoy","hablar","soy","hablo"], ["estoy","hablar"]],
      ["Si hubiéramos ___ antes, no habríamos ___ el tren.", "Om vi hade gått tidigare skulle vi inte ha missat tåget.", ["salido","perdido","salimos","perdemos"], ["salido","perdido"]],
      ["Me alegra que ___ tiempo para ___.", "Jag är glad att du har tid att hjälpa mig.", ["tengas","ayudar","tienes","ayudas"], ["tengas","ayudar"]],
      ["Cuando ___ a casa, te ___ un mensaje.", "När jag kommer hem skickar jag ett meddelande till dig.", ["llegue","enviaré","llego","envío"], ["llegue","enviaré"]],
      ["No creo que ellos ___ la respuesta correcta.", "Jag tror inte att de känner till det rätta svaret.", ["sepan","conozcan","saben","conocen"], ["sepan","conozcan"]],
      ["La película ___ tan interesante que no ___ dormir.", "Filmen var så intressant att jag inte kunde sova.", ["era","podía","es","puedo"], ["era","podía"]],
      ["Antes de que ___, tenemos que ___ la decisión.", "Innan du går måste vi fatta beslutet.", ["te vayas","tomar","vas","tomas"], ["te vayas","tomar"]],
      ["Si me lo ___, habría podido ___.", "Om du hade sagt det till mig skulle jag ha kunnat hjälpa dig.", ["hubieras dicho","ayudarte","dices","ayudar"], ["hubieras dicho","ayudarte"]],
      ["No solo ___ español, sino que también ___ francés.", "Hon talar inte bara spanska, utan även franska.", ["habla","entiende","hablo","entiendo"], ["habla","entiende"]],
      ["Por mucho que ___, no ___ cambiarlo todo.", "Hur mycket jag än försöker kan jag inte ändra allt.", ["lo intente","puedo","intento","puede"], ["lo intente","puedo"]]
    ]
  };

  const style = document.createElement("style");
  style.textContent = `
    .complete-game{background:#fffdf8;border:1px solid #ebe5da;border-radius:20px;padding:24px;box-shadow:0 8px 28px #3a39200b}
    .complete-meta{display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap;color:var(--muted);font-weight:750;font-size:.92rem}
    .complete-progress{height:8px;background:#eeeade;border-radius:99px;overflow:hidden;margin:13px 0 22px}
    .complete-progress span{display:block;height:100%;width:0;background:var(--coral);transition:width .2s}
    .complete-levels{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:9px;margin:18px 0}
    .complete-level{padding:10px 8px;border:1px solid #e9e3d8;border-radius:12px;background:#fffefa;color:var(--ink);font:inherit;font-weight:750;cursor:pointer}
    .complete-level[aria-pressed=true]{border-color:var(--green);background:#e8f0e3;color:var(--green);box-shadow:inset 0 0 0 1px var(--green)}
    .complete-translation{padding:13px 16px;border-radius:12px;background:#f4ead5;color:var(--muted);margin:16px 0}
    .complete-sentence{font-family:Georgia,serif;font-size:clamp(1.35rem,3vw,1.9rem);line-height:1.55;margin:18px 0}
    .complete-slot{display:inline-flex;min-width:94px;min-height:43px;vertical-align:middle;align-items:center;justify-content:center;padding:3px 10px;margin:2px;border:2px dashed #b6b9a8;border-radius:10px;background:#f4f4eb;color:var(--green);font:700 1rem ui-sans-serif,system-ui}
    .complete-slot.filled{border-style:solid;background:#e8f0e3}
    .complete-slot.over{border-color:var(--coral);background:#fff0e8}
    .complete-words{display:flex;flex-wrap:wrap;gap:9px;margin:18px 0}
    .complete-word{padding:10px 15px;border:1px solid #e2dccf;border-radius:999px;background:white;color:var(--ink);font:700 1rem ui-sans-serif,system-ui;cursor:grab;touch-action:manipulation}
    .complete-word:active{cursor:grabbing}
    .complete-inputs{display:grid;gap:9px;margin:18px 0}
    .complete-input{width:100%;padding:12px 14px;border:1px solid #d9d4c8;border-radius:11px;background:white;color:var(--ink);font:inherit;font-size:1.05rem}
    .complete-actions{display:flex;gap:10px;flex-wrap:wrap}
    .complete-actions .button{margin:0}
    .complete-feedback{min-height:28px;margin:14px 0 0;font-weight:750}
    .complete-feedback[data-tone=success]{color:var(--green)}
    .complete-feedback[data-tone=error]{color:#a44735}
    .complete-help{font-size:.9rem;color:var(--muted);margin:8px 0}
    @media(max-width:720px){.complete-levels{grid-template-columns:1fr 1fr}.complete-game{padding:19px}}
  `;
  document.head.append(style);

  const launcher = document.createElement("div");
  launcher.className = "game-launch-row";
  launcher.dataset.gameRow = "complete";
  launcher.innerHTML = `<button class="card game-launcher" type="button" data-complete-launch aria-expanded="false" aria-controls="complete-panel">
    <span class="number">06</span><h3>Fyll i orden i meningar</h3>
    <p>Fyll i de saknade spanska orden. Dra orden till luckorna eller skriv svaren själv.</p>
    <span class="launcher-action">Öppna övningen <span aria-hidden="true">→</span></span>
  </button>`;
  const panel = document.createElement("div");
  panel.className = "game-panel";
  panel.id = "complete-panel";
  panel.hidden = true;
  panel.innerHTML = `
    <div class="section-head"><h2>Completa la frase</h2><p>Fyll i rätt ord i den spanska meningen.</p></div>
    <div class="complete-game">
      <div class="complete-meta"><span id="complete-count">Redo att börja</span><span id="complete-score">Poäng: 0</span></div>
      <div class="complete-progress" aria-hidden="true"><span id="complete-progress-bar"></span></div>
      <div class="complete-levels" role="group" aria-label="Välj svårighetsgrad">
        <button class="complete-level" data-level="beginner" aria-pressed="true">Nybörjare</button>
        <button class="complete-level" data-level="easy" aria-pressed="false">Lätt</button>
        <button class="complete-level" data-level="medium" aria-pressed="false">Medel</button>
        <button class="complete-level" data-level="advanced" aria-pressed="false">Avancerad</button>
      </div>
      <p class="complete-help" id="complete-level-note">${LEVELS.beginner.note}</p>
      <div class="complete-translation" id="complete-translation">Svensk översättning visas här som stöd.</div>
      <p class="complete-sentence" id="complete-sentence"></p>
      <div class="complete-words" id="complete-words" aria-label="Ord att välja mellan"></div>
      <div class="complete-inputs" id="complete-inputs"></div>
      <p class="complete-help">Du kan dra ett ord till en lucka eller skriva ordet i fältet under.</p>
      <div class="complete-actions">
        <button class="button" id="complete-check" type="button">Kontrollera svar</button>
        <button class="button" id="complete-next" type="button" hidden>Nästa mening</button>
        <button class="button" id="complete-restart" type="button">Börja om</button>
      </div>
      <p class="complete-feedback" id="complete-feedback" aria-live="polite"></p>
    </div>`;
  const chooser = document.querySelector("#spelval");
  const panels = document.querySelector(".game-panels");
  if (!chooser || !panels) return;
  chooser.append(launcher);
  panels.append(panel);

  const $ = id => panel.querySelector("#" + id);
  const state = { level:"beginner", deck:[], index:0, score:0, answers:[], locked:false, started:false };
  const shuffle = list => [...list].sort(() => Math.random() - .5);
  const clean = value => value.trim().toLocaleLowerCase("es").normalize("NFC").replace(/[.!?¿¡,;:]/g,"");
  const escapeHtml = value => value.replace(/[&<>"']/g, ch => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));

  function closeOtherPanels() {
    document.querySelectorAll(".game-launcher").forEach(button => button.setAttribute("aria-expanded","false"));
    document.querySelectorAll(".game-panel").forEach(item => item.hidden = true);
  }
  launcher.querySelector("button").addEventListener("click", () => {
    const opening = panel.hidden;
    closeOtherPanels();
    if (opening) {
      panel.hidden = false;
      launcher.querySelector("button").setAttribute("aria-expanded","true");
      if (!state.started) startRound();
      panel.scrollIntoView({behavior:"smooth",block:"start"});
    }
  });

  function makeDeck() {
    const source = BANK[state.level];
    state.deck = shuffle(source).slice(0,10).map(row => ({sentence:row[0], swedish:row[1], options:row[2], answers:row[3]}));
  }
  function startRound() {
    state.index=0; state.score=0; state.answers=[]; state.locked=false; state.started=true;
    makeDeck(); render();
  }
  function render() {
    const item = state.deck[state.index];
    if (!item) return summary();
    $("complete-count").textContent = `${LEVELS[state.level].label} · Mening ${state.index+1} av ${state.deck.length}`;
    $("complete-score").textContent = `Poäng: ${state.score}`;
    $("complete-progress-bar").style.width = `${state.index/state.deck.length*100}%`;
    $("complete-translation").textContent = item.swedish;
    $("complete-level-note").textContent = LEVELS[state.level].note;
    $("complete-feedback").textContent = "";
    $("complete-feedback").dataset.tone = "";
    $("complete-check").hidden = false; $("complete-next").hidden = true;
    const tokens = item.sentence.split(/(___)/g);
    let blank=0;
    $("complete-sentence").replaceChildren(...tokens.map(token => {
      if (token !== "___") return document.createTextNode(token);
      const slot=document.createElement("span");
      slot.className="complete-slot"; slot.dataset.slot=String(blank);
      slot.textContent=`Lucka ${++blank}`;
      slot.setAttribute("aria-label",`Lucka ${blank}`);
      slot.addEventListener("dragover",event=>{event.preventDefault();slot.classList.add("over");});
      slot.addEventListener("dragleave",()=>slot.classList.remove("over"));
      slot.addEventListener("drop",event=>{event.preventDefault();slot.classList.remove("over");const word=event.dataTransfer.getData("text/plain");if(word&&!state.locked){$("complete-input-"+slot.dataset.slot).value=word;slot.textContent=word;slot.classList.add("filled");}});
      return slot;
    }));
    const choices = shuffle([...item.options]);
    $("complete-words").replaceChildren(...choices.map(word=>{
      const button=document.createElement("button");button.type="button";button.className="complete-word";button.draggable=true;button.textContent=word;
      button.addEventListener("dragstart",event=>event.dataTransfer.setData("text/plain",word));
      button.addEventListener("click",()=>{
        if(state.locked)return;
        const empty=[...panel.querySelectorAll(".complete-slot")].find(slot=>!$("complete-input-"+slot.dataset.slot).value);
        if(empty){$("complete-input-"+empty.dataset.slot).value=word;empty.textContent=word;empty.classList.add("filled");}
      });
      return button;
    }));
    $("complete-inputs").replaceChildren(...item.answers.map((answer,index)=>{
      const input=document.createElement("input");input.className="complete-input";input.id=`complete-input-${index}`;input.type="text";input.autocomplete="off";input.spellcheck=false;input.placeholder=`Skriv ord ${index+1} här`;input.setAttribute("aria-label",`Skriv ord ${index+1}`);
      input.addEventListener("input",()=>{const slot=panel.querySelector(`[data-slot="${index}"]`);slot.textContent=input.value||`Lucka ${index+1}`;slot.classList.toggle("filled",!!input.value);});
      input.addEventListener("keydown",event=>{if(event.key==="Enter")checkAnswer();});
      return input;
    }));
  }
  function checkAnswer() {
    if(state.locked)return;
    const item=state.deck[state.index];
    const entered=item.answers.map((_,i)=>$("complete-input-"+i).value);
    if(entered.some(value=>!value.trim())){$("complete-feedback").textContent="Fyll i alla luckor innan du kontrollerar."; $("complete-feedback").dataset.tone="error";return;}
    state.locked=true;
    const correct=entered.every((value,i)=>clean(value)===clean(item.answers[i]));
    if(correct){state.score++;$("complete-feedback").textContent="Helt rätt! ¡Muy bien!";$("complete-feedback").dataset.tone="success";}
    else{$("complete-feedback").textContent=`Inte riktigt. Rätt svar: ${item.answers.join(" · ")}.`;$("complete-feedback").dataset.tone="error";}
    $("complete-score").textContent=`Poäng: ${state.score}`;
    $("complete-check").hidden=true;$("complete-next").hidden=false;
    $("complete-next").textContent=state.index===state.deck.length-1?"Visa resultat":"Nästa mening";
  }
  function summary() {
    $("complete-count").textContent="Rundan klar!";
    $("complete-progress-bar").style.width="100%";
    $("complete-translation").textContent="Bra jobbat – du har gått igenom hela rundan.";
    $("complete-sentence").textContent=`Du fick ${state.score} av ${state.deck.length} rätt.`;
    $("complete-words").replaceChildren();
    $("complete-inputs").replaceChildren();
    $("complete-feedback").textContent=state.score===10?"¡Excelente! Alla rätt!":"Träna gärna igen och försök slå ditt resultat.";
    $("complete-feedback").dataset.tone="success";
    $("complete-check").hidden=true;$("complete-next").hidden=false;$("complete-next").textContent="Spela igen";
  }
  $("complete-check").addEventListener("click",checkAnswer);
  $("complete-next").addEventListener("click",()=>{
    if(state.index>=state.deck.length){startRound();return;}
    state.index++;state.locked=false;render();
  });
  $("complete-restart").addEventListener("click",startRound);
  panel.querySelectorAll(".complete-level").forEach(button=>button.addEventListener("click",()=>{
    state.level=button.dataset.level;
    panel.querySelectorAll(".complete-level").forEach(item=>item.setAttribute("aria-pressed",String(item===button)));
    startRound();
  }));
})();
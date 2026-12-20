(() => {
  "use strict";
  const LEVELS = {
    beginner: { label: "Nybörjare", blanks: 1, note: "Korta meningar med vanliga ord. Läs den svenska meningen som stöd." },
    easy: { label: "Lätt", blanks: 1, note: "Lite längre meningar med vanliga verb, adjektiv och prepositioner." },
    medium: { label: "Medel", blanks: 2, note: "Två luckor i varje mening. Tänk på verbform och hur orden passar ihop." },
    advanced: { label: "Avancerad", blanks: 4, note: "Långa meningar med fyra luckor. Håll reda på tempus, bisatser och flera delar av meningen." }
  };
  const LEGACY_BANK = {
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
      ["Ayer nosotros ___ al mercado y ___ fruta fresca.", "I går gick vi till marknaden och köpte färsk frukt.", ["fuimos","compramos","vamos","compra","salimos","compré"], ["fuimos","compramos"]],
      ["Mi hermano ___ mucho, pero sus amigos ___ jugar al fútbol.", "Min bror studerar mycket, men hans vänner föredrar att spela fotboll.", ["estudia","prefieren","estudian","prefiere","estudiar","preferir"], ["estudia","prefieren"]],
      ["Si mañana ___ buen tiempo, ___ una excursión.", "Om det blir fint väder i morgon gör vi en utflykt.", ["hace","haremos","hacemos","hará","hacer","hicimos"], ["hace","haremos"]],
      ["Laura ___ la cena mientras yo ___ la mesa.", "Laura lagar middagen medan jag dukar bordet.", ["prepara","pongo","preparo","pone","preparar","poner"], ["prepara","pongo"]],
      ["No ___ salir porque todavía ___ mucho trabajo.", "Jag kan inte gå ut eftersom jag fortfarande har mycket arbete.", ["puedo","tengo","puede","tiene","poder","tener"], ["puedo","tengo"]],
      ["Cuando mis padres ___, siempre ___ juntos.", "När mina föräldrar kommer lagar vi alltid mat tillsammans.", ["llegan","cocinamos","llega","cocinan","llegar","cocinar"], ["llegan","cocinamos"]],
      ["El tren ___ tarde y nosotros ___ que esperar.", "Tåget var försenat och vi var tvungna att vänta.", ["llegó","tuvimos","llega","tenemos","llegar","tener"], ["llegó","tuvimos"]],
      ["¿Puedes ___ la ventana y ___ la luz, por favor?", "Kan du stänga fönstret och släcka lampan, tack?", ["cerrar","apagar","cierra","apaga","cerramos","apagamos"], ["cerrar","apagar"]],
      ["Mis vecinos ___ en Madrid, pero ___ a menudo.", "Mina grannar bor i Madrid, men reser ofta.", ["viven","viajan","vive","viaja","vivir","viajar"], ["viven","viajan"]],
      ["Después de clase, ___ mis deberes y ___ un rato.", "Efter lektionen gör jag mina läxor och vilar en stund.", ["hago","descanso","hace","descansa","hacer","descansar"], ["hago","descanso"]]
    ],
    advanced: [
      ["Aunque ___ mucho trabajo esta semana, espero ___ el informe antes del viernes y ___ a mis compañeros para que puedan ___lo.", "Även om jag har mycket arbete den här veckan hoppas jag bli klar med rapporten före fredag och skicka den till mina kollegor så att de kan läsa den.", ["tengo","terminar","enviarlo","leer","tenga","termino","envío","leen"], ["tengo","terminar","enviarlo","leer"]],
      ["Si ___ con más tiempo, ___ el tren, ___ nuestras maletas tranquilamente y no ___ que correr por la estación.", "Om vi hade gått hemifrån tidigare skulle vi ha hunnit med tåget, packat våra väskor i lugn och ro och sluppit springa genom stationen.", ["hubiéramos salido","habríamos tomado","preparado","habríamos tenido","salimos","tomamos","preparamos","tenemos"], ["hubiéramos salido","habríamos tomado","preparado","habríamos tenido"]],
      ["La profesora nos ___ que ___ atención, ___ las instrucciones y ___ cualquier duda antes del examen.", "Läraren sa åt oss att vara uppmärksamma, läsa instruktionerna och fråga om allt vi undrade över före provet.", ["pidió","prestáramos","leyéramos","preguntáramos","pide","prestamos","leemos","preguntamos"], ["pidió","prestáramos","leyéramos","preguntáramos"]],
      ["Cuando ___ a la ciudad, ___ una habitación cerca del centro, ___ el equipaje y ___ a conocer el barrio.", "När vi kommer till staden bokar vi ett rum nära centrum, lämnar bagaget och går ut för att upptäcka området.", ["lleguemos","reservaremos","dejaremos","saldremos","llegamos","reservamos","dejamos","salimos"], ["lleguemos","reservaremos","dejaremos","saldremos"]],
      ["No ___ suficiente con que ___ la verdad; también es importante que ___ las consecuencias y ___ de nuestros errores.", "Det räcker inte att säga sanningen; det är också viktigt att vi förstår konsekvenserna och lär oss av våra misstag.", ["es","digamos","comprendamos","aprendamos","sea","decimos","comprendemos","aprendemos"], ["es","digamos","comprendamos","aprendamos"]],
      ["A pesar de que ___ lloviendo cuando ___ del hotel, ___ caminar hasta el museo porque ___ una exposición muy interesante.", "Trots att det regnade när vi lämnade hotellet bestämde vi oss för att gå till museet eftersom det fanns en mycket intressant utställning.", ["estaba","salimos","decidimos","había","estuvo","salíamos","decidíamos","hubo"], ["estaba","salimos","decidimos","había"]],
      ["Mi jefe quiere que ___ el proyecto hoy, aunque todavía ___ varios detalles que ___ revisar antes de que el cliente ___ la propuesta.", "Min chef vill att vi avslutar projektet i dag, även om det fortfarande finns flera detaljer som måste granskas innan kunden får se förslaget.", ["terminemos","quedan","debemos","vea","terminamos","quedamos","debemos","ve"], ["terminemos","quedan","debemos","vea"]],
      ["Si ___ la oportunidad de vivir en otro país, ___ el idioma local, ___ nuevas amistades y ___ todo lo posible sobre su cultura.", "Om jag fick möjlighet att bo i ett annat land skulle jag lära mig det lokala språket, få nya vänner och upptäcka så mycket som möjligt om kulturen.", ["tuviera","aprendería","haría","descubriría","tengo","aprendo","hago","descubro"], ["tuviera","aprendería","haría","descubriría"]],
      ["Antes de que los invitados ___, ___ la mesa, ___ las bebidas en la nevera y ___ la música.", "Innan gästerna kommer dukar vi bordet, ställer dryckerna i kylskåpet och sätter på musiken.", ["lleguen","pondremos","dejaremos","encenderemos","llegan","ponemos","dejamos","encendemos"], ["lleguen","pondremos","dejaremos","encenderemos"]],
      ["Aunque al principio no ___ acostumbrado a trabajar desde casa, ahora ___ organizarme mejor, ___ descansos y ___ más tiempo con mi familia.", "Även om jag i början inte var van vid att arbeta hemifrån kan jag nu organisera mig bättre, ta pauser och tillbringa mer tid med min familj.", ["estaba","sé","tomar","pasar","estoy","sabe","tomo","paso"], ["estaba","sé","tomar","pasar"]]
    ]
  };


  // Återanvänd webbplatsens gemensamma meningsbank och ordlista.
  // De tidigare handskrivna frågorna finns kvar som reserv om en mening
  // inte innehåller tillräckligt många ord som kan hämtas ur ordlistan.
  function buildSharedBank() {
    const sharedSentences = window.HolaSentenceBank;
    const sharedWords = window.HolaWordBank;
    if (!sharedSentences || !sharedWords) return LEGACY_BANK;

    const requiredBlanks = { beginner: 1, easy: 1, medium: 2, advanced: 4 };
    const result = {};

    const normalizeWord = value => value.toLocaleLowerCase("es").normalize("NFC");
    const wordEntries = sharedWords.getWords();
    const bySpanish = new Map(
      wordEntries.map(entry => [normalizeWord(entry.spanish.trim()), entry])
    );

    Object.keys(requiredBlanks).forEach(level => {
      const sentenceGroup = sharedSentences[level];
      const sentences = sentenceGroup && sentenceGroup.sentences ? sentenceGroup.sentences : [];
      const needed = requiredBlanks[level];
      const generated = [];

      sentences.forEach(item => {
        const matches = [];
        const regex = /[\p{L}áéíóúüñÁÉÍÓÚÜÑ]+/gu;
        let match;
        while ((match = regex.exec(item.es)) !== null) {
          const entry = bySpanish.get(normalizeWord(match[0]));
          if (entry && !matches.some(candidate => candidate.answerIndex === match.index)) {
            matches.push({
              start: match.index,
              end: match.index + match[0].length,
              answer: match[0],
              entry
            });
          }
        }
        if (matches.length < needed) return;

        // Välj ord utspridda över meningen så att luckorna testar olika delar.
        const selected = [];
        for (let i = 0; i < needed; i++) {
          const target = Math.round((i + 1) * (matches.length / (needed + 1)) - 1);
          const candidate = matches[Math.max(0, Math.min(matches.length - 1, target))];
          if (candidate && !selected.includes(candidate)) selected.push(candidate);
        }
        for (const candidate of matches) {
          if (selected.length >= needed) break;
          if (!selected.includes(candidate)) selected.push(candidate);
        }
        if (selected.length !== needed) return;
        selected.sort((a, b) => a.start - b.start);

        let sentence = item.es;
        selected.slice().reverse().forEach(candidate => {
          sentence = sentence.slice(0, candidate.start) + "___" + sentence.slice(candidate.end);
        });

        const answers = selected.map(candidate => candidate.answer);
        const options = [...answers];
        selected.forEach(candidate => {
          const alternatives = sharedWords.getWords({
            partOfSpeech: candidate.entry.partOfSpeech
          }).filter(entry =>
            normalizeWord(entry.spanish.trim()) !== normalizeWord(candidate.answer) &&
            !options.some(option => normalizeWord(option) === normalizeWord(entry.spanish))
          );
          for (const entry of alternatives.sort(() => Math.random() - 0.5).slice(0, 3)) {
            options.push(entry.spanish);
          }
        });

        generated.push([sentence, item.sv, options, answers]);
      });

      // Behåll de handskrivna frågorna som reserv och fyll upp till minst 10.
      const legacy = LEGACY_BANK[level] || [];
      const combined = [...generated, ...legacy];
      result[level] = combined.slice(0, Math.max(10, generated.length));
    });

    return result;
  }

  const BANK = buildSharedBank();

  const style = document.createElement("style");
  style.textContent = `
    .complete-game{background:#fffdf8;border:1px solid #ebe5da;border-radius:20px;padding:24px;box-shadow:0 8px 28px #3a39200b}
    .complete-meta{display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap;color:var(--muted);font-weight:750;font-size:.92rem}
    .complete-progress{height:8px;background:#eeeade;border-radius:99px;overflow:hidden;margin:13px 0 22px}
    .complete-progress span{display:block;height:100%;width:0;background:var(--coral);transition:width .2s}
    .complete-levels{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:9px;margin:18px 0}
    .complete-level{padding:10px 8px;border:1px solid #e9e3d8;border-radius:12px;background:#fffefa;color:var(--ink);font:inherit;font-weight:750;cursor:pointer}
    .complete-level[aria-pressed=true]{border-color:var(--green);background:#e8f0e3;color:var(--green);box-shadow:inset 0 0 0 1px var(--green)}
    .complete-translation{padding:8px 12px;border-radius:10px;background:#f4ead5;color:var(--muted);margin:12px 0 7px;font-size:.86rem;line-height:1.45}
    .complete-translation::before{content:"Svenska · ";font-weight:800;color:var(--ink)}
    .complete-sentence{font-family:Georgia,serif;font-size:clamp(1.35rem,3vw,1.9rem);line-height:1.6;margin:8px 0 18px}
    .complete-game[data-level="advanced"] .complete-sentence{font-size:clamp(1.2rem,2.5vw,1.65rem);line-height:1.7}
    .complete-game[data-level="advanced"] .complete-slot{min-width:108px;min-height:46px}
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
    panel.querySelector(".complete-game").dataset.level = state.level;
    $("complete-count").textContent = `${LEVELS[state.level].label} · Mening ${state.index+1} av ${state.deck.length}`;
    $("complete-score").textContent = `Poäng: ${state.score}`;
    $("complete-progress-bar").style.width = `${state.index/state.deck.length*100}%`;
    $("complete-translation").textContent = item.swedish;
    $("complete-translation").hidden = !["beginner", "easy"].includes(state.level);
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

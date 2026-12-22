(() => {
  "use strict";

  const LEVELS = {
    beginner: { label: "Nybörjare", blanks: [1], note: "Korta meningar med vanliga ord. Läs den svenska meningen som stöd." },
    easy: { label: "Lätt", blanks: [1], note: "Lite längre meningar med vanliga verb, adjektiv och prepositioner." },
    medium: { label: "Medel", blanks: [2, 3], note: "Flera luckor i samma mening. Tänk på verbform och hur orden passar ihop." },
    advanced: { label: "Avancerad", blanks: [4, 5, 6], note: "Längre meningar med flera luckor och mer avancerad grammatik." },
    conversation: { label: "Konversation", blanks: [2, 3, 4], note: "Följ dialoger mellan två till fyra personer och fyll i orden som saknas." }
  };

  // Reservfrågor används endast om den gemensamma meningsbanken inte räcker.
  const LEGACY_BANK = {
    beginner: [
      ["Yo ___ pan.", "Jag äter bröd.", ["como","bebo","leo","tengo"], ["como"]],
      ["Ella ___ agua.", "Hon dricker vatten.", ["bebe","come","vive","abre"], ["bebe"]],
      ["El gato ___.", "Katten sover.", ["duerme","corre","canta","lee"], ["duerme"]],
      ["Nosotros ___ aquí.", "Vi bor här.", ["vivimos","bebemos","somos","vemos"], ["vivimos"]],
      ["Tú ___ un perro.", "Du har en hund.", ["tienes","tiene","tengo","quieres"], ["tienes"]]
    ],
    easy: [
      ["La niña come una manzana ___.", "Flickan äter ett rött äpple.", ["roja","rojo","grande","pequeño"], ["roja"]],
      ["Mi hermano ___ español hoy.", "Min bror studerar spanska i dag.", ["estudia","estudio","estudian","estudiar"], ["estudia"]],
      ["Nosotros caminamos ___ el parque.", "Vi promenerar genom parken.", ["por","para","con","sobre"], ["por"]],
      ["El perro pequeño duerme ___.", "Den lilla hunden sover här.", ["aquí","ayer","mañana","nunca"], ["aquí"]],
      ["La familia ___ a sus abuelos.", "Familjen hälsar på sina morföräldrar.", ["visita","visitan","visitamos","visitar"], ["visita"]]
    ],
    medium: [
      ["Ayer nosotros ___ al mercado y ___ fruta fresca.", "I går gick vi till marknaden och köpte färsk frukt.", ["fuimos","compramos","vamos","compra"], ["fuimos","compramos"]],
      ["Mi hermano ___ mucho, pero sus amigos ___ jugar al fútbol.", "Min bror studerar mycket, men hans vänner föredrar att spela fotboll.", ["estudia","prefieren","estudian","prefiere"], ["estudia","prefieren"]],
      ["Si mañana ___ buen tiempo, ___ una excursión.", "Om det blir fint väder i morgon gör vi en utflykt.", ["hace","haremos","hacemos","hará"], ["hace","haremos"]]
    ],
    advanced: [
      ["Aunque ___ mucho trabajo esta semana, espero ___ el informe antes del viernes y ___ a mis compañeros.", "Även om jag har mycket arbete den här veckan hoppas jag bli klar med rapporten före fredag och skicka den till mina kollegor.", ["tengo","terminar","enviar","tenga","termino"], ["tengo","terminar","enviar"]],
      ["Si ___ con más tiempo, ___ el tren, ___ nuestras maletas y no ___ que correr.", "Om vi hade gått hemifrån tidigare skulle vi ha hunnit med tåget, packat våra väskor och sluppit springa.", ["hubiéramos salido","habríamos tomado","preparado","habríamos tenido"], ["hubiéramos salido","habríamos tomado","preparado","habríamos tenido"]]
    ]
  };

  // Samtalen är en egen övningstyp: varje rad visar vem som talar.
  // Luckorna kan finnas hos olika personer i samma dialog.
  const CONVERSATIONS = [
    { sv: "Två vänner bestämmer vad de ska göra efter skolan.", lines: [["Ana","Hola, Luis. ¿Qué ___ hacer esta tarde?"],["Luis","Podemos ___ al parque."],["Ana","¡Buena idea! ¿A qué hora ___?"],["Luis","A las cinco."]], answers:["quieres","ir","quedamos"] },
    { sv: "En kund beställer på ett café.", lines: [["Camarero","Buenos días. ¿Qué ___ tomar?"],["Cliente","Quiero un café y una tostada, por ___."],["Camarero","¿Algo más?"],["Cliente","No, gracias. ¿Cuánto ___?" ]], answers:["desea","favor","cuesta"] },
    { sv: "Två personer frågar efter vägen till stationen.", lines: [["Marta","Perdone, ¿dónde está la ___?"],["Señor","Siga todo recto y gire a la ___."],["Marta","¿Está muy ___?"],["Señor","No, está a cinco minutos."]], answers:["estación","derecha","lejos"] },
    { sv: "En familj planerar helgens utflykt.", lines: [["Padre","¿Adónde ___ ir el sábado?"],["Madre","Me gustaría ___ a la playa."],["Hija","¡Yo también! ¿Podemos llevar la ___?"],["Padre","Claro, si hace buen tiempo."]], answers:["queréis","ir","comida"] },
    { sv: "En elev pratar med sin lärare.", lines: [["Alumno","Profesora, no ___ esta pregunta."],["Profesora","Vamos a ___ el ejercicio juntos."],["Alumno","¿Puede repetir la ___?"],["Profesora","Por supuesto."]], answers:["entiendo","hacer","explicación"] },
    { sv: "Vänner pratar om en resa.", lines: [["Sofía","¿Has ___ los billetes?"],["Pablo","Sí, los compré ___ internet."],["Sofía","¿A qué hora ___ el tren?"],["Pablo","Sale a las ocho y media."]], answers:["comprado","por","sale"] },
    { sv: "En gäst checkar in på ett hotell.", lines: [["Recepcionista","Buenas tardes. ¿Tiene una ___?"],["Huésped","Sí, está a nombre de García."],["Recepcionista","¿Me puede ___ el pasaporte?"],["Huésped","Claro. Aquí lo tiene."]], answers:["reserva","mostrar"] },
    { sv: "Två kollegor pratar om ett möte.", lines: [["Elena","¿A qué hora empieza la ___?"],["Diego","A las diez, en la sala ___."],["Elena","Perfecto. ¿Llevas los ___?"],["Diego","Sí, están preparados."]], answers:["reunión","principal","documentos"] },
    { sv: "Några vänner väljer mat till middag.", lines: [["Clara","¿Qué os apetece ___?"],["Mario","Podemos preparar una ___."],["Lucía","Yo puedo comprar las ___."],["Clara","¡Perfecto! Entonces cocinamos juntos."]], answers:["comer","ensalada","verduras"] },
    { sv: "Tre personer planerar en födelsedagsfest.", lines: [["Nuria","¿Cuándo es el ___ de Pablo?"],["Raúl","El sábado por la ___."],["Nuria","Tenemos que comprar un ___."],["Eva","Yo preparo la música."]], answers:["cumpleaños","noche","regalo"] },

    { sv: "En familj pratar om vad de ska laga till middag.", lines: [["Madre","¿Qué ___ para cenar?"],["Padre","Podemos preparar pescado."],["Hijo","Yo puedo ___ la mesa."],["Madre","Gracias. ¿Y tienes hambre?"],["Hija","Sí, tengo mucha ___."]], answers:["comemos","poner","hambre"] },
    { sv: "En turist köper en biljett på stationen.", lines: [["Turista","Quisiera un ___ para Madrid."],["Empleado","¿Solo ida o ___?"],["Turista","Ida y vuelta, por favor."],["Empleado","El tren ___ a las nueve."]], answers:["billete","ida y vuelta","sale"] },
    { sv: "Tre vänner pratar om vädret och helgen.", lines: [["Carlos","¿Qué tiempo va a hacer el sábado?"],["Lucía","Creo que va a ___."],["Andrés","Entonces podemos ir a la ___."],["Carlos","¡Buena idea! Llevaré una toalla."]], answers:["llover","playa"] },
    { sv: "En person frågar efter hjälp i en butik.", lines: [["Cliente","Disculpe, ¿puede ___?"],["Dependienta","Claro. ¿Qué está buscando?"],["Cliente","Busco una camisa de mi ___."],["Dependienta","Tenemos varias en aquella sección."]], answers:["ayudarme","talla"] },
    { sv: "Två studiekamrater förbereder sig inför ett prov.", lines: [["Pablo","¿Has estudiado para el ___?"],["Inés","Sí, pero necesito ___ los verbos."],["Pablo","Podemos practicar ___ de clase."],["Inés","¡Perfecto!"]], answers:["examen","repasar","después"] },
    { sv: "En läkare frågar en patient hur hen mår.", lines: [["Médica","¿Qué le ___?"],["Paciente","Me duele la cabeza y tengo ___."],["Médica","¿Desde cuándo se siente así?"],["Paciente","Desde ayer por la ___."]], answers:["pasa","fiebre","tarde"] },
    { sv: "Vänner bestämmer var de ska träffas.", lines: [["Eva","¿Dónde nos ___ esta noche?"],["Tomás","Delante del cine, a las ocho."],["Eva","¿Puedes llegar un poco ___?"],["Tomás","Sí, no hay problema."]], answers:["encontramos","antes"] },
    { sv: "En gäst frågar om frukosten på hotellet.", lines: [["Huésped","¿A qué hora ___ el desayuno?"],["Recepcionista","De siete a diez, en la planta baja."],["Huésped","¿Está incluido en el ___?"],["Recepcionista","Sí, por supuesto."]], answers:["sirven","precio"] },
    { sv: "En pappa pratar med sitt barn om skoldagen.", lines: [["Padre","¿Qué has hecho hoy en el ___?"],["Hija","Hemos leído un cuento y ___ matemáticas."],["Padre","¿Te ha gustado la ___?"],["Hija","Sí, ¡ha sido muy divertida!"]], answers:["colegio","estudiado","clase"] },
    { sv: "Två grannar pratar om en borttappad hund.", lines: [["Vecina","¿Has visto a mi ___?"],["Vecino","¿Es el perro pequeño de color marrón?"],["Vecina","Sí. Se llama ___."],["Vecino","Creo que está en el jardín."]], answers:["perro","Toby"] },
    { sv: "En kund vill betala på en restaurang.", lines: [["Cliente","La cuenta, por favor."],["Camarera","¿Va a pagar en ___ o con tarjeta?"],["Cliente","Con tarjeta. ¿Puedo ___ aquí?"],["Camarera","Sí, acerque la tarjeta al lector."]], answers:["efectivo","firmar"] },
    { sv: "Fyra vänner planerar en filmkväll.", lines: [["Mario","¿Qué película queremos ___?"],["Sara","A mí me gustan las comedias."],["Leo","Yo prefiero una de ___."],["Mario","Podemos votar."],["Sara","¡Vale! Prepararé las palomitas."]], answers:["ver","aventuras"] },
    { sv: "En person ringer för att boka en tid hos frisören.", lines: [["Recepcionista","Peluquería Sol, buenos días."],["Cliente","Quisiera ___ una cita."],["Recepcionista","¿Le viene bien el jueves?"],["Cliente","Sí, ¿a qué ___?"],["Recepcionista","A las cuatro de la tarde."]], answers:["reservar","hora"] },
    { sv: "En lärare delar ut en gruppuppgift.", lines: [["Profesor","Hoy vais a trabajar en ___."],["Alba","¿Tenemos que escribir un texto?"],["Profesor","Sí, y después vais a ___ el trabajo."],["Hugo","¿Podemos elegir los grupos?"],["Profesor","Claro, podéis trabajar juntos."]], answers:["grupos","presentar"] },
    { sv: "Två personer pratar om en kommande resa.", lines: [["Daniel","¿Has preparado la ___?"],["Mónica","Todavía no. Tengo que hacer la maleta."],["Daniel","No olvides el ___."],["Mónica","Gracias, lo pondré en el bolso."]], answers:["maleta","pasaporte"] }
    { sv: "Två kompisar hälsar på varandra.", lines: [["Lucía","Hola, ¿cómo ___?"],["Pablo","Muy bien, gracias. ¿Y ___?"],["Lucía","Bien. ¡Hasta luego!"]], answers:["estás","tú"] },
    { sv: "Ett barn frågar efter vatten.", lines: [["Niño","Mamá, tengo ___."],["Madre","Aquí tienes un vaso de ___."],["Niño","Gracias."]], answers:["sed","agua"] },
    { sv: "En person frågar vad klockan är.", lines: [["Ana","Perdona, ¿qué ___ es?"],["Señor","Son las ___."],["Ana","Muchas gracias."]], answers:["hora","tres"] },
    { sv: "Två vänner pratar om sin familj.", lines: [["Eva","¿Tienes ___?"],["Leo","Sí, tengo un hermano y una ___."],["Eva","¡Qué bien!"]], answers:["hermanos","hermana"] },
    { sv: "En kund köper frukt.", lines: [["Cliente","Quiero dos ___, por favor."],["Vendedor","¿Algo más?"],["Cliente","No, gracias. ¿Cuánto ___?"]], answers:["manzanas","cuestan"] },
    { sv: "Två vänner bestämmer en mötesplats.", lines: [["Marta","¿Dónde nos ___?"],["Sergio","En la ___ del centro."],["Marta","Perfecto, hasta ahora."]], answers:["vemos","plaza"] },
    { sv: "En elev berättar om sin skoldag.", lines: [["Luis","¿A qué hora ___ las clases?"],["Inés","A las ocho. Después ___ con mis amigos."],["Luis","¡Hasta mañana!"]], answers:["empiezan","como"] },
    { sv: "En person frågar efter ett ledigt bord.", lines: [["Cliente","Buenas tardes. ¿Tiene una ___ para dos?"],["Camarera","Sí, pueden sentarse ___."],["Cliente","Muchas gracias."]], answers:["mesa","aquí"] },
    { sv: "En resenär frågar om bussförbindelser.", lines: [["Turista","¿Este autobús ___ al aeropuerto?"],["Empleado","Sí, pero tiene que ___ en la última parada."],["Turista","¿Cuánto tiempo ___ el viaje?"],["Empleado","Unos treinta minutos."]], answers:["va","bajar","dura"] },
    { sv: "Två vänner planerar helgen.", lines: [["Clara","¿Qué te gustaría ___ este fin de semana?"],["Diego","Podríamos visitar el museo si ___ abierto."],["Clara","Buena idea. También podemos ___ algo juntos."],["Diego","¡Me parece perfecto!"]], answers:["hacer","está","preparar"] },
    { sv: "En kund lämnar tillbaka en tröja.", lines: [["Cliente","Quisiera ___ esta camisa."],["Dependiente","¿Tiene el ___?"],["Cliente","Sí, aquí está. La talla no me ___."],["Dependiente","Podemos cambiarla."]], answers:["devolver","recibo","queda"] },
    { sv: "En person bokar ett hotellrum.", lines: [["Huésped","¿El desayuno está ___ en el precio?"],["Recepcionista","Sí, se ___ de siete a diez."],["Huésped","¿Y dónde está el ___?"],["Recepcionista","En la primera planta."]], answers:["incluido","sirve","ascensor"] },
    { sv: "En elev ber om hjälp med en uppgift.", lines: [["Estudiante","No estoy seguro de cómo ___ este problema."],["Profesora","Primero tienes que ___ el texto con atención."],["Estudiante","¿Podría darme otro ___?"],["Profesora","Claro, vamos a verlo juntos."]], answers:["resolver","leer","ejemplo"] },
    { sv: "Kollegor diskuterar en försening.", lines: [["Elena","¿Sabes por qué se ha ___ la reunión?"],["Marco","Parece que el director todavía no ha ___."],["Elena","Entonces tendremos que ___ el horario."],["Marco","Sí, avisaré al resto del equipo."]], answers:["retrasado","llegado","cambiar"] },
    { sv: "Vänner pratar om en flytt.", lines: [["Raúl","¿Ya has ___ todas las cajas?"],["Mónica","Casi todas, aunque todavía me ___ algunos libros."],["Raúl","Si quieres, puedo ___ a transportarlos."],["Mónica","Te lo agradecería muchísimo."]], answers:["preparado","quedan","ayudar"] },
    { sv: "En person beskriver ett problem med en bokning.", lines: [["Cliente","Hice la reserva ayer, pero no aparece en el sistema."],["Agente","¿Podría decirme con qué nombre la ___?"],["Cliente","La hice a nombre de García y recibí una ___."],["Agente","Voy a comprobarlo para ver qué ha ___."],["Cliente","Muchas gracias por su ayuda."]], answers:["registró","confirmación","ocurrido"] },
    { sv: "Två personer försöker lösa ett missförstånd.", lines: [["Sara","Pensé que habíamos quedado a las seis."],["Miguel","Yo entendí que nos ___ después de cenar."],["Sara","Puede que no nos ___ bien por teléfono."],["Miguel","Es posible. La próxima vez lo ___ por mensaje."],["Sara","De acuerdo, así evitaremos confusiones."]], answers:["veríamos","explicáramos","confirmaremos"] },
    { sv: "En grupp diskuterar hur ett projekt ska genomföras.", lines: [["Coordinadora","Es importante que todos ___ sus propuestas antes del viernes."],["Pablo","¿Quieres que también ___ un presupuesto?"],["Coordinadora","Sí, siempre que ___ los gastos principales."],["Lucía","Me encargaré de esa parte y os enviaré los datos."],["Coordinadora","Perfecto. Revisaremos todo cuando ___ terminado."]], answers:["presenten","preparemos","incluyas","hayamos"] },
    { sv: "En person diskuterar ett erbjudande om arbete.", lines: [["Candidata","Agradezco que me ___ la oportunidad de participar."],["Entrevistador","Nos gustaría saber si ___ incorporarte el próximo mes."],["Candidata","Podría hacerlo, siempre que las condiciones se ___ por escrito."],["Entrevistador","Por supuesto. Te enviaremos el documento para que lo ___ con calma."],["Candidata","Lo revisaré antes de tomar una decisión."]], answers:["hayan dado","podrías","aclaren","examines"] },
    { sv: "Två kollegor utvärderar ett möte som inte gick som planerat.", lines: [["Inés","Si hubiéramos enviado el informe antes, quizá la reunión ___ sido más productiva."],["Javier","Es cierto, aunque también habría ayudado que todos ___ los datos."],["Inés","Para la próxima, propongo que ___ una revisión previa."],["Javier","De acuerdo, siempre que cada departamento ___ a tiempo."],["Inés","Entonces dejaré constancia de lo que hemos acordado."]], answers:["habría","hubieran revisado","organicemos","colabore"]}
  ];

  const normalize = value => String(value || "").toLocaleLowerCase("es").normalize("NFC");
  const clean = value => normalize(value).trim().replace(/[.!?¿¡,;:]/g, "");
  const shuffle = list => {
    const copy = [...list];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  };
  const escapeHtml = value => String(value).replace(/[&<>"']/g, ch => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));

  function buildSharedBank() {
    const sentenceBank = window.HolaSentenceBank;
    const wordBank = window.HolaWordBank;
    const result = {};
    if (!sentenceBank || !wordBank || typeof wordBank.getWords !== "function") return LEGACY_BANK;

    const words = wordBank.getWords();
    const bySpanish = new Map();
    words.forEach(entry => {
      const key = normalize(entry.spanish.trim());
      if (key && !bySpanish.has(key)) bySpanish.set(key, entry);
    });

    ["beginner","easy","medium","advanced"].forEach(level => {
      const group = sentenceBank[level];
      const sentences = group && Array.isArray(group.sentences) ? group.sentences : [];
      const generated = [];
      sentences.forEach(item => {
        if (!item || !item.es) return;
        const matches = [];
        const regex = /[\p{L}áéíóúüñÁÉÍÓÚÜÑ]+/gu;
        let match;
        while ((match = regex.exec(item.es)) !== null) {
          const entry = bySpanish.get(normalize(match[0]));
          if (entry && !matches.some(candidate => candidate.start === match.index)) {
            matches.push({start:match.index,end:match.index+match[0].length,answer:match[0],entry});
          }
        }
        const min = LEVELS[level].blanks[0];
        if (matches.length < min) return;
        const count = Math.min(LEVELS[level].blanks[1] || min, matches.length);
        const wanted = level === "medium" ? Math.min(count, Math.random() < .5 ? 2 : 3)
          : level === "advanced" ? Math.min(count, 4 + Math.floor(Math.random()*3)) : min;
        const selected = [];
        for (let i=0;i<wanted;i++) {
          const target = Math.round((i+1)*(matches.length/(wanted+1))-1);
          const candidate = matches[Math.max(0,Math.min(matches.length-1,target))];
          if (candidate && !selected.includes(candidate)) selected.push(candidate);
        }
        for (const candidate of shuffle(matches)) {
          if (selected.length >= wanted) break;
          if (!selected.includes(candidate)) selected.push(candidate);
        }
        if (selected.length !== wanted) return;
        selected.sort((a,b)=>a.start-b.start);
        let sentence = item.es;
        [...selected].reverse().forEach(candidate => {
          sentence = sentence.slice(0,candidate.start) + "___" + sentence.slice(candidate.end);
        });
        const answers = selected.map(candidate=>candidate.answer);
        const options = [...answers];
        selected.forEach(candidate => {
          const sameClass = words.filter(entry =>
            entry.partOfSpeech === candidate.entry.partOfSpeech &&
            normalize(entry.spanish) !== normalize(candidate.answer) &&
            !options.some(option=>normalize(option)===normalize(entry.spanish))
          );
          const sameLevel = sameClass.filter(entry=>!entry.level || !candidate.entry.level || entry.level===candidate.entry.level);
          const pool = sameLevel.length >= 3 ? sameLevel : sameClass;
          shuffle(pool).slice(0,3).forEach(entry=>options.push(entry.spanish));
        });
        generated.push({sentence,swedish:item.sv || "",options:[...new Set(options)],answers});
      });
      const legacy = (LEGACY_BANK[level] || []).map(row=>({sentence:row[0],swedish:row[1],options:row[2],answers:row[3]}));
      const seen = new Set();
      result[level] = shuffle([...generated,...legacy]).filter(item=>{
        const key=item.sentence;
        if(seen.has(key)) return false;
        seen.add(key); return true;
      });
    });
    return result;
  }

  const BANK = buildSharedBank();
  const CONVERSATION_LEVELS = {
    beginner: { label: "Nybörjare", blanks: 1, note: "Mycket korta vardagsdialoger med enkla ord, korta repliker och svensk översättning." },
    easy: { label: "Lätt", blanks: 2, note: "Lite längre vardagsdialoger med vanliga verb, frågor och svar. Svensk översättning visas." },
    medium: { label: "Medel", blanks: 3, note: "Mer varierade dialoger med längre repliker, fler ord och grammatiska variationer. Ingen svensk översättning." },
    advanced: { label: "Avancerad", blanks: 99, note: "Längre och mer innehållsrika dialoger. Luckor i varje replik, fler ord att skilja mellan och ingen svensk översättning." }
  };

  // Dialogerna sorteras efter språk- och innehållsnivå, inte bara antal luckor.
  // Indexen avser ordningen i CONVERSATIONS ovan.
  const CONVERSATION_POOLS = {
    beginner: [0, 1, 2, 4, 9, 10, 15, 25, 26, 27, 28],
    easy: [3, 5, 6, 12, 16, 17, 19, 20, 21, 22, 23, 24, 29, 30, 31, 32],
    medium: [7, 8, 11, 13, 14, 18, 33, 34, 35, 36],
    advanced: [37, 38, 39, 40, 41, 42, 43, 44]
  };

  const DIALOGUE_BANK = CONVERSATIONS.map((dialogue,index) => {
    const answers = [...dialogue.answers];
    let blankIndex = 0;
    const lines = dialogue.lines.map(([speaker,text]) => ({
      speaker,
      text:text.replace(/___/g,()=>`{{${blankIndex++}}}`)
    }));
    const distractors = shuffle(CONVERSATIONS.flatMap(item=>item.answers))
      .filter((word,i,list)=>list.findIndex(other=>normalize(other)===normalize(word))===i && !answers.some(answer=>normalize(answer)===normalize(word)))
      .slice(0,12);
    const options = shuffle([...answers, ...distractors]);
    const difficulty = Object.keys(CONVERSATION_POOLS).find(level => CONVERSATION_POOLS[level].includes(index)) || "medium";
    return {id:`dialogue-${index}`,difficulty,swedish:dialogue.sv,lines,answers,options};
  });

  function conversationVariant(dialogue, difficulty) {
    const config = CONVERSATION_LEVELS[difficulty] || CONVERSATION_LEVELS.beginner;
    const count = Math.min(dialogue.answers.length, config.blanks);
    const answers = dialogue.answers.slice(0, count);
    const lines = dialogue.lines.map(line => ({
      speaker: line.speaker,
      text: line.text.replace(/\{\{(\d+)\}\}/g, (token, rawIndex) => {
        const index = Number(rawIndex);
        return index < count ? `{{${index}}}` : (dialogue.answers[index] || token);
      })
    }));

    // På avancerad nivå ska varje replik innehålla minst en lucka.
    // Om en replik saknar lucka väljs ett innehållsord och läggs till som ett nytt svar.
    if (difficulty === "advanced") {
      lines.forEach(line => {
        if (/\{\{\d+\}\}/.test(line.text)) return;
        const candidates = [...line.text.matchAll(/[\p{L}áéíóúüñÁÉÍÓÚÜÑ]+/gu)]
          .filter(match => match[0].length > 3)
          .sort((a, b) => b[0].length - a[0].length);
        const chosen = candidates[0];
        if (!chosen) return;
        const answerIndex = answers.length;
        answers.push(chosen[0]);
        line.text = line.text.slice(0, chosen.index) + `{{${answerIndex}}}` + line.text.slice(chosen.index + chosen[0].length);
      });
    }

    const distractors = dialogue.options.filter(word => !answers.some(answer => clean(answer) === clean(word)));
    const extraDistractors = difficulty === "advanced" ? 8 : difficulty === "medium" ? 6 : difficulty === "easy" ? 4 : 3;
    const options = shuffle([...answers, ...distractors.slice(0, extraDistractors)]);
    return { id: `${dialogue.id}-${difficulty}`, swedish: dialogue.swedish, lines, answers, options };
  }

  const style = document.createElement("style");
  style.textContent = `
    .complete-game{background:#fffdf8;border:1px solid #ebe5da;border-radius:20px;padding:24px;box-shadow:0 8px 28px #3a39200b}
    .complete-meta{display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap;color:var(--muted);font-weight:750;font-size:.92rem}
    .complete-progress{height:8px;background:#eeeade;border-radius:99px;overflow:hidden;margin:13px 0 22px}
    .complete-progress span{display:block;height:100%;width:0;background:var(--coral);transition:width .2s}
    .complete-levels{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:9px;margin:18px 0}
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
    .complete-learning{margin:16px 0 4px;padding:16px 18px;border:1px solid #dce6d5;border-radius:14px;background:#f2f6ee;color:var(--ink)}
    .complete-learning h3{margin:0 0 10px;font-size:1.05rem;color:var(--green)}
    .complete-learning-item{padding:10px 0;border-top:1px solid #dce6d5}
    .complete-learning-item:first-child{border-top:0}
    .complete-learning-item strong{display:block;margin-bottom:4px}
    .complete-learning-item p{margin:4px 0;line-height:1.5}
    .complete-learning-label{font-size:.78rem;text-transform:uppercase;letter-spacing:.04em;font-weight:800;color:var(--muted)}
    .complete-dialogue{display:grid;gap:10px;margin:14px 0 20px}
    .complete-dialogue[hidden]{display:none}
    .complete-conversation-levels{margin:14px 0;padding:13px;border:1px solid #e9e3d8;border-radius:12px;background:#faf8f1}
    .complete-conversation-label{display:block;margin-bottom:9px;font-size:.88rem;font-weight:800;color:var(--muted)}
    .complete-conversation-buttons{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px}
    .complete-conversation-level{padding:9px 7px;border:1px solid #e2dccf;border-radius:10px;background:#fff;color:var(--ink);font:inherit;font-weight:750;cursor:pointer}
    .complete-conversation-level[aria-pressed=true]{border-color:var(--green);background:#e8f0e3;color:var(--green);box-shadow:inset 0 0 0 1px var(--green)}
    @media(max-width:560px){.complete-conversation-buttons{grid-template-columns:1fr 1fr}}
    .complete-dialogue[hidden]{display:none}
    .complete-dialogue-line{padding:12px 14px;border-radius:12px;background:#f5f2e9;line-height:1.8;border:1px solid #e8e2d7}
    .complete-dialogue-line:nth-child(even){margin-left:clamp(0px,5vw,42px);background:#eef3e9}
    .complete-dialogue-line:nth-child(odd){margin-right:clamp(0px,5vw,42px)}
    .complete-dialogue-speaker{display:inline-block;font-weight:850;color:var(--green);margin-right:9px;min-width:76px}
    @media(max-width:850px){.complete-levels{grid-template-columns:repeat(3,minmax(0,1fr))}}
    @media(max-width:560px){.complete-levels{grid-template-columns:1fr 1fr}.complete-game{padding:19px}}
  `;
  document.head.append(style);

  const launcher = document.createElement("div");
  launcher.className = "game-launch-row";
  launcher.dataset.gameRow = "complete";
  launcher.innerHTML = `<button class="card game-launcher" type="button" data-complete-launch aria-expanded="false" aria-controls="complete-panel">
    <span class="number">06</span><h3>Fyll i orden i meningar</h3>
    <p>Fyll i saknade ord i meningar och samtal. Dra orden till luckorna eller skriv svaren själv.</p>
    <span class="launcher-action">Öppna övningen <span aria-hidden="true">→</span></span>
  </button>`;
  const panel = document.createElement("div");
  panel.className = "game-panel";
  panel.id = "complete-panel";
  panel.hidden = true;
  panel.innerHTML = `
    <div class="section-head"><h2>Completa la frase</h2><p>Fyll i rätt ord i meningen eller dialogen.</p></div>
    <div class="complete-game">
      <div class="complete-meta"><span id="complete-count">Redo att börja</span><span id="complete-score">Poäng: 0</span></div>
      <div class="complete-progress" aria-hidden="true"><span id="complete-progress-bar"></span></div>
      <div class="complete-levels" role="group" aria-label="Välj svårighetsgrad">
        <button class="complete-level" data-level="beginner" aria-pressed="true">Nybörjare</button>
        <button class="complete-level" data-level="easy" aria-pressed="false">Lätt</button>
        <button class="complete-level" data-level="medium" aria-pressed="false">Medel</button>
        <button class="complete-level" data-level="advanced" aria-pressed="false">Avancerad</button>
        <button class="complete-level" data-level="conversation" aria-pressed="false">Konversation</button>
      </div>
      <div class="complete-conversation-levels" id="complete-conversation-levels" role="group" aria-label="Svårighetsgrad för konversation" hidden>
        <span class="complete-conversation-label">Svårighetsgrad i konversation:</span>
        <div class="complete-conversation-buttons">
          <button class="complete-conversation-level" data-conversation-level="beginner" aria-pressed="true">Nybörjare</button>
          <button class="complete-conversation-level" data-conversation-level="easy" aria-pressed="false">Lätt</button>
          <button class="complete-conversation-level" data-conversation-level="medium" aria-pressed="false">Medel</button>
          <button class="complete-conversation-level" data-conversation-level="advanced" aria-pressed="false">Avancerad</button>
        </div>
      </div>
      <p class="complete-help" id="complete-level-note">${LEVELS.beginner.note}</p>
      <div class="complete-translation" id="complete-translation">Svensk översättning visas här som stöd.</div>
      <div id="complete-dialogue" class="complete-dialogue" hidden></div>
      <p class="complete-sentence" id="complete-sentence"></p>
      <div class="complete-words" id="complete-words" aria-label="Ord att välja mellan"></div>
      <div class="complete-inputs" id="complete-inputs"></div>
      <p class="complete-help">Du kan dra ett ord till en lucka eller skriva ordet i fältet under. Vid fel får du svensk ordhjälp, grammatiktips och ett exempel.</p>
      <div class="complete-actions">
        <button class="button" id="complete-check" type="button">Kontrollera svar</button>
        <button class="button" id="complete-next" type="button" hidden>Nästa</button>
        <button class="button" id="complete-restart" type="button">Börja om</button>
      </div>
      <p class="complete-feedback" id="complete-feedback" aria-live="polite"></p>
      <section class="complete-learning" id="complete-learning" aria-live="polite" hidden><h3>📘 Lär dig mer</h3><div id="complete-learning-content"></div></section>
    </div>`;
  const chooser = document.querySelector("#spelval");
  const panels = document.querySelector(".game-panels");
  if (!chooser || !panels) return;
  chooser.append(launcher);
  panels.append(panel);

  const $ = id => panel.querySelector("#" + id);
  const state = {level:"beginner",conversationLevel:"beginner",deck:[],index:0,score:0,locked:false,started:false,sessionId:null,answerIds:[],startPromise:null};
  const getCurrent = () => state.deck[state.index];

  function closeOtherPanels() {
    document.querySelectorAll(".game-launcher").forEach(button=>button.setAttribute("aria-expanded","false"));
    document.querySelectorAll(".game-panel").forEach(item=>item.hidden=true);
  }
  launcher.querySelector("button").addEventListener("click",()=>{
    const opening=panel.hidden; closeOtherPanels();
    if(opening){panel.hidden=false;launcher.querySelector("button").setAttribute("aria-expanded","true");if(!state.started)startRound();panel.scrollIntoView({behavior:"smooth",block:"start"});}
  });

  function makeDeck() {
    const source=state.level==="conversation"?DIALOGUE_BANK.filter(item=>item.difficulty===state.conversationLevel).map(item=>conversationVariant(item,state.conversationLevel)):(BANK[state.level]||[]);
    const key=`hola-completa-recent-${state.level}`;
    let recent=[];
    try{recent=JSON.parse(sessionStorage.getItem(key)||"[]");}catch(_){}
    let available=source.filter(item=>!recent.includes(item.id||item.sentence));
    if(available.length<Math.min(10,source.length/2))available=source;
    state.deck=shuffle(available).slice(0,10);
    const used=state.deck.map(item=>item.id||item.sentence);
    try{sessionStorage.setItem(key,JSON.stringify([...recent,...used].slice(-Math.max(10,Math.floor(source.length*.35)))));}catch(_){}
  }
  function questionId(item,index){return String(item.id||item.sentence||(item.lines||[]).map(line=>line.speaker+":"+line.text).join("|")||("question-"+index)).slice(0,480);}
  function saveProgress(body){if(!window.SpanskaAuth||!SpanskaAuth.ready)return Promise.resolve(null);return SpanskaAuth.api("/api/sentence-progress?game=completa-frase",body,"POST").catch(error=>{console.warn("Completa la frase: resultatet kunde inte sparas.",error);return null;});}
  function startRound(){state.index=0;state.score=0;state.locked=false;state.started=true;makeDeck();state.sessionId=crypto.randomUUID();state.answerIds=state.deck.map((item,index)=>questionId(item,index));state.startPromise=saveProgress({action:"start",sessionId:state.sessionId,level:state.level,questionIds:state.answerIds});render();}

  function makeSlot(index) {
    const slot=document.createElement("span");slot.className="complete-slot";slot.dataset.slot=String(index);
    slot.textContent=`Lucka ${index+1}`;slot.setAttribute("aria-label",`Lucka ${index+1}`);
    slot.addEventListener("dragover",event=>{event.preventDefault();slot.classList.add("over");});
    slot.addEventListener("dragleave",()=>slot.classList.remove("over"));
    slot.addEventListener("drop",event=>{event.preventDefault();slot.classList.remove("over");const word=event.dataTransfer.getData("text/plain");if(word&&!state.locked)setInput(index,word);});
    return slot;
  }
  function setInput(index,value) {
    const input=$(`complete-input-${index}`);if(!input||state.locked)return;
    input.value=value;
    const slot=panel.querySelector(`[data-slot="${index}"]`);
    if(slot){slot.textContent=value||`Lucka ${index+1}`;slot.classList.toggle("filled",!!value);}
  }
  function renderChoices(item) {
    const choices=shuffle(item.options||item.answers);
    $("complete-words").replaceChildren(...choices.map(word=>{
      const button=document.createElement("button");button.type="button";button.className="complete-word";button.draggable=true;button.textContent=word;
      button.addEventListener("dragstart",event=>event.dataTransfer.setData("text/plain",word));
      button.addEventListener("click",()=>{if(state.locked)return;const empty=item.answers.findIndex((_,i)=>!$(`complete-input-${i}`).value);if(empty>=0)setInput(empty,word);});
      return button;
    }));
    $("complete-inputs").replaceChildren(...item.answers.map((answer,index)=>{
      const input=document.createElement("input");input.className="complete-input";input.id=`complete-input-${index}`;input.type="text";input.autocomplete="off";input.spellcheck=false;input.placeholder=`Skriv ord ${index+1} här`;input.setAttribute("aria-label",`Skriv ord ${index+1}`);
      input.addEventListener("input",()=>{const slot=panel.querySelector(`[data-slot="${index}"]`);if(slot){slot.textContent=input.value||`Lucka ${index+1}`;slot.classList.toggle("filled",!!input.value);}});
      input.addEventListener("keydown",event=>{if(event.key==="Enter")checkAnswer();});
      return input;
    }));
  }
  function render() {
    const item=getCurrent();if(!item)return summary();
    panel.querySelector(".complete-game").dataset.level=state.level;
    $("complete-count").textContent=`${LEVELS[state.level].label}${state.level==="conversation"?` – ${CONVERSATION_LEVELS[state.conversationLevel].label}`:""} · ${state.level==="conversation"?"Dialog":"Mening"} ${state.index+1} av ${state.deck.length}`;
    $("complete-score").textContent=`Poäng: ${state.score}`;
    $("complete-progress-bar").style.width=`${state.index/state.deck.length*100}%`;
    $("complete-translation").textContent=item.swedish||"";
    $("complete-translation").hidden=!(state.level==="beginner"||state.level==="easy"||(state.level==="conversation"&&state.conversationLevel!=="advanced"));
    $("complete-conversation-levels").hidden=state.level!=="conversation";
    $("complete-conversation-levels").querySelectorAll("[data-conversation-level]").forEach(button=>button.setAttribute("aria-pressed",String(button.dataset.conversationLevel===state.conversationLevel)));
    if(state.level==="conversation")$("complete-level-note").textContent=CONVERSATION_LEVELS[state.conversationLevel].note;
    $("complete-level-note").textContent=LEVELS[state.level].note;
    $("complete-feedback").textContent="";$("complete-feedback").dataset.tone="";$("complete-learning").hidden=true;$("complete-learning-content").replaceChildren();
    $("complete-check").hidden=false;$("complete-next").hidden=true;
    const dialogue=state.level==="conversation";
    $("complete-dialogue").hidden=!dialogue;
    $("complete-sentence").hidden=dialogue;
    if(dialogue){
      let slotIndex=0;
      $("complete-dialogue").replaceChildren(...item.lines.map(line=>{
        const row=document.createElement("div");row.className="complete-dialogue-line";
        const speaker=document.createElement("span");speaker.className="complete-dialogue-speaker";speaker.textContent=`${line.speaker}:`;
        row.append(speaker);
        const parts=line.text.split(/(\{\{\d+\}\})/g);
        parts.forEach(part=>{
          const match=part.match(/^\{\{(\d+)\}\}$/);
          if(match)row.append(makeSlot(Number(match[1])));
          else row.append(document.createTextNode(part));
        });
        return row;
      }));
    } else {
      const tokens=item.sentence.split(/(___)/g);let blank=0;
      $("complete-sentence").replaceChildren(...tokens.map(token=>token!=="___"?document.createTextNode(token):makeSlot(blank++)));
    }
    renderChoices(item);
  }
  function findWordEntry(word) {
    try {
      const bank = window.HolaWordBank;
      if (!bank || typeof bank.getWords !== "function") return null;
      return bank.getWords().find(entry => normalize(entry.spanish || "") === normalize(word)) || null;
    } catch (_) { return null; }
  }
  function wordMeaning(entry, word) {
    if (!entry) return "En svensk ordöversättning finns inte i ordlistan för just det här ordet.";
    return entry.swedish || entry.svenska || entry.translation || entry.meaningSv || entry.meaning || "Betydelsen framgår av meningen och sammanhanget.";
  }
  function grammarNote(word, entry, item) {
    const pos = String(entry && (entry.partOfSpeech || entry.type || entry.wordClass) || "").toLowerCase();
    if (/verb/.test(pos) || /(?:ar|er|ir|ó|ió|aron|ieron|aba|ía|amos|emos|imos)$/.test(word.toLowerCase())) {
      return "Det här är ett verb. Verbformen behöver passa ihop med personen (jag, du, han/hon, vi) och med tiden i meningen. Titta särskilt på vem som utför handlingen.";
    }
    if (/adjective|adjektiv/.test(pos) || /[oa]s?$/.test(word.toLowerCase())) {
      return "Adjektiv beskriver ett substantiv och anpassas ofta efter dess genus och antal: maskulinum/femininum och singular/plural. Kontrollera vilket ord adjektivet beskriver.";
    }
    if (/preposition/.test(pos)) {
      return "Prepositioner visar till exempel riktning, plats eller samband. På spanska används olika småord beroende på uttrycket – lär dig gärna hela frasen tillsammans.";
    }
    if (/noun|substantiv/.test(pos)) {
      return "Det här är ett substantiv. Kontrollera om sammanhanget kräver singular eller plural och om artikeln framför ordet passar (el/la/los/las).";
    }
    return "Läs orden före och efter luckan. De visar vilken ordklass och form som passar bäst i sammanhanget.";
  }
  function exampleFor(word, entry) {
    return `Exempel: «La palabra “${word}” es importante.» – Ordet ”${word}” är viktigt.`;
  }
  function renderLearning(item, results) {
    const box = $("complete-learning");
    const content = $("complete-learning-content");
    const cards = item.answers.map((answer, index) => {
      if (results[index]) return null;
      const entry = findWordEntry(answer);
      const wrapper = document.createElement("div");
      wrapper.className = "complete-learning-item";
      const title = document.createElement("strong");
      title.textContent = `Lucka ${index + 1}: ${answer} – ${wordMeaning(entry, answer)}`;
      const grammarLabel = document.createElement("span"); grammarLabel.className = "complete-learning-label"; grammarLabel.textContent = "Grammatik och sammanhang";
      const grammar = document.createElement("p"); grammar.textContent = grammarNote(answer, entry, item);
      const exampleLabel = document.createElement("span"); exampleLabel.className = "complete-learning-label"; exampleLabel.textContent = "Exempel";
      const example = document.createElement("p"); example.textContent = exampleFor(answer, entry);
      wrapper.append(title, grammarLabel, grammar, exampleLabel, example);
      if (state.level === "conversation") {
        const dialogueTip = document.createElement("p");
        dialogueTip.textContent = "I en dialog hjälper repliken före och efter luckan dig att förstå situationen och vilken ton som passar.";
        wrapper.append(dialogueTip);
      }
      return wrapper;
    }).filter(Boolean);
    content.replaceChildren(...cards);
    if (!cards.length) {
      const note = document.createElement("p"); note.textContent = "Alla svar var rätt! Läs gärna igenom orden och använd dem i egna meningar."; content.replaceChildren(note);
    }
    box.hidden = false;
  }

  async function checkAnswer() {
    if(state.locked)return;
    const item=getCurrent();
    const entered=item.answers.map((_,i)=>$(`complete-input-${i}`).value);
    if(entered.some(value=>!value.trim())){$("complete-feedback").textContent="Fyll i alla luckor innan du kontrollerar.";$("complete-feedback").dataset.tone="error";return;}
    state.locked=true;
    const results=entered.map((value,i)=>clean(value)===clean(item.answers[i]));
    renderLearning(item, results);
    const spanish=state.level==="conversation" ? item.lines.map(line=>line.speaker+": "+line.text.replace(/\{\{\d+\}\}/g,"___")).join(" / ") : item.sentence;
    await state.startPromise;
    await saveProgress({action:"answer",attemptId:crypto.randomUUID(),sessionId:state.sessionId,level:state.level,questionId:state.answerIds[state.index],spanish:String(spanish||"").slice(0,600),swedish:String(item.swedish||"").slice(0,400),answers:item.answers,correct:results.every(Boolean)});
    const correct=results.every(Boolean);
    results.forEach((ok,index)=>{
      const slot=panel.querySelector(`[data-slot="${index}"]`);
      if(slot){slot.style.borderColor=ok?"var(--green)":"#a44735";slot.title=ok?"Rätt svar":"Rätt svar: "+item.answers[index];if(!ok)slot.textContent=item.answers[index];}
      $(`complete-input-${index}`).disabled=true;
    });
    if(correct){state.score++;$("complete-feedback").textContent="Helt rätt! ¡Muy bien!";$("complete-feedback").dataset.tone="success";}
    else{
      const corrections=item.answers.map((answer,i)=>results[i]?null:`Lucka ${i+1}: ${answer}`).filter(Boolean);
      $("complete-feedback").textContent=`Inte riktigt. ${results.filter(Boolean).length} av ${results.length} rätt. Rätt svar: ${corrections.join(" · ")}.`;
      $("complete-feedback").dataset.tone="error";
    }
    $("complete-score").textContent=`Poäng: ${state.score}`;
    $("complete-check").hidden=true;$("complete-next").hidden=false;
    $("complete-next").textContent=state.index===state.deck.length-1?"Visa resultat":"Nästa";
  }
  function summary() {
    if(state.sessionId){saveProgress({action:"complete",sessionId:state.sessionId});state.sessionId=null;}
    $("complete-count").textContent="Rundan klar!";$("complete-progress-bar").style.width="100%";
    $("complete-translation").textContent="Bra jobbat – du har gått igenom hela rundan.";
    $("complete-dialogue").hidden=true;$("complete-sentence").hidden=false;$("complete-learning").hidden=true;
    $("complete-sentence").textContent=`Du fick ${state.score} av ${state.deck.length} rätt.`;
    $("complete-words").replaceChildren();$("complete-inputs").replaceChildren();
    $("complete-feedback").textContent=state.score===state.deck.length?"¡Excelente! Alla rätt!":"Träna gärna igen och försök slå ditt resultat.";
    $("complete-feedback").dataset.tone="success";
    $("complete-check").hidden=true;$("complete-next").hidden=false;$("complete-next").textContent="Spela igen";
  }
  $("complete-check").addEventListener("click",checkAnswer);
  $("complete-next").addEventListener("click",()=>{if(state.index>=state.deck.length){startRound();return;}state.index++;state.locked=false;render();});
  $("complete-restart").addEventListener("click",startRound);
  panel.querySelectorAll(".complete-level").forEach(button=>button.addEventListener("click",()=>{
    state.level=button.dataset.level;
    panel.querySelectorAll(".complete-level").forEach(item=>item.setAttribute("aria-pressed",String(item===button)));
    startRound();
  }));
  panel.querySelectorAll(".complete-conversation-level").forEach(button=>button.addEventListener("click",()=>{
    state.conversationLevel=button.dataset.conversationLevel;
    panel.querySelectorAll(".complete-conversation-level").forEach(item=>item.setAttribute("aria-pressed",String(item===button)));
    startRound();
  }));
})();

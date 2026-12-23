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
    { sv: "Två personer pratar om en kommande resa.", lines: [["Daniel","¿Has preparado la ___?"],["Mónica","Todavía no. Tengo que hacer la maleta."],["Daniel","No olvides el ___."],["Mónica","Gracias, lo pondré en el bolso."]], answers:["maleta","pasaporte"] },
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
    beginner: [0, 1, 2, 4, 9, 10, 15, 25, 26, 27, 28, ...Array.from({length:12},(_,i)=>45+i)],
    easy: [3, 5, 6, 12, 16, 17, 19, 20, 21, 22, 23, 24, 29, 30, 31, 32, ...Array.from({length:12},(_,i)=>57+i)],
    medium: [7, 8, 11, 13, 14, 18, 33, 34, 35, 36, ...Array.from({length:12},(_,i)=>69+i), ...Array.from({length:20},(_,i)=>93+i)],
    advanced: [37, 38, 39, 40, 41, 42, 43, 44, ...Array.from({length:12},(_,i)=>81+i), ...Array.from({length:29},(_,i)=>113+i)]
  };


  // Extra dialoger: utbyggnad med fler vardagliga situationer och tydlig progression.
  const EXTRA_CONVERSATIONS = [
    // Nybörjare – korta repliker och grundläggande A1-ord.
    { sv:"Två vänner hälsar på morgonen.", lines:[["Ana","¡Buenos ___, Luis!"],["Luis","¡Hola, Ana! ¿Cómo ___?"],["Ana","Muy bien, gracias."]], answers:["días","estás"] },
    { sv:"En person presenterar sin familj.", lines:[["Pablo","Esta es mi ___. Se llama Marta."],["Eva","Mucho gusto. ¿Y él es tu ___?"],["Pablo","Sí, es mi hermano."]], answers:["madre","padre"] },
    { sv:"En kund frågar efter bröd i en butik.", lines:[["Cliente","¿Tiene ___ fresco?"],["Dependiente","Sí, está aquí."],["Cliente","Quiero una ___."]], answers:["pan","barra"] },
    { sv:"Två barn pratar om sina husdjur.", lines:[["Lola","Tengo un ___. Se llama Max."],["Nico","¡Qué bonito! Yo tengo una ___."],["Lola","¿Cómo se llama?"]], answers:["perro","gata"] },
    { sv:"En person frågar var toaletten finns.", lines:[["Turista","Perdón, ¿dónde está el ___?"],["Señora","Está al lado de la ___."],["Turista","Muchas gracias."]], answers:["baño","cocina"] },
    { sv:"Vänner väljer färg på en tröja.", lines:[["Mia","¿Te gusta esta camiseta ___?"],["Leo","Sí, pero prefiero la ___."],["Mia","También es bonita."]], answers:["azul","verde"] },
    { sv:"En elev frågar vad läraren heter.", lines:[["Alumno","¿Cómo se ___ usted?"],["Profesora","Me llamo Carmen."],["Alumno","Mucho ___."]], answers:["llama","gusto"] },
    { sv:"Två personer pratar om vädret.", lines:[["Sara","Hoy hace mucho ___."],["Tomás","Sí, y hace ___ también."],["Sara","Vamos a casa."]], answers:["frío","viento"] },
    { sv:"En person beställer en dryck.", lines:[["Cliente","Quiero un ___, por favor."],["Camarero","¿Con leche o ___ leche?"],["Cliente","Con leche, gracias."]], answers:["café","sin"] },
    { sv:"Vänner frågar varandra var de bor.", lines:[["Nora","¿Dónde ___?"],["Iván","Vivo en Madrid. ¿Y tú?"],["Nora","Yo vivo en Sevilla."]], answers:["vives"] },
    { sv:"En person frågar efter priset.", lines:[["Cliente","¿Cuánto ___ este libro?"],["Vendedor","Cuesta diez euros."],["Cliente","Aquí tiene."]], answers:["cuesta"] },
    { sv:"Två vänner säger hej då.", lines:[["Luis","Tengo que irme. ¡Hasta ___!"],["Marta","¡Hasta mañana! Que te vaya ___."],["Luis","¡Gracias!"]], answers:["luego","bien"] },

    // Lätt – vardagliga ärenden och lite längre repliker.
    { sv:"En kund bokar ett bord för kvällen.", lines:[["Cliente","Quisiera reservar una mesa para ___ personas."],["Camarero","¿A qué ___?"],["Cliente","A las nueve, si es posible."],["Camarero","Perfecto, queda reservada."]], answers:["cuatro","hora"] },
    { sv:"En vän frågar om vägen till biblioteket.", lines:[["Clara","¿Sabes cómo puedo llegar a la ___?"],["Mario","Sigue recto y gira a la ___. "],["Clara","¿Está cerca de aquí?"],["Mario","Sí, está detrás del banco."]], answers:["biblioteca","izquierda"] },
    { sv:"Två personer planerar att träna tillsammans.", lines:[["Dani","¿Quieres venir al gimnasio conmigo mañana?"],["Rosa","Sí, pero tengo que ___ temprano."],["Dani","Podemos quedar a las siete."],["Rosa","De acuerdo. Llevaré mis ___."]], answers:["levantarme","zapatillas"] },
    { sv:"En resenär frågar om sitt tåg.", lines:[["Viajera","¿De qué andén sale el tren a Valencia?"],["Empleado","Sale del andén ___."],["Viajera","¿Y cuánto dura el ___?"],["Empleado","Una hora y media."]], answers:["tres","viaje"] },
    { sv:"En person lämnar ett meddelande.", lines:[["Recepcionista","Lo siento, la señora López no está."],["Visitante","¿Puede decirle que la he ___?"],["Recepcionista","Claro. ¿Quiere dejar algún ___?"],["Visitante","Sí, que me llame esta tarde."]], answers:["buscado","mensaje"] },
    { sv:"Vänner lagar middag tillsammans.", lines:[["Elena","Yo corto las verduras. ¿Puedes ___ el agua?"],["Paco","Claro. ¿Cuánta pasta ponemos?"],["Elena","Con doscientos gramos será ___. "],["Paco","Perfecto, pongo la mesa también."]], answers:["hervir","suficiente"] },
    { sv:"En kund provar skor.", lines:[["Dependienta","¿Qué número suele ___?"],["Cliente","Normalmente el cuarenta, pero estos me ___ un poco."],["Dependienta","Le traigo una talla más."],["Cliente","Gracias, voy a probarlos."]], answers:["usar","aprietan"] },
    { sv:"En person frågar om öppettider.", lines:[["Turista","¿A qué hora ___ el museo?"],["Empleado","A las diez, de martes a domingo."],["Turista","¿Hay descuento para ___?"],["Empleado","Sí, con el carné de estudiante."]], answers:["abre","estudiantes"] },
    { sv:"Två vänner pratar om en film.", lines:[["Alicia","¿Qué te pareció la película de anoche?"],["Bruno","Me gustó, aunque el final fue bastante ___."],["Alicia","A mí también. No me lo ___."],["Bruno","Deberíamos ver la segunda parte."]], answers:["inesperado","esperaba"] },
    { sv:"En person behöver ändra en tid.", lines:[["Paciente","No puedo venir el martes. ¿Sería posible ___ la cita?"],["Recepcionista","Tenemos una hora libre el jueves."],["Paciente","Me viene ___. ¿A las cinco?"],["Recepcionista","Sí, queda cambiado."]], answers:["cambiar","perfecto"] },
    { sv:"En gäst frågar om hotellets faciliteter.", lines:[["Huésped","¿Hay conexión a internet en las habitaciones?"],["Recepcionista","Sí, la contraseña aparece en la ___."],["Huésped","¿Y dónde puedo ___ el desayuno?"],["Recepcionista","En el comedor de la planta baja."]], answers:["tarjeta","tomar"] },
    { sv:"En vän ber om hjälp med flytten.", lines:[["Marta","¿Podrías ayudarme a ___ este armario?"],["Jorge","Claro. ¿Lo llevamos al salón?"],["Marta","Sí, pero primero hay que ___ los cajones."],["Jorge","De acuerdo, así será más fácil."]], answers:["mover","vaciar"] },

    // Medel – fler tempus, bisatser och mer naturliga samtal.
    { sv:"Kollegor diskuterar en ändrad tidsplan.", lines:[["Lucía","Si adelantamos la entrega, tendremos que ___ las prioridades."],["Andrés","Estoy de acuerdo, aunque algunos compañeros todavía no han ___ la primera parte."],["Lucía","Podemos repartir las tareas para que nadie se ___ demasiado."],["Andrés","Entonces prepararé una propuesta antes de la reunión."]], answers:["revisar","terminado","sobrecargue"] },
    { sv:"Två vänner pratar om en resa som blev inställd.", lines:[["Nerea","¿Te devolvieron el dinero del vuelo que ___?"],["Óscar","Sí, pero todavía estoy esperando que el hotel me ___."],["Nerea","Espero que lo resuelvan pronto."],["Óscar","Si no contestan mañana, volveré a ___." ]], answers:["cancelaron","responda","llamar"] },
    { sv:"En student diskuterar en uppsats med sin handledare.", lines:[["Tutora","El argumento es interesante, pero necesitas ___ mejor tus conclusiones."],["Estudiante","¿Cree que debería añadir más ___?"],["Tutora","Sí, siempre que las fuentes sean fiables y estén bien ___."],["Estudiante","Haré los cambios antes de entregar el trabajo."]], answers:["justificar","referencias","citadas"] },
    { sv:"Vänner försöker komma överens om en semester.", lines:[["Paula","Me gustaría que este año ___ a un lugar más tranquilo."],["Héctor","Podríamos alquilar una casa, siempre que no ___ demasiado."],["Paula","He encontrado una oferta que incluye el transporte."],["Héctor","Entonces conviene que la ___ antes de que suba el precio."]], answers:["fuéramos","cueste","reservemos"] },
    { sv:"En kund klagar på en felaktig faktura.", lines:[["Cliente","He revisado la factura y parece que me han ___ dos veces el mismo servicio."],["Agente","Lo siento. Voy a comprobar si el importe se ha ___ correctamente."],["Cliente","Agradecería que me ___ una factura corregida."],["Agente","Por supuesto, se la enviaremos en cuanto lo hayamos ___." ]], answers:["cobrado","registrado","enviaran","verificado"] },
    { sv:"Två grannar diskuterar ett renoveringsarbete.", lines:[["Vecina","Me preocupa que las obras ___ más de lo previsto."],["Vecino","El contratista aseguró que ___ terminadas a finales de mes."],["Vecina","Sería conveniente que nos ___ antes de hacer cambios."],["Vecino","Estoy de acuerdo; hablaré con él esta tarde."]], answers:["duren","estarían","avisaran"] },
    { sv:"En person berättar om ett nytt jobb.", lines:[["Mónica","Aunque al principio me ___ adaptarme, ahora me siento mucho más cómoda."],["Raúl","¿Te han explicado cuáles serán tus responsabilidades?"],["Mónica","Sí, pero todavía tengo que familiarizarme con el programa que ___ la empresa."],["Raúl","Seguro que pronto lo dominarás."]], answers:["costó","utiliza"] },
    { sv:"En grupp planerar ett evenemang.", lines:[["Organizadora","Necesitamos que cada equipo ___ su parte antes del jueves."],["Voluntario","¿Qué hacemos si algún proveedor no ___ a tiempo?"],["Organizadora","Tendremos una alternativa preparada por si ___ algún imprevisto."],["Voluntario","Perfecto, así podremos reaccionar rápidamente."]], answers:["termine","confirma","surge"] },
    { sv:"Två personer pratar om ett missat samtal.", lines:[["Elena","Te llamé varias veces, pero no conseguí ___ contigo."],["David","Lo siento, estaba en una reunión que se ___ más de lo esperado."],["Elena","Pensé que quizá ___ algún problema."],["David","No, todo está bien. Te habría escrito si hubiera podido."]], answers:["ponerme en contacto","prolongó","había"] },
    { sv:"En lärare ger återkoppling på en presentation.", lines:[["Profesor","La presentación estuvo bien organizada, aunque habría sido útil que ___ más ejemplos."],["Alumna","¿Cree que las diapositivas tenían demasiada información?"],["Profesor","Algunas sí. Conviene que ___ las ideas principales."],["Alumna","Las simplificaré antes de la próxima exposición."]], answers:["incluyeras","destaques"] },
    { sv:"Två vänner diskuterar ett miljöinitiativ.", lines:[["Irene","Si más vecinos ___ el transporte público, habría menos tráfico."],["Mateo","Es verdad, pero habría que mejorar la frecuencia de los autobuses."],["Irene","La propuesta que presentamos incluye varias medidas para que la gente ___ alternativas."],["Mateo","Ojalá el ayuntamiento las tenga en cuenta."]], answers:["utilizaran","conozca"] },
    { sv:"En person försöker lösa ett problem med en leverans.", lines:[["Compradora","El paquete figura como entregado, pero nadie lo ha ___ en casa."],["Agente","¿Ha preguntado a los vecinos por si lo ___ por error?"],["Compradora","Sí, y ninguno lo tiene. Necesito que ___ una investigación."],["Agente","Voy a abrir una incidencia ahora mismo."]], answers:["recibido","recogieron","inicien"] },

    // Avancerad – luckor i samtliga repliker fylls automatiskt av spellogiken.
    { sv:"En ledningsgrupp diskuterar konsekvenserna av ett förslag.", lines:[["Directora","Aunque la propuesta ___ viable, convendría evaluar sus efectos a largo plazo."],["Asesor","Coincido, sobre todo si tenemos en cuenta los recursos que ___ necesarios."],["Directora","Quisiera que el equipo ___ un análisis antes de comprometernos."],["Asesor","Lo prepararemos, siempre que se nos ___ acceso a los datos."],["Directora","Dejemos constancia de los riesgos para que nadie los ___ por alto."]], answers:["parezca","serían","elaborara","conceda","pase"] },
    { sv:"Två jurister granskar ett avtalsvillkor.", lines:[["Abogada","La cláusula establece que el proveedor ___ responsable de cualquier retraso injustificado."],["Colega","Eso podría interpretarse de otra manera si no se ___ el alcance de la obligación."],["Abogada","Precisamente por eso propongo que ___ una definición más precisa."],["Colega","De acuerdo, siempre que la modificación no ___ el equilibrio del contrato."],["Abogada","La revisaremos antes de que el documento ___ firmado."]], answers:["será","delimita","incluyamos","altere","sea"] },
    { sv:"Forskare diskuterar resultat som inte stämmer med hypotesen.", lines:[["Investigadora","Los datos no respaldan la hipótesis que ___ al comienzo del estudio."],["Investigador","Puede que el método de muestreo ___ influido en los resultados."],["Investigadora","Habría sido conveniente que ___ una muestra más amplia."],["Investigador","Aun así, los hallazgos ofrecen indicios que merecen ser ___."],["Investigadora","Redactemos las limitaciones para que las conclusiones no se ___ más allá de la evidencia."]], answers:["formulamos","haya","hubiéramos seleccionado","examinados","extiendan"] },
    { sv:"En diplomatisk diskussion om en gemensam överenskommelse.", lines:[["Representante","No podemos aceptar una condición que ___ en cuestión los compromisos anteriores."],["Mediadora","Quizá sea posible reformularla de modo que ambas partes ___ sus garantías."],["Representante","Siempre que se ___ un mecanismo de seguimiento, podríamos considerarlo."],["Mediadora","Propondré una redacción que ___ margen para futuras revisiones."],["Representante","Entonces esperaremos a que el texto definitivo nos sea ___."]], answers:["ponga","mantengan","establezca","deje","remitido"] },
    { sv:"En chef diskuterar en krisplan med sitt team.", lines:[["Jefa","De haberse detectado antes la incidencia, habríamos ___ parte del impacto."],["Técnico","Es posible que el sistema no ___ correctamente las señales de alerta."],["Jefa","Necesito que se ___ las causas sin descartar ninguna hipótesis."],["Técnico","Documentaremos cada cambio para que pueda ___ posteriormente."],["Jefa","Y activaremos el protocolo en cuanto ___ confirmada la amenaza."]], answers:["reducido","interpretara","investiguen","auditarse","quede"] },
    { sv:"Två especialistas diskuterar ett komplext översättningsproblem.", lines:[["Traductora","La expresión pierde matices si se ___ de forma demasiado literal."],["Editor","Tal vez convenga buscar una fórmula que ___ el registro del original."],["Traductora","Me preocupa que esa alternativa ___ una ambigüedad distinta."],["Editor","Podemos añadir una nota, siempre que no ___ la lectura."],["Traductora","Dejemos ambas opciones documentadas para que el cliente ___ una decisión informada."]], answers:["traduce","conserve","introduzca","entorpezca","tome"] },
    { sv:"En kommitté utvärderar ett utbildningsprogram.", lines:[["Presidenta","Los indicadores muestran una mejora, aunque no ___ atribuirla exclusivamente al programa."],["Miembro","Sería necesario que ___ los resultados con los de otros centros."],["Presidenta","De acuerdo, siempre que la comparación ___ las diferencias de contexto."],["Miembro","También deberíamos analizar si los cambios se han ___ con el tiempo."],["Presidenta","Incluyamos esa cuestión antes de que se ___ el informe final."]], answers:["podemos","contrastáramos","tenga en cuenta","mantenido","publique"] },
    { sv:"Två arkitekter granskar en byggnadsplan.", lines:[["Arquitecta","El diseño aprovecha la luz natural, pero habría que ___ la ventilación."],["Ingeniero","Si se modificara la distribución, quizá ___ reducir el consumo energético."],["Arquitecta","No quisiera que el cambio ___ la accesibilidad."],["Ingeniero","Podemos simular varias opciones antes de que se ___ una decisión."],["Arquitecta","Perfecto; documentemos los criterios que ___ cada alternativa."]], answers:["optimizar","lograríamos","comprometiera","adopte","justifican"] },
    { sv:"En journalist kontrollerar uppgifter inför publicering.", lines:[["Editora","No publicaremos una afirmación que no ___ contrastada con fuentes independientes."],["Periodista","He solicitado los documentos, aunque todavía no me los ___."],["Editora","Conviene que ___ también a la otra parte."],["Periodista","Lo haré para que su versión ___ reflejada en el artículo."],["Editora","Y conserva las notas por si alguien ___ la metodología."]], answers:["haya sido","han enviado","consultemos","quede","cuestiona"] },
    { sv:"En organisation planerar att utöka sin verksamhet.", lines:[["Directivo","La expansión solo tendrá sentido si ___ mantener la calidad del servicio."],["Consultora","Para ello sería imprescindible que se ___ procesos comunes."],["Directivo","No obstante, debemos evitar que la estructura ___ demasiado burocrática."],["Consultora","Podríamos establecer revisiones periódicas que ___ detectar desviaciones."],["Directivo","Presenta un plan que contemple los riesgos antes de que ___ la inversión."]], answers:["podemos","estandarizaran","se vuelva","permitan","aprobemos"] },
    { sv:"En forskare förklarar varför ett experiment måste upprepas.", lines:[["Investigador","Aunque el resultado ___ prometedor, todavía no podemos extraer conclusiones firmes."],["Colega","¿Consideras que algún factor externo ___ alterado las mediciones?"],["Investigador","Es una posibilidad que no ___ descartarse sin repetir el procedimiento."],["Colega","Asegurémonos de que las condiciones ___ idénticas."],["Investigador","Solo entonces podremos determinar si el efecto ___ reproducible."]], answers:["parezca","haya","debe","sean","es"] },
    { sv:"Två experter diskuterar en förhandling som kört fast.", lines:[["Negociadora","Si ambas partes ___ más flexibilidad, ya habríamos alcanzado un acuerdo."],["Asesor","Quizá el problema sea que ninguna quiera ___ públicamente."],["Negociadora","Necesitamos una propuesta que ___ los intereses esenciales de cada parte."],["Asesor","La presentaré siempre que no se ___ como una imposición."],["Negociadora","Y dejaremos margen para que los equipos técnicos la ___."]], answers:["mostraran","ceder","respete","interprete","desarrollen"] }
  ];

  // Stor utökning för Medel och Avancerad: längre samtal och rikare ordförråd.
  const EXTRA_HIGHER_CONVERSATIONS = [
    // MEDEL – arbete, samhälle, vardagsproblem, åsikter och grammatik.
    {sv:"Ett team försöker hinna klart med en viktig leverans.",lines:[["Jefa","Tenemos que entregar el proyecto el viernes, pero todavía faltan varias tareas."],["Carlos","Si distribuimos mejor el trabajo, quizá podamos ___ a tiempo."],["Lucía","Estoy de acuerdo, aunque necesitamos que cada persona ___ de su responsabilidad."],["Jefa","Preparad una lista para que podamos ___ el progreso cada mañana."],["Carlos","También convendría avisar al cliente si se ___ algún retraso."]],answers:["terminar","se encargue","revisar","produce"]},
    {sv:"En hyresgäst diskuterar ett problem med hyresvärden.",lines:[["Inquilina","Desde que empezó la obra, hay mucho ruido y apenas puedo trabajar en casa."],["Propietario","Entiendo que sea molesto. ¿Ha hablado con la empresa para que ___ el horario?"],["Inquilina","Sí, pero me dijeron que no podían ___ el calendario."],["Propietario","Voy a intervenir para que se ___ una solución."],["Inquilina","Se lo agradecería, porque la situación ya está afectando a mi descanso."]],answers:["modifique","cambiar","encuentre"]},
    {sv:"Två vänner jämför olika sätt att lära sig språk.",lines:[["Marta","He empezado a escuchar pódcast en español mientras voy al trabajo."],["Diego","Es una buena idea, siempre que elijas contenidos que ___ a tu nivel."],["Marta","Al principio me cuesta seguirlos, pero cada semana ___ más palabras."],["Diego","Podrías apuntar las expresiones que no ___ y repasarlas después."],["Marta","Eso haré. También quiero practicar hablando para ganar confianza."]],answers:["correspondan","reconozco","entiendas"]},
    {sv:"En förening planerar en lokal aktivitet.",lines:[["Coordinadora","Queremos organizar una jornada para limpiar el parque del barrio."],["Voluntario","Podríamos pedir al ayuntamiento que nos ___ bolsas y guantes."],["Coordinadora","Buena idea. También necesitamos que los vecinos ___ informados."],["Voluntario","Puedo diseñar un cartel para que más gente se ___."],["Coordinadora","Perfecto, así conseguiremos que la actividad tenga más participación."]],answers:["proporcione","estén","anime"]},
    {sv:"En kund försöker reklamera en dator.",lines:[["Cliente","El ordenador se apaga solo, aunque lo compré hace apenas dos semanas."],["Técnica","¿Ha comprobado si el sistema ___ actualizado?"],["Cliente","Sí, y el problema sigue ___."],["Técnica","Entonces tendremos que realizar unas pruebas antes de ___ una reparación."],["Cliente","De acuerdo, pero necesito saber cuánto tiempo tardará."]],answers:["está","apareciendo","autorizar"]},
    {sv:"Två kollegor diskuterar distansarbete.",lines:[["Sofía","Desde que trabajo algunos días desde casa, organizo mejor mi tiempo."],["Raúl","A mí me preocupa que la comunicación ___ más complicada."],["Sofía","Podemos evitarlo si ___ reuniones breves con regularidad."],["Raúl","Eso ayudaría, aunque también hace falta que todos ___ los acuerdos."],["Sofía","Exacto. La flexibilidad funciona cuando existe una buena coordinación."]],answers:["se vuelva","mantenemos","respeten"]},
    {sv:"En person ber om råd inför en intervju.",lines:[["Nuria","Mañana tengo una entrevista y no sé cómo explicar que dejé mi último empleo."],["Amigo","Lo mejor es que ___ la situación con sinceridad y sin criticar a nadie."],["Nuria","¿Crees que debería mencionar que buscaba más oportunidades?"],["Amigo","Sí, siempre que ___ cómo ese cambio encaja con el puesto."],["Nuria","Gracias. Voy a preparar algunos ejemplos concretos."]],answers:["expliques","aclares"]},
    {sv:"En grupp diskuterar hur de ska minska matsvinnet.",lines:[["Elena","En nuestra cafetería se tira demasiada comida al final del día."],["Tomás","Podríamos ajustar las cantidades según lo que se ___ cada semana."],["Elena","También sería útil ofrecer descuentos antes de que los productos ___ de fecha."],["Tomás","Y convendría que el personal ___ cuánto se desperdicia."],["Elena","Con esos datos podremos comprobar si las medidas funcionan."]],answers:["consume","caduquen","registre"]},
    {sv:"Två grannar försöker lösa en konflikt om parkering.",lines:[["Andrés","Últimamente alguien ocupa mi plaza de aparcamiento."],["Beatriz","Quizá no sepa que está asignada. ¿Has dejado alguna nota para que lo ___?"],["Andrés","Sí, pero no ha servido de nada."],["Beatriz","Sería mejor hablar con la comunidad antes de que el problema ___."],["Andrés","Tienes razón. No quiero que una discusión pequeña termine empeorando la convivencia."]],answers:["sepa","aumente"]},
    {sv:"En student diskuterar en praktikplats.",lines:[["Tutora","¿Qué esperas aprender durante las prácticas?"],["Estudiante","Me gustaría participar en proyectos reales para que pueda ___ lo que he estudiado."],["Tutora","Es importante que también ___ preguntas cuando algo no esté claro."],["Estudiante","A veces me preocupa cometer errores."],["Tutora","Los errores forman parte del aprendizaje, siempre que ___ de ellos."]],answers:["aplicar","hagas","aprendas"]},
    {sv:"En familj planerar en längre resa.",lines:[["Padre","Si salimos temprano, evitaremos gran parte del tráfico."],["Hija","¿Y si el tren ___ retrasado?"],["Madre","He mirado otras conexiones por si ___ algún problema."],["Padre","Conviene que todos ___ los billetes en el móvil."],["Hija","Yo también guardaré una copia por si acaso."]],answers:["llega","surge","tengamos"]},
    {sv:"En person diskuterar en faktura med kundservice.",lines:[["Usuario","La cantidad de este mes es mucho más alta de lo habitual."],["Agente","Puede que se ___ de un consumo adicional."],["Usuario","No he cambiado mis hábitos. Quisiera que ___ el detalle."],["Agente","Por supuesto. Revisaremos los registros para ___ el origen del importe."],["Usuario","Gracias. Espero que podamos resolverlo hoy."]],answers:["trate","comprueben","identificar"]},
    {sv:"Två vänner pratar om en kurs de går.",lines:[["Pablo","El curso es interesante, pero el ritmo me parece bastante rápido."],["Irene","A mí también. Si el profesor ___ más ejemplos, sería más fácil."],["Pablo","Podríamos pedirle que ___ algunos ejercicios adicionales."],["Irene","Buena idea, así tendremos más oportunidades de practicar."],["Pablo","Se lo comentamos al final de la clase."]],answers:["incluyera","preparara"]},
    {sv:"En chef ger återkoppling efter ett möte.",lines:[["Directora","La reunión fue productiva, pero algunas decisiones quedaron poco claras."],["Marcos","Puedo enviar un resumen para que todos ___ las tareas asignadas."],["Directora","Hazlo hoy, antes de que alguien ___ una versión distinta."],["Marcos","También incluiré las fechas límite para que no ___ dudas."],["Directora","Perfecto. Una comunicación clara evita muchos problemas."]],answers:["conozcan","difunda","haya"]},
    {sv:"En person frågar om en utbildning utomlands.",lines:[["Candidata","Me interesa estudiar un semestre en España, pero no conozco bien el proceso."],["Asesora","Lo primero es que ___ los requisitos de admisión."],["Candidata","¿Y si mi universidad no tiene un convenio?"],["Asesora","En ese caso habría que ___ directamente con el centro."],["Candidata","Voy a reunir los documentos antes de tomar una decisión."]],answers:["consultes","ponerse en contacto"]},
    {sv:"Ett arbetslag diskuterar en ny digital tjänst.",lines:[["Diseñadora","Los usuarios dicen que el formulario es difícil de completar."],["Analista","Los datos muestran que muchos abandonan antes de ___ el último paso."],["Diseñadora","Entonces deberíamos simplificar las preguntas para que el proceso ___ más claro."],["Analista","También conviene que probemos los cambios con personas que no ___ el sistema."],["Diseñadora","Así detectaremos los problemas antes del lanzamiento."]],answers:["alcanzar","resulte","conozcan"]},
    {sv:"Två vänner diskuterar ett köp som ångrats.",lines:[["Laura","Compré una bicicleta por internet, pero no era tan cómoda como parecía."],["Miguel","¿Puedes devolverla aunque ya la ___?"],["Laura","Sí, siempre que conserve el embalaje y ___ el formulario."],["Miguel","Entonces hazlo cuanto antes para que no ___ el plazo."],["Laura","Eso haré. La próxima vez probaré el producto antes de comprarlo."]],answers:["haya usado","rellene","venza"]},
    {sv:"En person beskriver hur ett område har förändrats.",lines:[["Rosa","Cuando era pequeña, esta calle tenía muchas tiendas familiares."],["Julián","Ahora han abierto varios comercios grandes y algunos negocios ___."],["Rosa","Es una pena que no se ___ más a las tiendas pequeñas."],["Julián","Quizá una campaña local ___ a atraer clientes."],["Rosa","Sería bueno encontrar un equilibrio entre tradición y nuevos servicios."]],answers:["han cerrado","apoye","ayude"]},
    {sv:"En grupp planerar en presentation gemensam.",lines:[["Coordinador","Cada persona debe preparar una parte de la presentación."],["Marta","Yo puedo explicar los resultados, siempre que alguien ___ la metodología."],["Luis","Me encargo de eso y prepararé una diapositiva que ___ los pasos principales."],["Coordinador","Asegurémonos de que el contenido no ___ demasiado técnico."],["Marta","De acuerdo. Queremos que el público comprenda las conclusiones."]],answers:["presente","resuma","sea"]},
    {sv:"En kund försöker få tillbaka pengar för en inställd tjänst.",lines:[["Cliente","La excursión se canceló por mal tiempo y todavía no he recibido el reembolso."],["Agente","Lamento la demora. ¿Podría confirmar cuándo ___ la solicitud?"],["Cliente","La envié hace más de diez días y recibí un mensaje de confirmación."],["Agente","Voy a comprobarlo para que el departamento ___ el pago."],["Cliente","Gracias. Me gustaría que me informaran cuando se ___ la transferencia."]],answers:["presentó","procese","realice"]},

    // AVANCERAD – längre resonemang, precisa uttryck och komplex grammatik.
    {sv:"En styrelse diskuterar en omorganisation.",lines:[["Presidenta","La reorganización solo tendrá sentido si conseguimos que las distintas áreas ___ de manera coordinada."],["Director","Eso exigirá que se ___ responsabilidades y se establezcan criterios comunes."],["Presidenta","No quisiera que el cambio ___ como una pérdida de autonomía."],["Directora","Podemos explicar los motivos antes de que ___ las nuevas medidas."],["Presidenta","Y será imprescindible que los resultados ___ evaluados con transparencia."]],answers:["colaboren","redistribuyan","se interprete","entren en vigor","sean"]},
    {sv:"Experter diskuterar riskerna med artificiell intelligens.",lines:[["Investigadora","Aunque estas herramientas ___ procesos complejos, no deberían sustituir el juicio profesional."],["Especialista","De acuerdo. Es fundamental que los sistemas ___ auditables y que sus límites se comuniquen."],["Investigadora","Si los datos de entrenamiento ___ sesgados, los resultados podrían reproducir desigualdades."],["Especialista","Por eso conviene que las organizaciones ___ mecanismos de supervisión independientes."],["Investigadora","La innovación será sostenible siempre que vaya acompañada de responsabilidad."]],answers:["optimicen","sean","estuvieran","establezcan"]},
    {sv:"En förhandlare försöker nå en kompromiss.",lines:[["Negociador","No aceptaríamos la propuesta en su forma actual, por más que ___ algunas ventajas."],["Mediadora","¿Qué modificaciones permitirían que ambas partes ___ satisfechas?"],["Negociador","Sería necesario que el calendario ___ más margen para imprevistos."],["Mediadora","Puedo plantearlo, siempre que no se ___ el objetivo principal."],["Negociador","Entonces estaremos dispuestos a reconsiderar nuestra posición."]],answers:["presente","quedaran","ofreciera","desvirtúe"]},
    {sv:"En forskare presenterar en slutsats med förbehåll.",lines:[["Científica","Los resultados apuntan a una relación, pero no demuestran que una variable ___ directamente sobre la otra."],["Colega","¿Se controlaron todos los factores que podrían haber ___ en el resultado?"],["Científica","No por completo; de ahí que debamos ___ las conclusiones."],["Colega","Sería conveniente que el estudio ___ con una muestra más diversa."],["Científica","Solo entonces podremos valorar hasta qué punto los hallazgos son generalizables."]],answers:["influya","intervenido","matizar","se repitiera"]},
    {sv:"En advokat granskar en komplicerad formulering.",lines:[["Abogado","La redacción actual podría dar lugar a interpretaciones que no ___ previstas por las partes."],["Socia","Habría que precisar el alcance de la obligación para que no ___ dudas."],["Abogado","Además, conviene que la excepción ___ expresamente en el apartado correspondiente."],["Socia","De lo contrario, alguien podría alegar que el acuerdo ___ ambiguo."],["Abogado","Revisemos cada término antes de que el texto se ___ definitivo."]],answers:["fueran","surgieran","figure","resulta","considere"]},
    {sv:"En kommun diskuterar hur bostadsområden ska utvecklas.",lines:[["Urbanista","El crecimiento urbano no debería producirse a costa de que los vecinos ___ espacios públicos."],["Concejala","Coincido, aunque necesitamos que la inversión privada ___ también beneficios para la comunidad."],["Urbanista","Sería deseable que los nuevos proyectos ___ criterios de eficiencia energética."],["Concejala","Y habrá que vigilar que el aumento de precios no ___ a los residentes actuales."],["Urbanista","La planificación debe anticiparse a los efectos que hoy todavía no se perciben."]],answers:["pierdan","aporte","incorporen","expulse"]},
    {sv:"Två diplomater diskuterar en känslig formulering.",lines:[["Diplomática","La declaración debe expresar preocupación sin que parezca que ___ una acusación directa."],["Asesor","Podríamos utilizar una fórmula que ___ margen para el diálogo."],["Diplomática","Siempre que no ___ la gravedad de los hechos."],["Asesor","Entiendo. Revisaré el texto para que cada término ___ con precisión."],["Diplomática","Envíalo cuando hayas comprobado que todas las delegaciones lo ___."]],answers:["formulamos","deje","minimice","se utilice","aceptan"]},
    {sv:"En ledningsgrupp utvärderar ett misslyckat projekt.",lines:[["Director","No basta con identificar los errores; debemos comprender qué decisiones los ___."],["Consultora","También habría que analizar si las advertencias ___ a tiempo."],["Director","Me preocupa que la presión por cumplir los plazos ___ la calidad."],["Consultora","Podemos establecer controles que ___ detectar desviaciones antes."],["Director","Lo importante es que las conclusiones se traduzcan en cambios verificables."]],answers:["provocaron","se comunicaron","haya comprometido","permitan"]},
    {sv:"En journalist försvarar sin källhantering.",lines:[["Editora","No podemos publicar datos cuya procedencia no ___ documentada."],["Periodista","He guardado los registros y puedo explicar cómo se ___ cada cifra."],["Editora","Aun así, sería prudente que ___ una verificación externa."],["Periodista","De acuerdo, siempre que la revisión no ___ la publicación sin motivo."],["Editora","La rapidez nunca debe prevalecer sobre la precisión."]],answers:["esté","obtuvo","solicitemos","retrase"]},
    {sv:"Forskare diskuterar hur osäkerhet ska kommuniceras.",lines:[["Investigador","Si presentamos una estimación como si fuera exacta, el público podría ___ una certeza que no existe."],["Comunicadora","Por eso es importante que los márgenes de error ___ claramente."],["Investigador","También debemos explicar qué supuestos ___ detrás del modelo."],["Comunicadora","Y evitar que una simplificación ___ el sentido de los resultados."],["Investigador","La transparencia exige mostrar tanto lo que sabemos como lo que ignoramos."]],answers:["interpretar","se indiquen","subyacen","distorsione"]},
    {sv:"En organisation hanterar en intern visselblåsning.",lines:[["Responsable","Debemos garantizar que la identidad de la persona ___ protegida durante todo el proceso."],["Asesora","Y que la investigación se ___ con independencia y sin represalias."],["Responsable","No podemos permitir que la información ___ antes de verificar los hechos."],["Asesora","Conviene documentar cada actuación para que pueda ___ posteriormente."],["Responsable","La confianza dependerá de que el procedimiento sea justo y transparente."]],answers:["permanezca","lleve a cabo","se divulgue","examinarse"]},
    {sv:"Två ingenjörer analyserar ett fel i ett komplext system.",lines:[["Ingeniera","El fallo solo aparece cuando varias condiciones ___ simultáneamente."],["Técnico","Eso explicaría que las pruebas anteriores no lo ___ detectado."],["Ingeniera","Necesitamos reproducir el escenario antes de que se ___ una solución definitiva."],["Técnico","Podemos aislar los módulos para que el origen ___ con mayor claridad."],["Ingeniera","Documentemos también las hipótesis que finalmente ___ descartadas."]],answers:["coinciden","hayan","apruebe","se identifique","sean"]},
    {sv:"En filosof diskuterar ansvar och teknik.",lines:[["Profesora","La cuestión no es únicamente qué puede hacer una tecnología, sino qué usos ___ justificables."],["Estudiante","¿Diría que la responsabilidad ___ compartida entre quienes la diseñan y quienes la aplican?"],["Profesora","Sí, aunque las obligaciones ___ según el grado de control."],["Estudiante","Entonces habría que evitar que la complejidad ___ una excusa para no rendir cuentas."],["Profesora","Exactamente. La falta de claridad no elimina la responsabilidad."]],answers:["resultan","debe ser","varían","se convierta"]},
    {sv:"En kommitté granskar en reform innan den antas.",lines:[["Presidenta","Antes de aprobar la reforma, necesitamos asegurarnos de que sus efectos ___ evaluados."],["Asesor","El informe recomienda que se ___ un periodo de adaptación."],["Presidenta","¿Y qué ocurriría si algunas instituciones no ___ los recursos necesarios?"],["Asesor","Habría que prever apoyo adicional para que ninguna entidad ___ excluida."],["Presidenta","Incluyamos esas garantías en el texto que se ___ a votación."]],answers:["hayan sido","establezca","tuvieran","quede","someta"]},
    {sv:"Två experter diskuterar en långsiktig klimatstrategi.",lines:[["Experta","Aunque las medidas reduzcan las emisiones, no bastará si la demanda energética sigue ___."],["Colega","De ahí que sea necesario que las políticas ___ también los patrones de consumo."],["Experta","Y que las inversiones se dirijan a soluciones que ___ beneficios durante décadas."],["Colega","Siempre que se tenga en cuenta el impacto social para que nadie ___ atrás."],["Experta","La transición será justa solo si sus costes y oportunidades se distribuyen de forma equitativa."]],answers:["aumentando","transformen","generen","se quede"]},
    {sv:"En konsult förklarar varför en strategi måste ändras.",lines:[["Consultor","La estrategia partía de unos supuestos que ya no ___ vigentes."],["Directora","¿Qué factores han cambiado de manera más significativa?"],["Consultor","La demanda evolucionó más rápido de lo que ___ previsto y los costes se han incrementado."],["Directora","Entonces necesitamos un escenario que ___ tanto la incertidumbre como las oportunidades."],["Consultor","Prepararé varias alternativas para que la dirección ___ una decisión fundamentada."]],answers:["siguen","habíamos","contemple","pueda tomar"]},
    {sv:"En medlare hanterar en konflikt mellan två avdelningar.",lines:[["Mediadora","Ambas áreas coinciden en el objetivo, aunque discrepan sobre cómo ___ alcanzarlo."],["Jefa","Me gustaría que se ___ los compromisos que cada equipo puede asumir."],["Mediadora","Eso permitirá que el acuerdo no ___ en una declaración de intenciones."],["Jefa","También necesitamos un mecanismo que ___ el cumplimiento."],["Mediadora","Dejaremos por escrito qué ocurrirá en caso de que alguna parte no ___ lo acordado."]],answers:["deben","concreten","se quede","verifique","respete"]},
    {sv:"En historiker diskuterar hur en händelse ska beskrivas.",lines:[["Historiadora","No deberíamos presentar una interpretación como si ___ la única explicación posible."],["Colega","Es cierto. Las fuentes reflejan perspectivas que a veces ___ entre sí."],["Historiadora","Por eso conviene que el texto ___ claramente los hechos de las hipótesis."],["Colega","Y que explique qué documentos ___ cada conclusión."],["Historiadora","Así el lector podrá evaluar el argumento sin que se le ___ una lectura cerrada."]],answers:["fuera","se contradicen","distinga","respaldan","imponga"]},
    {sv:"En företagare diskuterar en expansion till en ny marknad.",lines:[["Fundadora","Entrar en ese mercado podría ser rentable, siempre que ___ bien las particularidades locales."],["Asesor","Antes de invertir, sería imprescindible que ___ la demanda real."],["Fundadora","No quiero que la empresa ___ recursos sin una estrategia clara."],["Asesor","Podemos iniciar un proyecto piloto que ___ información antes de ampliar la operación."],["Fundadora","Aprobémoslo cuando los riesgos se ___ evaluado de forma independiente."]],answers:["comprendamos","validáramos","comprometa","proporcione","hayan"]},
    {sv:"Två jurister diskuterar ett tvistemål.",lines:[["Abogada","La parte contraria sostiene que el acuerdo fue modificado verbalmente."],["Colega","Sin embargo, no parece que ___ pruebas suficientes que respalden esa versión."],["Abogada","Tendremos que demostrar que las condiciones originales ___ vigentes."],["Colega","Y anticipar cualquier argumento que ___ cuestionar la validez del documento."],["Abogada","Preparemos una respuesta que se apoye en hechos verificables y no en suposiciones."]],answers:["existan","seguían","pueda"]},
    {sv:"En expertgrupp granskar en offentlig upphandling.",lines:[["Especialista","Los criterios deben formularse de manera que ningún licitador ___ favorecido injustificadamente."],["Asesora","Además, conviene que las decisiones ___ acompañadas de una justificación detallada."],["Especialista","Si se detectara un conflicto de intereses, habría que ___ el procedimiento."],["Asesora","La transparencia es esencial para que el resultado ___ legítimo."],["Especialista","Y todos los documentos deberán conservarse por si la decisión ___ revisada."]],answers:["resulte","vayan","suspender","sea","fuera"]},
    {sv:"En organisation planerar att hantera en omfattande förändring.",lines:[["Directora","La transformación fracasará si las personas afectadas no ___ por qué es necesaria."],["Consultor","Por eso recomiendo que la comunicación ___ desde el principio."],["Directora","También debemos evitar que la incertidumbre ___ rumores."],["Consultor","Podemos crear espacios de diálogo para que las inquietudes ___ escuchadas."],["Directora","Revisaremos el proceso a medida que ___ información sobre sus efectos."]],answers:["comprenden","empiece","alimente","sean","obtengamos"]},
    {sv:"Två specialister diskuterar hur data ska användas etiskt.",lines:[["Analista","El hecho de que los datos estén disponibles no significa que ___ utilizarlos sin restricciones."],["Responsable","Necesitamos una política que ___ los fines permitidos y las responsabilidades."],["Analista","También debemos garantizar que las personas ___ retirar su consentimiento."],["Responsable","Y que cualquier uso secundario ___ evaluado antes de llevarse a cabo."],["Analista","Solo así podremos demostrar que el tratamiento respeta los principios acordados."]],answers:["podamos","defina","puedan","sea"]},
    {sv:"En ledare diskuterar hur ett beslut ska kommuniceras.",lines:[["Directora","El mensaje debe ser claro sin que por ello ___ simplificarse en exceso."],["Asesor","Podemos explicar las consecuencias con ejemplos que ___ la situación concreta."],["Directora","Me preocupa que una formulación ambigua ___ interpretaciones contradictorias."],["Asesor","Revisaré el texto para que cada compromiso ___ expresado de forma verificable."],["Directora","Envíalo cuando hayas comprobado que no ___ ninguna cuestión esencial."]],answers:["deba","ilustren","genere","quede","falta"]},
    {sv:"En forskningsledare diskuterar ett oväntat resultat.",lines:[["Investigadora","El resultado contradice lo que ___ esperado según el modelo inicial."],["Colega","Quizá haya variables que no ___ consideradas en el diseño."],["Investigadora","No conviene que ___ una explicación antes de repetir el análisis."],["Colega","Estoy de acuerdo. También deberíamos comprobar si los datos ___ correctamente."],["Investigadora","Documentemos las limitaciones para que otros equipos ___ reproducir el estudio."]],answers:["habíamos","fueron","propongamos","se procesaron","puedan"]},
    {sv:"En grupp diskuterar hur man ska prioritera begränsade resurser.",lines:[["Responsable","No podremos financiar todas las iniciativas, por lo que habrá que ___ prioridades."],["Economista","La decisión debería basarse en criterios que ___ transparentes y comparables."],["Responsable","Es importante que ningún grupo ___ excluido sin una justificación clara."],["Economista","Podemos publicar los criterios para que las organizaciones ___ sus propuestas."],["Responsable","Revisaremos la distribución si las circunstancias ___ de manera significativa."]],answers:["establecer","sean","quede","adapten","cambian"]},
    {sv:"Två experter diskuterar konsekvenserna av en ny lag.",lines:[["Jurista","La norma introduce obligaciones que podrían ___ especialmente a las empresas pequeñas."],["Asesora","Por eso se ha propuesto que la entrada en vigor ___ gradual."],["Jurista","Aun así, será necesario que las autoridades ___ orientaciones claras."],["Asesora","De lo contrario, existe el riesgo de que la aplicación ___ desigual."],["Jurista","Habrá que observar cómo se interpreta la disposición en los primeros casos."]],answers:["afectar","sea","publiquen","resulte"]},
    {sv:"En organisation försöker återupprätta förtroendet efter ett misstag.",lines:[["Portavoz","Reconocemos que la información que ofrecimos fue incompleta."],["Periodista","¿Qué garantías pueden ofrecer para que algo así no ___ a repetirse?"],["Portavoz","Vamos a modificar los controles y a publicar los resultados de las revisiones."],["Periodista","Será importante que las medidas ___ verificables y no se limiten a promesas."],["Portavoz","Aceptamos que la confianza solo se recuperará si ___ nuestras responsabilidades."]],answers:["vuelva","sean","asumimos"]},
    {sv:"En arkitekt diskuterar bevarande av en historisk byggnad.",lines:[["Arquitecta","La intervención debe respetar los elementos originales sin impedir que el edificio ___ a las necesidades actuales."],["Historiador","Conviene que cualquier modificación ___ documentada antes de ejecutarse."],["Arquitecta","Si sustituyéramos todos los materiales, se ___ parte de su valor histórico."],["Historiador","Busquemos soluciones que ___ la estructura y mejoren su accesibilidad."],["Arquitecta","El proyecto no avanzará hasta que los especialistas ___ el plan."]],answers:["se adapte","quede","perdería","conserven","aprueben"]}
  ];
  const HIGHER_LEVEL_RANGES = {
    medium: [93, 112],
    advanced: [113, 141]
  };
  EXTRA_HIGHER_CONVERSATIONS.forEach(dialogue => CONVERSATIONS.push(dialogue));

  const EXTRA_LEVEL_RANGES = {
    beginner: [45, 56],
    easy: [57, 68],
    medium: [69, 80],
    advanced: [81, 92]
  };
  EXTRA_CONVERSATIONS.forEach((dialogue, offset) => {
    const level = Object.keys(EXTRA_LEVEL_RANGES).find(key => {
      const [start, end] = EXTRA_LEVEL_RANGES[key];
      return 45 + offset >= start && 45 + offset <= end;
    });
    CONVERSATIONS.push(dialogue);
  });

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
    .complete-translation[data-kind="situation"]::before{content:"Situation · "}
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
    $("complete-translation").dataset.kind=state.level==="conversation"?"situation":"translation";
    $("complete-translation").hidden=!(state.level==="beginner"||state.level==="easy"||(state.level==="conversation"&&state.conversationLevel!=="advanced"));
    $("complete-conversation-levels").hidden=state.level!=="conversation";
    $("complete-conversation-levels").querySelectorAll("[data-conversation-level]").forEach(button=>button.setAttribute("aria-pressed",String(button.dataset.conversationLevel===state.conversationLevel)));
    $("complete-level-note").textContent=state.level==="conversation"
      ? CONVERSATION_LEVELS[state.conversationLevel].note
      : LEVELS[state.level].note;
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

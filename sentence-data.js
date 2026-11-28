(function(root){
const bank={
  "beginner": {
    "title": "Nybörjare",
    "outcome": "Efter den här nivån kan du bygga korta meningar med subjekt, verb och objekt.",
    "sentences": [
      {
        "id": "beginner-01",
        "es": "Yo como pan",
        "sv": "Jag äter bröd"
      },
      {
        "id": "beginner-02",
        "es": "Ella bebe agua",
        "sv": "Hon dricker vatten"
      },
      {
        "id": "beginner-03",
        "es": "El niño lee libros",
        "sv": "Pojken läser böcker"
      },
      {
        "id": "beginner-04",
        "es": "Nosotros vemos gatos",
        "sv": "Vi ser katter"
      },
      {
        "id": "beginner-05",
        "es": "Tú comes una manzana",
        "sv": "Du äter ett äpple"
      },
      {
        "id": "beginner-06",
        "es": "Mi madre canta",
        "sv": "Min mamma sjunger"
      },
      {
        "id": "beginner-07",
        "es": "El gato duerme",
        "sv": "Katten sover"
      },
      {
        "id": "beginner-08",
        "es": "Nosotros vivimos aquí",
        "sv": "Vi bor här"
      },
      {
        "id": "beginner-09",
        "es": "Ana abre la puerta",
        "sv": "Ana öppnar dörren"
      },
      {
        "id": "beginner-10",
        "es": "El profesor habla español",
        "sv": "Läraren talar spanska"
      },
      {
        "id": "beginner-11",
        "es": "Los niños juegan",
        "sv": "Barnen leker"
      },
      {
        "id": "beginner-12",
        "es": "Yo tengo un perro",
        "sv": "Jag har en hund"
      },
      {
        "id": "beginner-13",
        "es": "Marta escribe una carta",
        "sv": "Marta skriver ett brev"
      },
      {
        "id": "beginner-14",
        "es": "Ellos comen arroz",
        "sv": "De äter ris"
      },
      {
        "id": "beginner-15",
        "es": "La casa tiene una ventana",
        "sv": "Huset har ett fönster"
      },
      {
        "id": "beginner-16",
        "es": "Yo bebo agua",
        "sv": "Jag dricker vatten"
      },
      {
        "id": "beginner-17",
        "es": "Tú lees un libro",
        "sv": "Du läser en bok"
      },
      {
        "id": "beginner-18",
        "es": "Ella tiene un gato",
        "sv": "Hon har en katt"
      },
      {
        "id": "beginner-19",
        "es": "Nosotros comemos pan",
        "sv": "Vi äter bröd"
      },
      {
        "id": "beginner-20",
        "es": "El perro corre rápido",
        "sv": "Hunden springer snabbt"
      },
      {
        "id": "beginner-21",
        "es": "Mi hermana canta bien",
        "sv": "Min syster sjunger bra"
      },
      {
        "id": "beginner-22",
        "es": "Juan abre la puerta",
        "sv": "Juan öppnar dörren"
      },
      {
        "id": "beginner-23",
        "es": "Los amigos juegan juntos",
        "sv": "Vännerna leker tillsammans"
      },
      {
        "id": "beginner-24",
        "es": "La niña mira el mar",
        "sv": "Flickan tittar på havet"
      },
      {
        "id": "beginner-25",
        "es": "Tú compras una flor",
        "sv": "Du köper en blomma"
      },
      {
        "id": "beginner-26",
        "es": "La madre cocina arroz",
        "sv": "Mamman lagar ris"
      },
      {
        "id": "beginner-27",
        "es": "Los niños nadan aquí",
        "sv": "Barnen simmar här"
      },
      {
        "id": "beginner-28",
        "es": "El profesor trabaja hoy",
        "sv": "Läraren arbetar i dag"
      },
      {
        "id": "beginner-29",
        "es": "Mi padre vive lejos",
        "sv": "Min pappa bor långt bort"
      },
      {
        "id": "beginner-30",
        "es": "Nosotros tomamos leche",
        "sv": "Vi dricker mjölk"
      },
      {
        "id": "beginner-31",
        "es": "Ella escribe cartas",
        "sv": "Hon skriver brev"
      },
      {
        "id": "beginner-32",
        "es": "Yo camino despacio",
        "sv": "Jag går långsamt"
      },
      {
        "id": "beginner-33",
        "es": "Ustedes hablan español",
        "sv": "Ni talar spanska"
      },
      {
        "id": "beginner-34",
        "es": "El tren llega tarde",
        "sv": "Tåget kommer sent"
      },
      {
        "id": "beginner-35",
        "es": "El bebé duerme mucho",
        "sv": "Bebisen sover mycket"
      },
      {
        "id": "beginner-36",
        "es": "La casa es grande",
        "sv": "Huset är stort"
      },
      {
        "id": "beginner-37",
        "es": "Mi amigo está aquí",
        "sv": "Min vän är här"
      },
      {
        "id": "beginner-38",
        "es": "Yo quiero una manzana",
        "sv": "Jag vill ha ett äpple"
      },
      {
        "id": "beginner-39",
        "es": "Tú tienes un perro",
        "sv": "Du har en hund"
      },
      {
        "id": "beginner-40",
        "es": "Él abre la ventana",
        "sv": "Han öppnar fönstret"
      },
      {
        "id": "beginner-41",
        "es": "Nosotros somos amigos",
        "sv": "Vi är vänner"
      },
      {
        "id": "beginner-42",
        "es": "La mesa es blanca",
        "sv": "Bordet är vitt"
      },
      {
        "id": "beginner-43",
        "es": "Los gatos comen pescado",
        "sv": "Katterna äter fisk"
      },
      {
        "id": "beginner-44",
        "es": "Ana escucha música",
        "sv": "Ana lyssnar på musik"
      },
      {
        "id": "beginner-45",
        "es": "Mi hermano lee mucho",
        "sv": "Min bror läser mycket"
      },
      {
        "id": "beginner-46",
        "es": "Ella toca la guitarra",
        "sv": "Hon spelar gitarr"
      },
      {
        "id": "beginner-47",
        "es": "¿Dónde está mi libro?",
        "sv": "Var är min bok?"
      },
      {
        "id": "beginner-48",
        "es": "¿Qué hora es?",
        "sv": "Vad är klockan?"
      },
      {
        "id": "beginner-49",
        "es": "¿Quién tiene la llave?",
        "sv": "Vem har nyckeln?"
      },
      {
        "id": "beginner-50",
        "es": "¿Dónde vive Ana?",
        "sv": "Var bor Ana?"
      }
    ],
    "focus": "Korta huvudsatser i presens, vanliga verb och enkla frågor."
  },
  "easy": {
    "title": "Lätt",
    "outcome": "Efter den här nivån kan du placera enkla beskrivningar och tids- eller platsord i en mening.",
    "sentences": [
      {
        "id": "easy-01",
        "es": "La niña come una manzana roja",
        "sv": "Flickan äter ett rött äpple"
      },
      {
        "id": "easy-02",
        "es": "Mi hermano estudia español hoy",
        "sv": "Min bror studerar spanska i dag"
      },
      {
        "id": "easy-03",
        "es": "Nosotros caminamos por el parque",
        "sv": "Vi promenerar genom parken"
      },
      {
        "id": "easy-04",
        "es": "El perro pequeño duerme aquí",
        "sv": "Den lilla hunden sover här"
      },
      {
        "id": "easy-05",
        "es": "El chico prepara una cena deliciosa",
        "sv": "Pojken lagar en utsökt middag"
      },
      {
        "id": "easy-06",
        "es": "Mi amiga compra flores en el mercado",
        "sv": "Min vän köper blommor på marknaden"
      },
      {
        "id": "easy-07",
        "es": "Los estudiantes trabajan juntos en clase",
        "sv": "Eleverna arbetar tillsammans i klassrummet"
      },
      {
        "id": "easy-08",
        "es": "La familia visita a sus abuelos los domingos",
        "sv": "Familjen hälsar på sina morföräldrar på söndagar"
      },
      {
        "id": "easy-09",
        "es": "El autobús llega a la estación a las ocho",
        "sv": "Bussen kommer till stationen klockan åtta"
      },
      {
        "id": "easy-10",
        "es": "Nosotros desayunamos en la terraza",
        "sv": "Vi äter frukost på terrassen"
      },
      {
        "id": "easy-11",
        "es": "Mi padre cocina una sopa caliente",
        "sv": "Min pappa lagar en varm soppa"
      },
      {
        "id": "easy-12",
        "es": "La tienda pequeña abre por la tarde",
        "sv": "Den lilla butiken öppnar på eftermiddagen"
      },
      {
        "id": "easy-13",
        "es": "Los turistas buscan un hotel cerca del centro",
        "sv": "Turisterna letar efter ett hotell nära centrum"
      },
      {
        "id": "easy-14",
        "es": "Ella lleva una chaqueta azul en invierno",
        "sv": "Hon har på sig en blå jacka på vintern"
      },
      {
        "id": "easy-15",
        "es": "El partido empieza después de la cena",
        "sv": "Matchen börjar efter middagen"
      },
      {
        "id": "easy-16",
        "es": "Mi hermano estudia español por la tarde",
        "sv": "Min bror studerar spanska på eftermiddagen"
      },
      {
        "id": "easy-17",
        "es": "La niña pequeña juega con su perro",
        "sv": "Den lilla flickan leker med sin hund"
      },
      {
        "id": "easy-18",
        "es": "Nosotros compramos fruta en el mercado",
        "sv": "Vi köper frukt på marknaden"
      },
      {
        "id": "easy-19",
        "es": "El autobús azul llega a las ocho",
        "sv": "Den blå bussen kommer klockan åtta"
      },
      {
        "id": "easy-20",
        "es": "Mi familia cena junta los domingos",
        "sv": "Min familj äter middag tillsammans på söndagar"
      },
      {
        "id": "easy-21",
        "es": "La tienda abre temprano cada mañana",
        "sv": "Butiken öppnar tidigt varje morgon"
      },
      {
        "id": "easy-22",
        "es": "Los alumnos leen un cuento en clase",
        "sv": "Eleverna läser en saga i klassrummet"
      },
      {
        "id": "easy-23",
        "es": "Después del desayuno, preparo mi mochila",
        "sv": "Efter frukosten packar jag min ryggsäck"
      },
      {
        "id": "easy-24",
        "es": "Mi padre trabaja cerca de la estación",
        "sv": "Min pappa arbetar nära stationen"
      },
      {
        "id": "easy-25",
        "es": "La gata duerme encima de la silla",
        "sv": "Katten sover ovanpå stolen"
      },
      {
        "id": "easy-26",
        "es": "El café está caliente sobre la mesa",
        "sv": "Kaffet är varmt på bordet"
      },
      {
        "id": "easy-27",
        "es": "Mis amigos caminan juntos hasta el parque",
        "sv": "Mina vänner går tillsammans till parken"
      },
      {
        "id": "easy-28",
        "es": "Ella siempre lleva una chaqueta roja",
        "sv": "Hon har alltid på sig en röd jacka"
      },
      {
        "id": "easy-29",
        "es": "El tren sale de la ciudad a las nueve",
        "sv": "Tåget lämnar staden klockan nio"
      },
      {
        "id": "easy-30",
        "es": "Mi abuela prepara una sopa para todos",
        "sv": "Min mormor lagar en soppa åt alla"
      },
      {
        "id": "easy-31",
        "es": "El niño guarda sus libros en la mochila",
        "sv": "Pojken lägger sina böcker i ryggsäcken"
      },
      {
        "id": "easy-32",
        "es": "Cada sábado visitamos a nuestros abuelos",
        "sv": "Varje lördag hälsar vi på våra morföräldrar"
      },
      {
        "id": "easy-33",
        "es": "La profesora explica la tarea con calma",
        "sv": "Läraren förklarar uppgiften lugnt"
      },
      {
        "id": "easy-34",
        "es": "El mercado está detrás de la plaza",
        "sv": "Marknaden ligger bakom torget"
      },
      {
        "id": "easy-35",
        "es": "A veces merendamos fruta en el jardín",
        "sv": "Ibland äter vi frukt som mellanmål i trädgården"
      },
      {
        "id": "easy-36",
        "es": "La bicicleta nueva está junto a la puerta",
        "sv": "Den nya cykeln står bredvid dörren"
      },
      {
        "id": "easy-37",
        "es": "Mi hermana habla con su amiga después de clase",
        "sv": "Min syster pratar med sin vän efter lektionen"
      },
      {
        "id": "easy-38",
        "es": "La familia pasea por la playa al atardecer",
        "sv": "Familjen promenerar på stranden i solnedgången"
      },
      {
        "id": "easy-39",
        "es": "El perro pequeño espera debajo de la mesa",
        "sv": "Den lilla hunden väntar under bordet"
      },
      {
        "id": "easy-40",
        "es": "Todos los días practico español durante diez minutos",
        "sv": "Varje dag övar jag spanska i tio minuter"
      },
      {
        "id": "easy-41",
        "es": "A las siete, mi madre prepara el desayuno",
        "sv": "Klockan sju lagar min mamma frukost"
      },
      {
        "id": "easy-42",
        "es": "El autobús llega tarde cuando llueve",
        "sv": "Bussen kommer sent när det regnar"
      },
      {
        "id": "easy-43",
        "es": "El libro interesante está en la estantería",
        "sv": "Den intressanta boken står i bokhyllan"
      },
      {
        "id": "easy-44",
        "es": "Esta tarde vamos al cine con nuestros amigos",
        "sv": "I eftermiddag går vi på bio med våra vänner"
      },
      {
        "id": "easy-45",
        "es": "La niña escribe una carta corta para su abuela",
        "sv": "Flickan skriver ett kort brev till sin mormor"
      },
      {
        "id": "easy-46",
        "es": "Los vecinos saludan al profesor frente a la escuela",
        "sv": "Grannarna hälsar på läraren framför skolan"
      },
      {
        "id": "easy-47",
        "es": "Mi hermano lleva agua fría para el viaje",
        "sv": "Min bror tar med kallt vatten på resan"
      },
      {
        "id": "easy-48",
        "es": "El domingo pasado visitamos el museo local",
        "sv": "I söndags besökte vi det lokala museet"
      },
      {
        "id": "easy-49",
        "es": "¿Dónde compra tu familia el pan fresco?",
        "sv": "Var köper din familj färskt bröd?"
      },
      {
        "id": "easy-50",
        "es": "¿A qué hora empieza la película?",
        "sv": "Vilken tid börjar filmen?"
      }
    ],
    "focus": "Beskrivningar, adjektiv samt tids- och platsuttryck i vardagliga meningar."
  },
  "medium": {
    "title": "Medel",
    "outcome": "Efter den här nivån kan du bygga frågor och nekande meningar med vanliga verbböjningar.",
    "sentences": [
      {
        "id": "medium-01",
        "es": "¿Dónde vive tu hermana?",
        "sv": "Var bor din syster?"
      },
      {
        "id": "medium-02",
        "es": "No quiero café ahora",
        "sv": "Jag vill inte ha kaffe nu"
      },
      {
        "id": "medium-03",
        "es": "¿Qué hacen ustedes mañana?",
        "sv": "Vad gör ni i morgon?"
      },
      {
        "id": "medium-04",
        "es": "Mis amigos nunca llegan tarde",
        "sv": "Mina vänner kommer aldrig sent"
      },
      {
        "id": "medium-05",
        "es": "¿Por qué estudias español?",
        "sv": "Varför studerar du spanska?"
      },
      {
        "id": "medium-06",
        "es": "No tenemos tiempo esta mañana",
        "sv": "Vi har inte tid i morse"
      },
      {
        "id": "medium-07",
        "es": "¿A qué hora sale el tren?",
        "sv": "Vilken tid går tåget?"
      },
      {
        "id": "medium-08",
        "es": "Los vecinos nunca hacen ruido por la noche",
        "sv": "Grannarna väsnas aldrig på natten"
      },
      {
        "id": "medium-09",
        "es": "Mi hermana no puede venir porque trabaja",
        "sv": "Min syster kan inte komma eftersom hon arbetar"
      },
      {
        "id": "medium-10",
        "es": "¿Quién quiere jugar conmigo?",
        "sv": "Vem vill spela med mig?"
      },
      {
        "id": "medium-11",
        "es": "No encuentro mis llaves en la mochila",
        "sv": "Jag hittar inte mina nycklar i ryggsäcken"
      },
      {
        "id": "medium-12",
        "es": "Cuando hace frío, bebemos té caliente",
        "sv": "När det är kallt dricker vi varmt te"
      },
      {
        "id": "medium-13",
        "es": "¿Cuántos libros has leído este mes?",
        "sv": "Hur många böcker har du läst den här månaden?"
      },
      {
        "id": "medium-14",
        "es": "No me gusta esperar en la fila",
        "sv": "Jag tycker inte om att stå i kö"
      },
      {
        "id": "medium-15",
        "es": "¿Dónde dejaron ustedes las bicicletas?",
        "sv": "Var lämnade ni cyklarna?"
      },
      {
        "id": "medium-16",
        "es": "No puedo salir ahora porque tengo que estudiar",
        "sv": "Jag kan inte gå ut nu eftersom jag måste plugga"
      },
      {
        "id": "medium-17",
        "es": "¿Cuándo vuelve tu hermana del trabajo?",
        "sv": "När kommer din syster tillbaka från jobbet?"
      },
      {
        "id": "medium-18",
        "es": "Ayer compramos los billetes, pero olvidamos el mapa",
        "sv": "I går köpte vi biljetterna men glömde kartan"
      },
      {
        "id": "medium-19",
        "es": "Mi abuelo ya ha preparado la comida para todos",
        "sv": "Min morfar har redan lagat maten åt alla"
      },
      {
        "id": "medium-20",
        "es": "¿Por qué no me llamaste después de la clase?",
        "sv": "Varför ringde du mig inte efter lektionen?"
      },
      {
        "id": "medium-21",
        "es": "Si no tienes tiempo, podemos hablar mañana",
        "sv": "Om du inte har tid kan vi prata i morgon"
      },
      {
        "id": "medium-22",
        "es": "Nunca dejo las llaves sobre la mesa porque las pierdo",
        "sv": "Jag lägger aldrig nycklarna på bordet eftersom jag tappar bort dem"
      },
      {
        "id": "medium-23",
        "es": "¿Has visto el mensaje que enviaron esta mañana?",
        "sv": "Har du sett meddelandet som de skickade i morse?"
      },
      {
        "id": "medium-24",
        "es": "Ella se despierta temprano, aunque trabaja hasta tarde",
        "sv": "Hon vaknar tidigt trots att hon arbetar till sent"
      },
      {
        "id": "medium-25",
        "es": "No encontramos la dirección que nos dio el profesor",
        "sv": "Vi hittar inte adressen som läraren gav oss"
      },
      {
        "id": "medium-26",
        "es": "¿Qué prefieren ustedes: caminar o tomar el autobús?",
        "sv": "Vad föredrar ni: att gå eller ta bussen?"
      },
      {
        "id": "medium-27",
        "es": "Cuando llego a casa, primero descanso y después estudio",
        "sv": "När jag kommer hem vilar jag först och pluggar sedan"
      },
      {
        "id": "medium-28",
        "es": "Mis amigos no quieren ir al cine porque ya vieron la película",
        "sv": "Mina vänner vill inte gå på bio eftersom de redan har sett filmen"
      },
      {
        "id": "medium-29",
        "es": "¿A quién le prestaste el libro de español?",
        "sv": "Vem lånade du ut den spanska boken till?"
      },
      {
        "id": "medium-30",
        "es": "El sábado pasado cocinamos juntos y luego limpiamos la cocina",
        "sv": "I lördags lagade vi mat tillsammans och städade sedan köket"
      },
      {
        "id": "medium-31",
        "es": "Todavía no he terminado el ejercicio que empezamos ayer",
        "sv": "Jag har fortfarande inte gjort klart övningen som vi började med i går"
      },
      {
        "id": "medium-32",
        "es": "Si llueve esta tarde, nos quedaremos en casa",
        "sv": "Om det regnar i eftermiddag stannar vi hemma"
      },
      {
        "id": "medium-33",
        "es": "¿Dónde pusiste las fotografías que tomamos en la playa?",
        "sv": "Var lade du fotografierna som vi tog på stranden?"
      },
      {
        "id": "medium-34",
        "es": "¿Cuántas veces has practicado esta semana?",
        "sv": "Hur många gånger har du övat den här veckan?"
      },
      {
        "id": "medium-35",
        "es": "Ellos prefieren quedarse en casa cuando hace mucho frío",
        "sv": "De föredrar att stanna hemma när det är mycket kallt"
      },
      {
        "id": "medium-36",
        "es": "Aunque estoy cansada, voy a terminar el trabajo",
        "sv": "Trots att jag är trött ska jag göra klart arbetet"
      },
      {
        "id": "medium-37",
        "es": "El tren que tomamos ayer llegó con veinte minutos de retraso",
        "sv": "Tåget som vi tog i går kom tjugo minuter för sent"
      },
      {
        "id": "medium-38",
        "es": "La profesora nos explicó cómo usar el diccionario digital",
        "sv": "Läraren förklarade för oss hur man använder den digitala ordboken"
      },
      {
        "id": "medium-39",
        "es": "No me gusta esperar cuando el autobús tarda demasiado",
        "sv": "Jag tycker inte om att vänta när bussen dröjer för länge"
      },
      {
        "id": "medium-40",
        "es": "¿Te acuerdas de dónde dejamos la mochila azul?",
        "sv": "Kommer du ihåg var vi lämnade den blå ryggsäcken?"
      },
      {
        "id": "medium-41",
        "es": "Mi hermana siempre me ayuda cuando tengo muchas tareas",
        "sv": "Min syster hjälper mig alltid när jag har många uppgifter"
      },
      {
        "id": "medium-42",
        "es": "Anoche vimos una película, pero no entendimos el final",
        "sv": "I går kväll såg vi en film men förstod inte slutet"
      },
      {
        "id": "medium-43",
        "es": "Si terminas temprano, puedes acompañarme al supermercado",
        "sv": "Om du blir klar tidigt kan du följa med mig till mataffären"
      },
      {
        "id": "medium-44",
        "es": "¿Por qué llegaron tarde si salieron de casa a tiempo?",
        "sv": "Varför kom ni sent om ni gick hemifrån i tid?"
      },
      {
        "id": "medium-46",
        "es": "No voy a comprar ese libro porque ya lo tengo",
        "sv": "Jag tänker inte köpa den boken eftersom jag redan har den"
      },
      {
        "id": "medium-47",
        "es": "¿Qué hiciste con la llave que estaba en la cocina?",
        "sv": "Vad gjorde du med nyckeln som låg i köket?"
      },
      {
        "id": "medium-48",
        "es": "Aunque llueve, el equipo sigue entrenando en el parque",
        "sv": "Trots att det regnar fortsätter laget att träna i parken"
      },
      {
        "id": "medium-49",
        "es": "Mi prima me contó que mañana empieza un trabajo nuevo",
        "sv": "Min kusin berättade för mig att hon börjar ett nytt jobb i morgon"
      },
      {
        "id": "medium-50",
        "es": "Este mes hemos leído tres cuentos y hemos escrito un resumen",
        "sv": "Den här månaden har vi läst tre berättelser och skrivit en sammanfattning"
      },
      {
        "id": "medium-51",
        "es": "¿Puedes decirme si la farmacia está cerca de aquí?",
        "sv": "Kan du säga mig om apoteket ligger nära här?"
      }
    ],
    "focus": "Frågor, negation, vanliga tempus och sambandsord i flera satstyper."
  },
  "advanced": {
    "title": "Avancerad",
    "outcome": "Efter den här nivån kan du placera pronomen och bindeord i längre meningar med bisatser.",
    "sentences": [
      {
        "id": "advanced-01",
        "es": "Se lo doy cuando llega",
        "sv": "Jag ger det till honom när han kommer"
      },
      {
        "id": "advanced-02",
        "es": "Quiero que me cuentes la verdad",
        "sv": "Jag vill att du berättar sanningen för mig"
      },
      {
        "id": "advanced-03",
        "es": "Aunque llueve, nosotros vamos al mercado",
        "sv": "Även om det regnar går vi till marknaden"
      },
      {
        "id": "advanced-04",
        "es": "La película que vimos ayer fue muy divertida",
        "sv": "Filmen som vi såg i går var mycket rolig"
      },
      {
        "id": "advanced-05",
        "es": "Aunque estoy cansado, termino el ejercicio antes de cenar",
        "sv": "Även om jag är trött gör jag klart övningen före middagen"
      },
      {
        "id": "advanced-06",
        "es": "Mi abuela me cuenta historias que aprendió de su madre",
        "sv": "Min mormor berättar historier för mig som hon lärde sig av sin mamma"
      },
      {
        "id": "advanced-07",
        "es": "Si tenemos tiempo, visitaremos el museo que está junto al río",
        "sv": "Om vi har tid besöker vi museet som ligger vid floden"
      },
      {
        "id": "advanced-08",
        "es": "No sabía que tu hermana ya había llegado a casa",
        "sv": "Jag visste inte att din syster redan hade kommit hem"
      },
      {
        "id": "advanced-09",
        "es": "El libro que me recomendaste explica cómo se prepara este plato",
        "sv": "Boken som du rekommenderade förklarar hur man lagar den här rätten"
      },
      {
        "id": "advanced-10",
        "es": "Mientras los niños juegan en el jardín, nosotros ponemos la mesa",
        "sv": "Medan barnen leker i trädgården dukar vi bordet"
      },
      {
        "id": "advanced-11",
        "es": "Quiero saber si puedes ayudarme con la tarea que tenemos para mañana",
        "sv": "Jag vill veta om du kan hjälpa mig med läxan som ska vara klar till i morgon"
      },
      {
        "id": "advanced-12",
        "es": "La profesora nos pidió que escribiéramos una historia sobre un viaje",
        "sv": "Läraren bad oss skriva en berättelse om en resa"
      },
      {
        "id": "advanced-13",
        "es": "Después de que termine la película, iremos a buscar algo de comer",
        "sv": "När filmen är slut går vi och letar efter något att äta"
      },
      {
        "id": "advanced-14",
        "es": "Aunque no conozco bien la ciudad, puedo encontrar la estación",
        "sv": "Även om jag inte känner staden så bra kan jag hitta stationen"
      },
      {
        "id": "advanced-15",
        "es": "Mi amigo dijo que llamaría cuando llegara a la oficina",
        "sv": "Min vän sa att han skulle ringa när han kom till kontoret"
      },
      {
        "id": "advanced-16",
        "es": "Aunque no teníamos mucho tiempo, conseguimos visitar todos los lugares que nos recomendaron",
        "sv": "Trots att vi inte hade mycket tid lyckades vi besöka alla platser som de rekommenderade"
      },
      {
        "id": "advanced-17",
        "es": "Si hubieras reservado antes, habríamos encontrado una habitación más cerca del centro",
        "sv": "Om du hade bokat tidigare skulle vi ha hittat ett rum närmare centrum"
      },
      {
        "id": "advanced-18",
        "es": "La profesora me pidió que le explicara por qué había cambiado de opinión",
        "sv": "Läraren bad mig förklara för henne varför jag hade ändrat mig"
      },
      {
        "id": "advanced-19",
        "es": "Cuando termine de leer el informe, te lo enviaré para que puedas revisarlo",
        "sv": "När jag har läst klart rapporten skickar jag den till dig så att du kan granska den"
      },
      {
        "id": "advanced-20",
        "es": "No creo que ellos sepan dónde dejaron las llaves que encontraron en el parque",
        "sv": "Jag tror inte att de vet var de lämnade nycklarna som de hittade i parken"
      },
      {
        "id": "advanced-21",
        "es": "Mi hermana, a quien conociste el verano pasado, acaba de mudarse a otra ciudad",
        "sv": "Min syster, som du träffade förra sommaren, har precis flyttat till en annan stad"
      },
      {
        "id": "advanced-22",
        "es": "El libro que me prestaste fue tan interesante que lo terminé en dos días",
        "sv": "Boken som du lånade mig var så intressant att jag läste ut den på två dagar"
      },
      {
        "id": "advanced-23",
        "es": "Aunque parecía difícil al principio, aprendimos a resolverlo trabajando juntos",
        "sv": "Även om det verkade svårt i början lärde vi oss att lösa det genom att arbeta tillsammans"
      },
      {
        "id": "advanced-24",
        "es": "Si alguien pregunta por mí, dile que volveré en cuanto termine la reunión",
        "sv": "Om någon frågar efter mig kan du säga att jag kommer tillbaka så snart mötet är slut"
      },
      {
        "id": "advanced-25",
        "es": "Me habría gustado que vinieras con nosotros, pero entiendo que tuvieras otros planes",
        "sv": "Jag hade gärna velat att du följde med oss, men jag förstår att du hade andra planer"
      },
      {
        "id": "advanced-26",
        "es": "La ciudad donde nació mi abuelo ha cambiado mucho desde que él se fue",
        "sv": "Staden där min morfar föddes har förändrats mycket sedan han flyttade därifrån"
      },
      {
        "id": "advanced-27",
        "es": "No sé si habrán recibido el mensaje que les enviamos antes de salir",
        "sv": "Jag vet inte om de har fått meddelandet som vi skickade till dem innan vi gick"
      },
      {
        "id": "advanced-28",
        "es": "Mientras esperábamos el autobús, hablamos de lo que queríamos hacer durante las vacaciones",
        "sv": "Medan vi väntade på bussen pratade vi om vad vi ville göra under lovet"
      },
      {
        "id": "advanced-29",
        "es": "La directora explicó que el proyecto continuaría siempre que todos colaboraran",
        "sv": "Chefen förklarade att projektet skulle fortsätta förutsatt att alla samarbetade"
      },
      {
        "id": "advanced-30",
        "es": "Te devolveré el diccionario mañana, a menos que todavía lo necesites",
        "sv": "Jag lämnar tillbaka ordboken till dig i morgon, såvida du inte fortfarande behöver den"
      },
      {
        "id": "advanced-31",
        "es": "Aunque le habían advertido del problema, decidió continuar con el viaje",
        "sv": "Trots att de hade varnat honom för problemet bestämde han sig för att fortsätta resan"
      },
      {
        "id": "advanced-32",
        "es": "El profesor sugirió que buscáramos ejemplos adicionales antes de escribir la conclusión",
        "sv": "Läraren föreslog att vi skulle söka fler exempel innan vi skrev slutsatsen"
      },
      {
        "id": "advanced-33",
        "es": "Cuando lleguemos a la estación, compraremos algo para comer antes de subir al tren",
        "sv": "När vi kommer fram till stationen köper vi något att äta innan vi går på tåget"
      },
      {
        "id": "advanced-34",
        "es": "La película de la que todos hablaban resultó ser más emocionante de lo que esperaba",
        "sv": "Filmen som alla pratade om visade sig vara mer spännande än jag hade väntat mig"
      },
      {
        "id": "advanced-35",
        "es": "Si no hubiéramos perdido el mapa, habríamos llegado al museo sin pedir ayuda",
        "sv": "Om vi inte hade tappat bort kartan skulle vi ha kommit till museet utan att be om hjälp"
      },
      {
        "id": "advanced-36",
        "es": "Me sorprende que todavía recuerdes la canción que escuchamos durante aquel viaje",
        "sv": "Jag blir förvånad över att du fortfarande minns sången som vi lyssnade på under den resan"
      },
      {
        "id": "advanced-37",
        "es": "Les expliqué cómo había organizado las notas para que pudieran encontrar la información fácilmente",
        "sv": "Jag förklarade för dem hur jag hade ordnat anteckningarna så att de enkelt kunde hitta informationen"
      },
      {
        "id": "advanced-38",
        "es": "El restaurante al que fuimos ayer estaba cerrado cuando llegamos, así que cenamos en casa",
        "sv": "Restaurangen som vi gick till i går var stängd när vi kom, så vi åt middag hemma"
      },
      {
        "id": "advanced-39",
        "es": "Aunque sus opiniones fueran distintas, encontraron una solución que satisfizo a todos",
        "sv": "Även om deras åsikter skilde sig åt hittade de en lösning som alla blev nöjda med"
      },
      {
        "id": "advanced-40",
        "es": "No habría aceptado el trabajo si hubiera sabido cuánto tiempo tendría que viajar",
        "sv": "Jag skulle inte ha tackat ja till arbetet om jag hade vetat hur mycket jag skulle behöva resa"
      },
      {
        "id": "advanced-41",
        "es": "La persona que nos atendió dijo que podía ayudarnos siempre que lleváramos los documentos",
        "sv": "Personen som hjälpte oss sa att hon kunde hjälpa oss om vi tog med dokumenten"
      },
      {
        "id": "advanced-42",
        "es": "Cuando era pequeño, mi padre solía contarme historias que había escuchado de su abuela",
        "sv": "När min pappa var liten brukade han berätta historier för mig som han hade hört av sin mormor"
      },
      {
        "id": "advanced-43",
        "es": "Te habría llamado antes si hubiera sabido que necesitabas ayuda con el ejercicio",
        "sv": "Jag skulle ha ringt dig tidigare om jag hade vetat att du behövde hjälp med övningen"
      },
      {
        "id": "advanced-44",
        "es": "La profesora preguntó quién había escrito la respuesta y por qué la consideraba correcta",
        "sv": "Läraren frågade vem som hade skrivit svaret och varför personen ansåg att det var rätt"
      },
      {
        "id": "advanced-45",
        "es": "Nos quedaremos en el patio hasta que deje de llover, aunque haga un poco de frío",
        "sv": "Vi stannar på gården tills det slutar regna, även om det blir lite kallt"
      },
      {
        "id": "advanced-46",
        "es": "El mensaje que me enviaste era tan largo que tuve que leerlo dos veces",
        "sv": "Meddelandet som du skickade till mig var så långt att jag var tvungen att läsa det två gånger"
      },
      {
        "id": "advanced-47",
        "es": "Si consigues hablar con Marta, pregúntale cuándo piensa volver a casa",
        "sv": "Om du lyckas prata med Marta kan du fråga henne när hon tänker komma hem"
      },
      {
        "id": "advanced-48",
        "es": "No encontramos ninguna tienda que estuviera abierta cuando llegamos al pueblo",
        "sv": "Vi hittade ingen butik som var öppen när vi kom till byn"
      },
      {
        "id": "advanced-49",
        "es": "Aunque no estaba seguro de que funcionara, probó la aplicación antes de salir",
        "sv": "Även om han inte var säker på att den skulle fungera testade han appen innan han gick"
      },
      {
        "id": "advanced-50",
        "es": "Los vecinos, que habían preparado la comida con antelación, nos invitaron a cenar",
        "sv": "Grannarna, som hade lagat maten i förväg, bjöd hem oss på middag"
      },
      {
        "id": "advanced-51",
        "es": "Me dijeron que no podrían acompañarnos porque tenían que terminar un trabajo urgente",
        "sv": "De sa till mig att de inte kunde följa med oss eftersom de behövde avsluta ett brådskande arbete"
      },
      {
        "id": "advanced-52",
        "es": "Es importante que cada estudiante revise los datos antes de compartirlos con los demás",
        "sv": "Det är viktigt att varje elev kontrollerar uppgifterna innan hen delar dem med andra"
      },
      {
        "id": "advanced-53",
        "es": "La casa en la que vivíamos antes tenía un jardín que daba a una plaza pequeña",
        "sv": "Huset där vi bodde tidigare hade en trädgård som vette mot ett litet torg"
      },
      {
        "id": "advanced-54",
        "es": "Cuando supo que el tren se había retrasado, avisó a las personas que lo esperaban",
        "sv": "När hon fick veta att tåget var försenat meddelade hon personerna som väntade på det"
      },
      {
        "id": "advanced-55",
        "es": "No importa cuánto practiques; cada vez te resultará más fácil expresar tus ideas",
        "sv": "Det spelar ingen roll hur mycket du övar; det kommer att bli lättare att uttrycka dina tankar"
      },
      {
        "id": "advanced-56",
        "es": "La guía nos explicó qué lugares podíamos visitar si teníamos tiempo después del almuerzo",
        "sv": "Guiden förklarade vilka platser vi kunde besöka om vi hade tid efter lunchen"
      },
      {
        "id": "advanced-57",
        "es": "Ojalá que podamos reunirnos de nuevo cuando todos hayan terminado sus exámenes",
        "sv": "Jag hoppas att vi kan träffas igen när alla har gjort klart sina prov"
      },
      {
        "id": "advanced-58",
        "es": "El director dijo que era necesario cambiar el horario para que los alumnos llegaran a tiempo",
        "sv": "Rektorn sa att schemat behövde ändras så att eleverna skulle komma i tid"
      },
      {
        "id": "advanced-59",
        "es": "Si me hubieras dicho que ya conocías el camino, no habría buscado otra ruta",
        "sv": "Om du hade sagt att du redan kände till vägen skulle jag inte ha letat efter en annan väg"
      },
      {
        "id": "advanced-60",
        "es": "La noticia que acabamos de escuchar confirma lo que algunos vecinos habían sospechado",
        "sv": "Nyheten som vi just har hört bekräftar det som några grannar hade misstänkt"
      }
      },
      {
        "id": "advanced-61",
        "es": "Los niños ya habían comido cuando llegó su padre",
        "sv": "Barnen hade redan ätit när deras pappa kom"
      }
    ],
    "focus": "Pronomen, bisatser, relativsatser och mer avancerade verbformer."
  }
};
if(typeof module!=="undefined"&&module.exports)module.exports=bank;
root.HolaSentenceBank=bank;
})(typeof window!=="undefined"?window:globalThis);

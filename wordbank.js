/*
 * Shared Swedish–Spanish word data for every game on this site.
 * The selected headword/translation pairs are adapted from Lexin (see SOURCES.md).
 * The API stays intentionally small and framework-free so any game can reuse it.
 */
(function (global) {
  'use strict';

  const entries = [
    { id: 'hej', swedish: 'Hej', spanish: '¡Hola!', partOfSpeech: 'interjektion', topic: 'hälsningar', level: 'A1' },
    { id: 'vatten', swedish: 'Vatten', spanish: 'agua', partOfSpeech: 'substantiv', topic: 'mat och dryck', level: 'A1' },
    { id: 'hund', swedish: 'Hund', spanish: 'perro', partOfSpeech: 'substantiv', topic: 'djur', level: 'A1' },
    { id: 'katt', swedish: 'Katt', spanish: 'gato', partOfSpeech: 'substantiv', topic: 'djur', level: 'A1' },
    { id: 'hus', swedish: 'Hus', spanish: 'casa', partOfSpeech: 'substantiv', topic: 'hem', level: 'A1' },
    { id: 'bok', swedish: 'Bok', spanish: 'libro', partOfSpeech: 'substantiv', topic: 'skola', level: 'A1' },
    { id: 'äpple', swedish: 'Äpple', spanish: 'manzana', partOfSpeech: 'substantiv', topic: 'mat och dryck', level: 'A1' },
    { id: 'mjölk', swedish: 'Mjölk', spanish: 'leche', partOfSpeech: 'substantiv', topic: 'mat och dryck', level: 'A1' },
    { id: 'vän', swedish: 'Vän', spanish: 'amigo', partOfSpeech: 'substantiv', topic: 'människor', level: 'A1' },
    { id: 'bröd', swedish: 'Bröd', spanish: 'pan', partOfSpeech: 'substantiv', topic: 'mat och dryck', level: 'A1' },
    { id: 'sol', swedish: 'Sol', spanish: 'sol', partOfSpeech: 'substantiv', topic: 'natur', level: 'A1' },
    { id: 'ja', swedish: 'Ja', spanish: 'sí', partOfSpeech: 'interjektion', topic: 'vardagsord', level: 'A1' },
    { id: 'nej', swedish: 'Nej', spanish: 'no', partOfSpeech: 'interjektion', topic: 'vardagsord', level: 'A1' },
    { id: 'kvinna', swedish: 'Kvinna', spanish: 'mujer', partOfSpeech: 'substantiv', topic: 'människor', level: 'A1' },
    { id: 'man', swedish: 'Man', spanish: 'hombre', partOfSpeech: 'substantiv', topic: 'människor', level: 'A1' },
    { id: 'barn', swedish: 'Barn', spanish: 'niño', partOfSpeech: 'substantiv', topic: 'människor', level: 'A1' },
    { id: 'familj', swedish: 'Familj', spanish: 'familia', partOfSpeech: 'substantiv', topic: 'människor', level: 'A1' },
    { id: 'mamma', swedish: 'Mamma', spanish: 'mamá', partOfSpeech: 'substantiv', topic: 'människor', level: 'A1' },
    { id: 'pappa', swedish: 'Pappa', spanish: 'papá', partOfSpeech: 'substantiv', topic: 'människor', level: 'A1' },
    { id: 'mat', swedish: 'Mat', spanish: 'comida', partOfSpeech: 'substantiv', topic: 'mat och dryck', level: 'A1' },
    { id: 'frukost', swedish: 'Frukost', spanish: 'desayuno', partOfSpeech: 'substantiv', topic: 'mat och dryck', level: 'A1' },
    { id: 'ost', swedish: 'Ost', spanish: 'queso', partOfSpeech: 'substantiv', topic: 'mat och dryck', level: 'A1' },
    { id: 'ris', swedish: 'Ris', spanish: 'arroz', partOfSpeech: 'substantiv', topic: 'mat och dryck', level: 'A1' },
    { id: 'kyckling', swedish: 'Kyckling', spanish: 'pollo', partOfSpeech: 'substantiv', topic: 'mat och dryck', level: 'A1' },
    { id: 'fisk', swedish: 'Fisk', spanish: 'pescado', partOfSpeech: 'substantiv', topic: 'mat och dryck', level: 'A1' },
    { id: 'kaffe', swedish: 'Kaffe', spanish: 'café', partOfSpeech: 'substantiv', topic: 'mat och dryck', level: 'A1' },
    { id: 'te', swedish: 'Te', spanish: 'té', partOfSpeech: 'substantiv', topic: 'mat och dryck', level: 'A1' },
    { id: 'banan', swedish: 'Banan', spanish: 'plátano', partOfSpeech: 'substantiv', topic: 'mat och dryck', level: 'A1' },
    { id: 'apelsin', swedish: 'Apelsin', spanish: 'naranja', partOfSpeech: 'substantiv', topic: 'mat och dryck', level: 'A1' },
    { id: 'socker', swedish: 'Socker', spanish: 'azúcar', partOfSpeech: 'substantiv', topic: 'mat och dryck', level: 'A1' },
    { id: 'stad', swedish: 'Stad', spanish: 'ciudad', partOfSpeech: 'substantiv', topic: 'platser', level: 'A1' },
    { id: 'skola', swedish: 'Skola', spanish: 'escuela', partOfSpeech: 'substantiv', topic: 'platser', level: 'A1' },
    { id: 'butik', swedish: 'Butik', spanish: 'tienda', partOfSpeech: 'substantiv', topic: 'platser', level: 'A1' },
    { id: 'bil', swedish: 'Bil', spanish: 'automóvil', partOfSpeech: 'substantiv', topic: 'transport', level: 'A1' },
    { id: 'tåg', swedish: 'Tåg', spanish: 'tren', partOfSpeech: 'substantiv', topic: 'transport', level: 'A1' },
    { id: 'tid', swedish: 'Tid', spanish: 'tiempo', partOfSpeech: 'substantiv', topic: 'vardagsord', level: 'A1' },
    { id: 'dag', swedish: 'Dag', spanish: 'día', partOfSpeech: 'substantiv', topic: 'tid', level: 'A1' },
    { id: 'natt', swedish: 'Natt', spanish: 'noche', partOfSpeech: 'substantiv', topic: 'tid', level: 'A1' },
    { id: 'vecka', swedish: 'Vecka', spanish: 'semana', partOfSpeech: 'substantiv', topic: 'tid', level: 'A1' },
    { id: 'stor', swedish: 'Stor', spanish: 'grande', partOfSpeech: 'adjektiv', topic: 'beskrivningar', level: 'A1' },
    { id: 'liten', swedish: 'Liten', spanish: 'pequeño', partOfSpeech: 'adjektiv', topic: 'beskrivningar', level: 'A1' },
    { id: 'bra', swedish: 'Bra', spanish: 'bueno', partOfSpeech: 'adjektiv', topic: 'beskrivningar', level: 'A1' },
    { id: 'dålig', swedish: 'Dålig', spanish: 'malo', partOfSpeech: 'adjektiv', topic: 'beskrivningar', level: 'A1' },
    { id: 'vacker', swedish: 'Vacker', spanish: 'bello', partOfSpeech: 'adjektiv', topic: 'beskrivningar', level: 'A1' },
    { id: 'glad', swedish: 'Glad', spanish: 'contento', partOfSpeech: 'adjektiv', topic: 'känslor', level: 'A1' },
    { id: 'trött', swedish: 'Trött', spanish: 'cansado', partOfSpeech: 'adjektiv', topic: 'känslor', level: 'A1' },
    { id: 'varm', swedish: 'Varm', spanish: 'caliente', partOfSpeech: 'adjektiv', topic: 'beskrivningar', level: 'A1' },
    { id: 'kall', swedish: 'Kall', spanish: 'frío', partOfSpeech: 'adjektiv', topic: 'beskrivningar', level: 'A1' },
    { id: 'snabb', swedish: 'Snabb', spanish: 'rápido', partOfSpeech: 'adjektiv', topic: 'beskrivningar', level: 'A1' },
    { id: 'jag', swedish: 'Jag', spanish: 'yo', partOfSpeech: 'pronomen', topic: 'människor', level: 'A1' },
    { id: 'du', swedish: 'Du', spanish: 'tú', partOfSpeech: 'pronomen', topic: 'människor', level: 'A1' },
    { id: 'vi', swedish: 'Vi', spanish: 'nosotros', partOfSpeech: 'pronomen', topic: 'människor', level: 'A1' },
    { id: 'röd', swedish: 'Röd', spanish: 'rojo', partOfSpeech: 'adjektiv', topic: 'färger', level: 'A1' },
    { id: 'blå', swedish: 'Blå', spanish: 'azul', partOfSpeech: 'adjektiv', topic: 'färger', level: 'A1' },
    { id: 'grön', swedish: 'Grön', spanish: 'verde', partOfSpeech: 'adjektiv', topic: 'färger', level: 'A1' },
    { id: 'svart', swedish: 'Svart', spanish: 'negro', partOfSpeech: 'adjektiv', topic: 'färger', level: 'A1' },
    { id: 'vit', swedish: 'Vit', spanish: 'blanco', partOfSpeech: 'adjektiv', topic: 'färger', level: 'A1' },
    { id: 'regn', swedish: 'Regn', spanish: 'lluvia', partOfSpeech: 'substantiv', topic: 'natur', level: 'A1' },
    { id: 'öga', swedish: 'Öga', spanish: 'ojo', partOfSpeech: 'substantiv', topic: 'kroppen', level: 'A1' },
    { id: 'hand', swedish: 'Hand', spanish: 'mano', partOfSpeech: 'substantiv', topic: 'kroppen', level: 'A1' },
    { id: 'huvud', swedish: 'Huvud', spanish: 'cabeza', partOfSpeech: 'substantiv', topic: 'kroppen', level: 'A1' },
    { id: 'hjärta', swedish: 'Hjärta', spanish: 'corazón', partOfSpeech: 'substantiv', topic: 'kroppen', level: 'A1' },
    { id: "bord", swedish: "Bord", spanish: "mesa", partOfSpeech: "substantiv", topic: "hem", level: 'A1' },
    { id: "stol", swedish: "Stol", spanish: "silla", partOfSpeech: "substantiv", topic: "hem", level: 'A1' },
    { id: "dörr", swedish: "Dörr", spanish: "puerta", partOfSpeech: "substantiv", topic: "hem", level: 'A1' },
    { id: "säng", swedish: "Säng", spanish: "cama", partOfSpeech: "substantiv", topic: "hem", level: 'A1' },
    { id: "rum", swedish: "Rum", spanish: "habitación", partOfSpeech: "substantiv", topic: "hem", level: 'A1' },
    { id: "kök", swedish: "Kök", spanish: "cocina", partOfSpeech: "substantiv", topic: "hem", level: 'A1' },
    { id: "fönster", swedish: "Fönster", spanish: "ventana", partOfSpeech: "substantiv", topic: "hem", level: 'A1' },
    { id: "spegel", swedish: "Spegel", spanish: "espejo", partOfSpeech: "substantiv", topic: "hem", level: 'A1' },
    { id: "skog", swedish: "Skog", spanish: "bosque", partOfSpeech: "substantiv", topic: "natur", level: 'A1' },
    { id: "hav", swedish: "Hav", spanish: "mar", partOfSpeech: "substantiv", topic: "natur", level: 'A1' },
    { id: "strand", swedish: "Strand", spanish: "playa", partOfSpeech: "substantiv", topic: "natur", level: 'A1' },
    { id: "berg", swedish: "Berg", spanish: "montaña", partOfSpeech: "substantiv", topic: "natur", level: 'A1' },
    { id: "snö", swedish: "Snö", spanish: "nieve", partOfSpeech: "substantiv", topic: "natur", level: 'A1' },
    { id: "fågel", swedish: "Fågel", spanish: "pájaro", partOfSpeech: "substantiv", topic: "djur", level: 'A1' },
    { id: "häst", swedish: "Häst", spanish: "caballo", partOfSpeech: "substantiv", topic: "djur", level: 'A1' },
    { id: "trappa", swedish: "Trappa", spanish: "escalera", partOfSpeech: "substantiv", topic: "hem", level: 'A1' },
    { id: "golv", swedish: "Golv", spanish: "suelo", partOfSpeech: "substantiv", topic: "hem", level: 'A1' },
    { id: "tak", swedish: "Tak", spanish: "techo", partOfSpeech: "substantiv", topic: "hem", level: 'A1' },
    { id: "matta", swedish: "Matta", spanish: "alfombra", partOfSpeech: "substantiv", topic: "hem", level: 'A1' },
    { id: "gris", swedish: "Gris", spanish: "cerdo", partOfSpeech: "substantiv", topic: "djur", level: 'A1' },
    { id: "kanin", swedish: "Kanin", spanish: "conejo", partOfSpeech: "substantiv", topic: "djur", level: 'A1' },
    { id: "bi", swedish: "Bi", spanish: "abeja", partOfSpeech: "substantiv", topic: "djur", level: 'A1' },
    { id: "fjäril", swedish: "Fjäril", spanish: "mariposa", partOfSpeech: "substantiv", topic: "djur", level: 'A1' },
    { id: "blomma", swedish: "Blomma", spanish: "flor", partOfSpeech: "substantiv", topic: "natur", level: 'A1' },
    { id: "penna", swedish: "Penna", spanish: "pluma", partOfSpeech: "substantiv", topic: "skola", level: 'A1' },
    { id: "elev", swedish: "Elev", spanish: "alumno", partOfSpeech: "substantiv", topic: "skola", level: 'A1' },
    { id: "läxa", swedish: "Läxa", spanish: "tarea", partOfSpeech: "substantiv", topic: "skola", level: 'A1' },
    { id: "fråga", swedish: "Fråga", spanish: "pregunta", partOfSpeech: "substantiv", topic: "vardagsord", level: 'A1' },
    { id: "svar", swedish: "Svar", spanish: "respuesta", partOfSpeech: "substantiv", topic: "vardagsord", level: 'A1' },
    { id: "ljus", swedish: "Ljus", spanish: "luz", partOfSpeech: "substantiv", topic: "hem", level: 'A1' },
    { id: "lärare", swedish: "Lärare", spanish: "maestro", partOfSpeech: "substantiv", topic: "skola", level: 'A1' },
    { id: "ko", swedish: "Ko", spanish: "vaca", partOfSpeech: "substantiv", topic: "djur", level: 'A1' },
    { id: "pengar", swedish: "Pengar", spanish: "dinero", partOfSpeech: "substantiv", topic: "vardagsord", level: 'A1' },
    { id: "kläder", swedish: "Kläder", spanish: "ropa", partOfSpeech: "substantiv", topic: "kläder", level: 'A1' },
    { id: "jacka", swedish: "Jacka", spanish: "chaqueta", partOfSpeech: "substantiv", topic: "kläder", level: 'A1' },
    { id: "klänning", swedish: "Klänning", spanish: "vestido", partOfSpeech: "substantiv", topic: "kläder", level: 'A1' },
    { id: "arbete", swedish: "Arbete", spanish: "trabajo", partOfSpeech: "substantiv", topic: "vardagsord", level: 'A1' },
    { id: "bibliotek", swedish: "Bibliotek", spanish: "biblioteca", partOfSpeech: "substantiv", topic: "platser", level: 'A1' },
    { id: "granne", swedish: "Granne", spanish: "vecino", partOfSpeech: "substantiv", topic: "människor", level: 'A1' },
    { id: "frukt", swedish: "Frukt", spanish: "fruta", partOfSpeech: "substantiv", topic: "mat och dryck", level: 'A1' },
    { id: "cykel", swedish: "Cykel", spanish: "bicicleta", partOfSpeech: "substantiv", topic: "transport", level: 'A1' },
    { id: "kudde", swedish: "Kudde", spanish: "almohada", partOfSpeech: "substantiv", topic: "hem", level: 'A1' },
    { id: "tand", swedish: "Tand", spanish: "diente", partOfSpeech: "substantiv", topic: "kroppen", level: 'A1' },
    { id: "mun", swedish: "Mun", spanish: "boca", partOfSpeech: "substantiv", topic: "kroppen", level: 'A1' },
    { id: "näsa", swedish: "Näsa", spanish: "nariz", partOfSpeech: "substantiv", topic: "kroppen", level: 'A1' },
    { id: "ansikte", swedish: "Ansikte", spanish: "cara", partOfSpeech: "substantiv", topic: "kroppen", level: 'A1' },
    { id: "nyckel", swedish: "Nyckel", spanish: "llave", partOfSpeech: "substantiv", topic: "hem", level: 'A1' },
    { id: "park", swedish: "Park", spanish: "parque", partOfSpeech: "substantiv", topic: "platser", level: 'A1' },
    { id: "gitarr", swedish: "Gitarr", spanish: "guitarra", partOfSpeech: "substantiv", topic: "fritid", level: 'A1' },
    { id: "krig", swedish: "Krig", spanish: "guerra", partOfSpeech: "substantiv", topic: "vardagsord", level: 'A1' },
    { id: "sko", swedish: "Sko", spanish: "zapato", partOfSpeech: "substantiv", topic: "kläder", level: 'A1' },
    { id: "giraff", swedish: "Giraff", spanish: "jirafa", partOfSpeech: "substantiv", topic: "djur", level: 'A1' },
    { id: "soppa", swedish: "Soppa", spanish: "sopa", partOfSpeech: "substantiv", topic: "mat och dryck", level: 'A1' },
    { id: "möjlighet", swedish: "Möjlighet", spanish: "posibilidad", partOfSpeech: "substantiv", topic: "vardagsord", level: 'A1' },
    { id: "erfarenhet", swedish: "Erfarenhet", spanish: "experiencia", partOfSpeech: "substantiv", topic: "vardagsord", level: 'A1' },
    { id: "ansvar", swedish: "Ansvar", spanish: "responsabilidad", partOfSpeech: "substantiv", topic: "vardagsord", level: 'A1' },
    { id: "utveckling", swedish: "Utveckling", spanish: "desarrollo", partOfSpeech: "substantiv", topic: "vardagsord", level: 'A1' },
    { id: "betydelse", swedish: "Betydelse", spanish: "significado", partOfSpeech: "substantiv", topic: "vardagsord", level: 'A1' },
    { id: "anledning", swedish: "Anledning", spanish: "motivo", partOfSpeech: "substantiv", topic: "vardagsord", level: 'A1' },
    { id: "beslut", swedish: "Beslut", spanish: "decisión", partOfSpeech: "substantiv", topic: "vardagsord", level: 'A1' },
    { id: "framtid", swedish: "Framtid", spanish: "futuro", partOfSpeech: "substantiv", topic: "tid", level: 'A1' },
    { id: "miljö", swedish: "Miljö", spanish: "entorno", partOfSpeech: "substantiv", topic: "natur", level: 'A1' },
    { id: "hälsa", swedish: "Hälsa", spanish: "salud", partOfSpeech: "substantiv", topic: "kroppen", level: 'A1' },
    { id: "utbildning", swedish: "Utbildning", spanish: "educación", partOfSpeech: "substantiv", topic: "skola", level: 'A1' },
    { id: "bibliotekarie", swedish: "Bibliotekarie", spanish: "bibliotecario", partOfSpeech: "substantiv", topic: "skola", level: 'A1' },
    { id: "trafik", swedish: "Trafik", spanish: "tráfico", partOfSpeech: "substantiv", topic: "transport", level: 'A1' },
    { id: "försiktig", swedish: "Försiktig", spanish: "cuidadoso", partOfSpeech: "adjektiv", topic: "beskrivningar", level: 'A1' },
    { id: "smutsig", swedish: "Smutsig", spanish: "sucio", partOfSpeech: "adjektiv", topic: "beskrivningar", level: 'A1' },
    { id: "aldrig", swedish: "Aldrig", spanish: "nunca", partOfSpeech: "adverb", topic: "vardagsord", level: 'A1' },
    { id: "också", swedish: "Också", spanish: "también", partOfSpeech: "adverb", topic: "vardagsord", level: 'A1' },
    { id: "träd", swedish: "Träd", spanish: "árbol", partOfSpeech: "substantiv", topic: "natur", level: 'A1' },
    { id: "sång", swedish: "Sång", spanish: "canción", partOfSpeech: "substantiv", topic: "fritid", level: 'A1' },
    { id: "därför", swedish: "Därför", spanish: "por consiguiente", partOfSpeech: "adverb", topic: "vardagsord", level: 'A1' },
    { id: "varför", swedish: "Varför", spanish: "¿por qué?", partOfSpeech: "adverb", topic: "vardagsord", level: 'A1' },
    { id: "nästan", swedish: "Nästan", spanish: "casi", partOfSpeech: "adverb", topic: "vardagsord", level: 'A1' },
    { id: "kanske", swedish: "Kanske", spanish: "quizá", partOfSpeech: "adverb", topic: "vardagsord", level: 'A1' },
    { id: "alltid", swedish: "Alltid", spanish: "siempre", partOfSpeech: "adverb", topic: "vardagsord", level: 'A1' },
    { id: "avlopp", swedish: "Avlopp", spanish: "desagüe", partOfSpeech: "substantiv", topic: "hem", level: 'A1' },
    { id: "skam", swedish: "Skam", spanish: "vergüenza", partOfSpeech: "substantiv", topic: "känslor", level: 'A1' },
    { id: "ålder", swedish: "Ålder", spanish: "edad", partOfSpeech: "substantiv", topic: "tid", level: 'A1' },
    { id: "fabrik", swedish: "Fabrik", spanish: "fábrica", partOfSpeech: "substantiv", topic: "platser", level: 'A1' },
    { id: "byggnad", swedish: "Byggnad", spanish: "edificio", partOfSpeech: "substantiv", topic: "platser", level: 'A1' },
    { id: "ren", swedish: "Ren", spanish: "limpio", partOfSpeech: "adjektiv", topic: "beskrivningar", level: 'A1' },
    { id: "mörk", swedish: "Mörk", spanish: "oscuro", partOfSpeech: "adjektiv", topic: "beskrivningar", level: 'A1' },
    { id: "farlig", swedish: "Farlig", spanish: "peligroso", partOfSpeech: "adjektiv", topic: "beskrivningar", level: 'A1' },
  ];

  // IDs refer to Word/@ID in the Lexin XML snapshot (Version 2010-07-07).
  // Keep them with returned records so future games can trace each selected entry.
  const sourceEntryIds = {
    hej: '6181', vatten: '18603', hund: '6428', katt: '7664', hus: '6447', bok: '1974',
    äpple: '19570', mjölk: '10096', vän: '19128', bröd: '2298', sol: '15193', ja: '7272',
    nej: '10607', kvinna: '8691', man: '9644', barn: '1177', familj: '3845', mamma: '9641',
    pappa: '11603', mat: '9765', frukost: '4539', ost: '11442', ris: '13099', kyckling: '8715',
    fisk: '4096', kaffe: '7467', te: '16755', banan: '1124', apelsin: '562', socker: '15181',
    stad: '15545', skola: '14346', butik: '2383', bil: '1713', tåg: '17680', tid: '16878',
    dag: '2664', natt: '10527', vecka: '18626', stor: '15757', liten: '9138', bra: '2111',
    dålig: '3306', vacker: '18406', glad: '5580', trött: '17497', varm: '18565', kall: '7495',
    snabb: '15014', jag: '7278', du: '3214', vi: '18719', röd: '13464', blå: '1910',
    grön: '5867', svart: '16222', vit: '18912', regn: '12814', öga: '19621', hand: '6086',
    huvud: '6473', hjärta: '6353',
    bord: '2022', stol: '15740', dörr: '3363', säng: '16514', rum: '13235', kök: '8811', fönster: '4766', spegel: '15341', skog: '14332', hav: '6162', strand: '15794', berg: '1450', snö: '15132', fågel: '4678', häst: '6682', trappa: '17301', golv: '5682', tak: '16632', matta: '9793', gris: '5769', kanin: '7548', bi: '1682', fjäril: '4126', blomma: '1881', penna: '11735', elev: '3517', läxa: '9524', fråga: '4557', svar: '16214', ljus: '9179', lärare: '9484', ko: '7998', pengar: '11731', kläder: '7878', jacka: '7275', klänning: '7895', arbete: '602', bibliotek: '1690', granne: '5716', frukt: '4540', cykel: '2649', kudde: '8564', tand: '16668', mun: '10286', näsa: '10849', ansikte: '475', nyckel: '10751', park: '11643', gitarr: '5563', krig: '8432', sko: '14327', giraff: '5552', soppa: '15249', möjlighet: '10456', erfarenhet: '3659', ansvar: '503', utveckling: '18378', betydelse: '1641', anledning: '422', beslut: '1529', framtid: '4434', miljö: '9980', hälsa: '6608', utbildning: '18175', bibliotekarie: '1691', trafik: '17251', försiktig: '5119', smutsig: '14950', aldrig: '172', också: '10992', träd: '17458', sång: '16446', därför: '3326', varför: '18551', nästan: '10857', kanske: '7554', alltid: '248', avlopp: '909', skam: '14183', ålder: '19361', fabrik: '3798', byggnad: '2393', ren: '12867', mörk: '10467', farlig: '3887'
  };

  const quizLevelWords = {
    beginner: new Set(["hej","vatten","hund","katt","hus","bok","äpple","mjölk","vän","bröd","sol","ja","nej","barn","man","bord","stol","dörr","säng","rum","kök","fönster","spegel","skog","hav","strand","berg","snö","fågel","häst","trappa","golv","tak","matta","gris","kanin","bi","fjäril","blomma","penna","elev","läxa","fråga","svar","ljus"]),
    easy: new Set(["kvinna","familj","mamma","pappa","mat","frukost","ost","ris","kyckling","fisk","kaffe","te","banan","apelsin","socker","stad","skola","lärare","ko","pengar","kläder","jacka","klänning","arbete","bibliotek","granne","frukt","cykel","kudde","tand","mun","näsa","ansikte","nyckel","park","gitarr","krig","sko","giraff","soppa"]),
    medium: new Set(["butik","bil","tåg","tid","dag","natt","vecka","stor","liten","bra","dålig","vacker","glad","trött","varm","kall","möjlighet","erfarenhet","ansvar","utveckling","betydelse","anledning","beslut","framtid","miljö","hälsa","utbildning","bibliotekarie","trafik","försiktig","smutsig","aldrig","också","träd","sång"]),
    advanced: new Set(["snabb","jag","du","vi","röd","blå","grön","svart","vit","regn","öga","hand","huvud","hjärta","därför","varför","nästan","kanske","alltid","avlopp","skam","ålder","fabrik","byggnad","ren","mörk","farlig"])
  };
  const spellingLevelFor = entry => {
    const word = entry.spanish.trim().toLocaleLowerCase('es');
    if (!/^[a-záéíóúüñ]+$/u.test(word)) return null;
    if (word.includes('ü') || word.length >= 10 || /rr|guit|guer/u.test(word)) return 'advanced';
    if (/[áéíóú]/u.test(word) || word.length >= 8) return 'medium';
    if (word.length >= 5) return 'easy';
    return 'beginner';
  };
  entries.forEach(entry => {
    entry.quizLevel = Object.keys(quizLevelWords).find(level => quizLevelWords[level].has(entry.id));
    entry.spellingLevel = spellingLevelFor(entry);
  });

  const copy = (entry) => ({ ...entry, sourceEntryId: sourceEntryIds[entry.id] });
  const matches = (value, expected) => expected == null || (Array.isArray(expected) ? expected.includes(value) : value === expected);
  const getWords = (filters = {}) => entries
    .filter((entry) => matches(entry.topic, filters.topic) && matches(entry.level, filters.level) && matches(entry.partOfSpeech, filters.partOfSpeech) && matches(entry.quizLevel, filters.quizLevel) && matches(entry.spellingLevel, filters.spellingLevel))
    .map(copy);
  const getWord = (id) => {
    const entry = entries.find((candidate) => candidate.id === id);
    return entry ? copy(entry) : null;
  };
  const getRandomWord = (filters = {}) => {
    const candidates = getWords(filters).filter((entry) => entry.id !== filters.excludeId);
    return candidates.length ? candidates[Math.floor(Math.random() * candidates.length)] : null;
  };
  const getDistractors = (correctId, count = 3, filters = {}) => {
    const candidates = getWords(filters).filter((entry) => entry.id !== correctId);
    for (let i = candidates.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [candidates[i], candidates[j]] = [candidates[j], candidates[i]];
    }
    return candidates.slice(0, Math.max(0, count));
  };

  global.HolaWordBank = Object.freeze({
    version: '1.0.0',
    source: 'Lexin: Svensk-spanskt lexikon (Institutet för språk och folkminnen / Språkrådet), CC BY 4.0',
    getWords,
    getWord,
    getRandomWord,
    getDistractors
  });
})(typeof window !== 'undefined' ? window : globalThis);
if (typeof module !== 'undefined' && module.exports) module.exports = globalThis.HolaWordBank;

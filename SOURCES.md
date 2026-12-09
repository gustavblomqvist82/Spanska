# Källor och licenser

## Orddata för spelen

**Källa:** Institutet för språk och folkminnen (Isof), Språkrådet, med medverkan av Álvaro Eljach. (2020). *Lexin: Svensk-spanskt lexikon* (version 1). Datafilen `swe_spa.xml` anger lexikonversion `2010-07-07`. Lexikonet har särskilt fokus på amerikansk spanska och innehåller svenska uppslagsord med spanska översättningar.

- [Lexin-dataset och nedladdning hos Isof](https://sprakresurser.isof.se/lexin/spanska/)
- [Datasetpost med citering och licens](https://researchdata.se/sv/catalogue/dataset/ext0289-1)
- [Licenstext: Creative Commons Erkännande 4.0 Internationell (CC BY 4.0)](https://creativecommons.org/licenses/by/4.0/deed.sv)
- Källa till ordposter i lexikonfilen: [swe_spa.xml](https://sprakresurser.isof.se/lexin/spanska/swe_spa.xml)

### Attribution och bearbetning

Ordlistan i `wordbank.js` är ett urval och en bearbetning av Lexin-materialet. Uppslagsord och översättningsalternativ har hämtats från Lexin; en lämplig översättning har valts för varje spelkort. Vi har lagt till projektets egna ID:n, ämnesområden samt separata, redaktionella nivåetiketter för Quiz och Stavning, och normaliserat svensk versalisering för visning. Varje post som lämnas ut av ordliste-API:t har `sourceEntryId`, Lexins `Word/@ID`, för spårning tillbaka till källfilen. Bearbetningen innebär inte att Isof eller Språkrådet står bakom hemsidan.

Lexin-ordlistan återanvänds enligt **CC BY 4.0**. Ange upphovsperson/källa, länka till licensen och markera ändringar. Sidfoten anger källan, licensen och att urval/spelmetadata har lagts till. Denna sida beskriver ändringarna närmare. Licensen gäller källmaterialet; webbplatsens övriga kod och egen text får inte automatiskt samma licens.

### Språklig användning och regional variation

Lexin är ett tvåspråkigt lexikon och ett ord kan ha flera översättningar beroende på betydelse och sammanhang. Spelordlistan väljer en variant för varje kort. Till exempel är `pescado` valt för *fisk* i matsammanhang och `plátano` är det Spanien-märkta alternativet i Lexins post för *banan*. Lexins spanska har särskilt fokus på amerikansk spanska, men enskilda val kan vara märkta för andra regioner. Webbplatsen bör därför inte beskriva ordlistan som enhetligt spansk från ett enda land. Lägg till regional märkning när en skillnad är relevant för spelet.

Spanska substantiv, pronomen och adjektiv kan böjas efter genus, numerus och sammanhang; spelens kort visar en grundform och ska inte läsas som att den formen alltid passar i en mening.

## Lektionsfraser och redaktionella exempel

Exemplen (`¡Hola!`, `¿Qué tal?`, `gracias` och `muchas gracias`) är redaktionella exempel, inte poster från spelordlistan. De förekom i den första lektionen; den nuvarande startsidan visar `¡Hola!` som dagens fras och nämner `¿Qué tal?` i gloskortets tillgängliga beskrivning. Använd följande referenser för betydelse och kommunikativ användning:

- [Instituto Cervantes: Plan Curricular, funktioner på nivå A1–A2](https://cvc.cervantes.es/ENSENANZA/biblioteca_ele/plan_curricular/niveles/05_funciones_inventario_a1-a2.htm) innehåller exempel på hälsningsfrasen `Hola, ¿qué tal?` och svar med `gracias`. Vid kontroll 2026-11-15 omdirigerade sidan till en tillfällig underhållssida; uppgifterna stämmer med sidans indexerade innehåll.
- [Real Academia Española: DLE, hola](https://dle.rae.es/hola) beskriver användningen av `hola` som hälsning.
- [Real Academia Española: DLE, gracias](https://dle.rae.es/gracia) beskriver `gracias` som ett uttryck för tacksamhet.

Beskrivningarna på hemsidan är egna, förenklade svenska förklaringar. Kontrollera dem på nytt om fraserna eller deras kontext ändras.

## Skolans styrdokument och svårighetsgrader

- [Skolverket: kursplan i moderna språk, GRGRMSP01](https://www.skolverket.se/undervisning/grundskolan/kursplaner-for-grundskolan/subjects/GRGRMSP01) är referens för framtida skolanknuten progression. Kursplanen beskriver centralt innehåll och kriterier vid angivna årskursgränser; webbplatsens spel och nivåer är inte Skolverkets bedömning eller betyg.
- [Europarådet: Common European Framework of Reference for Languages (CEFR)](https://www.coe.int/en/web/common-european-framework-reference-languages) beskriver den europeiska referensramen för språk.

I den nuvarande ordlistan är `level: 'A1'` en **egen, grov spelmetadataetikett**. Ordposterna har inte individuellt validerats mot CEFR:s A1-deskriptorer, och etiketten visar inte att en spelare uppnått A1. Quizets val `Lätt`, `Medel`, `Svår` och `Expert` styr spelets frågeformat; de är inte CEFR-nivåer, skolår eller betyg. Om spelen senare ska påstå att de tränar eller mäter en viss nivå behöver varje nivå få dokumenterade lärandemål och uppgifter som faktiskt prövar dessa färdigheter.

## Gemensam ordlista för spelen

Ordlistan används av spelen via `window.HolaWordBank` i `wordbank.js`. Tillgängliga metoder:

```js
HolaWordBank.getWords({ topic: 'mat och dryck', level: 'A1' });
HolaWordBank.getWord('vatten');
HolaWordBank.getRandomWord({ level: 'A1', excludeId: 'vatten' });
HolaWordBank.getDistractors('vatten', 3, { topic: 'mat och dryck' });
```

`getWords` och slumpmetoderna returnerar nya objekt, så spel kan sortera eller ändra sina kopior utan att ändra den gemensamma ordlistan. Varje objekt innehåller `id`, `sourceEntryId`, `swedish`, `spanish`, `partOfSpeech`, `topic`, `level`, `quizLevel` och `spellingLevel`. Quiznivåerna är webbplatsens eget redaktionella orduurval. Stavningsspelets nivåetikett beräknas separat från enordsformens längd och stavningsdrag: ü, ord med minst tio bokstäver och utvalda konsonantgrupper (rr, guit och guer) ger Avancerad; accenttecken eller ord med åtta–nio bokstäver ger Medel; ord med fem–sju bokstäver ger Lätt och kortare ord Nybörjare. Stavningsspelet kombinerar de nivåtaggade enordsformerna med de redan dokumenterade redaktionella stavningsorden. Fraser och former med interpunktion får ingen automatisk stavningsnivå. Alla nivåer är webbplatsens egna träningssteg, inte officiella skolår eller CEFR-nivåer.


## Egna övningsexempel: meningsbyggnad och stavning

### Meningsuppbyggnad

`sentence-data.js` innehåller **211 redaktionella exempel** med svenska ledtrådar: 50 Nybörjare, 50 Lätt, 51 Medel och 60 Avancerad. Meningarna är skrivna för webbplatsens övningar och är inte kopierade från en extern text eller korpus. Filen är den fullständiga listan över övningsmeningarna.

De fyra stegen är webbplatsens egen träningsprogression, inte officiella skolår, betyg eller CEFR-certifiering. Varje steg har ett eget fokus: korta huvudsatser och presens; enkla beskrivningar och tids-/platsuttryck; vanliga frågor, negation och tempus; därefter pronomen, bisatser och mer avancerade verbformer.

Som språkstöd används RAE och ASALE:s [Nueva gramática de la lengua española](https://www.rae.es/sites/default/files/Sala_prensa_Dosier_Gramatica_2009.pdf) för grammatiska konstruktioner och [Diccionario de la lengua española (DLE)](https://dle.rae.es/) för ords betydelse och användning. [Instituto Cervantes Plan Curricular](https://cvc.cervantes.es/ensenanza/biblioteca_ele/plan_curricular/indice.htm) används som ett kompletterande underlag för grammatiska områden och kommunikativa sammanhang. Dessa källor stödjer urval och kontroll; meningarna återges inte som citat.

När det passar återanvänds ord från projektets kuraterade `wordbank.js`, vars Lexin-baserade poster spåras och attribueras enligt **CC BY 4.0**. Meningsbanken är inte ett nytt eller komplett lexikon. Vi använder befintliga lexikala och grammatiska referenser för att skriva egna meningar i stället för att kopiera exempelmeningar från externa webbplatser.
### Stavningsövningens ordlista

Stavningsspelet kombinerar enordsformer från den Lexin-baserade `wordbank.js` med redaktionella övningsord. Ordformerna från Lexin behåller spårbarheten via `sourceEntryId`; dubbletter tas bort när rundans ordpool byggs. Listorna nedan visar de redaktionella tilläggsorden och deras DLE-länkar, inte hela spelets ordpool. De redaktionella orden kontrolleras mot RAE/ASALE:s [Diccionario de la lengua española (DLE)](https://dle.rae.es/). RAE:s [Ortografía de la lengua española](https://www.rae.es/diccionario-estudiante/docs/ortografia.pdf) används som stöd för förklaringarna av tilde, diéresis, b/v och g/j, samt variationen i uttalet av c, s och z mellan olika varieteter. Spelets nivåer är webbplatsens egna stavningssteg.

- **Nybörjare:** [sol](https://dle.rae.es/sol), [mar](https://dle.rae.es/mar), [pan](https://dle.rae.es/pan), [flor](https://dle.rae.es/flor), [luz](https://dle.rae.es/luz), [casa](https://dle.rae.es/casa).
- **Lätt:** [queso](https://dle.rae.es/queso), [parque](https://dle.rae.es/parque), [guitarra](https://dle.rae.es/guitarra), [amiga](https://dle.rae.es/amiga), [pequeño](https://dle.rae.es/peque%C3%B1o), [guerra](https://dle.rae.es/guerra).
- **Medel:** [árbol](https://dle.rae.es/%C3%A1rbol), [también](https://dle.rae.es/tambi%C3%A9n), [zapato](https://dle.rae.es/zapato), [jirafa](https://dle.rae.es/jirafa), [ventana](https://dle.rae.es/ventana), [canción](https://dle.rae.es/canci%C3%B3n), [sopa](https://dle.rae.es/sopa), [gato](https://dle.rae.es/gato).
- **Avancerad:** [vergüenza](https://dle.rae.es/verg%C3%BCenza), [pingüino](https://dle.rae.es/ping%C3%BCino), [averiguación](https://dle.rae.es/averiguaci%C3%B3n), [desagüe](https://dle.rae.es/desag%C3%BCe), [antigüedad](https://dle.rae.es/antig%C3%BCedad), [lingüística](https://dle.rae.es/ling%C3%BC%C3%ADstica).

Uppläsningen begärs via webbläsarens talsyntes med språktaggen `es-MX`, i linje med Lexin-ordlistans huvudsakliga fokus på amerikansk spanska. Tillgängliga röster och uttal varierar mellan webbläsare och enheter; spelet visar därför också ordets rätta stavning efter kontroll.


## Konton, barns personuppgifter och teknisk drift

- [Integritetsskyddsmyndigheten (IMY): Personuppgifter om barn](https://www.imy.se/verksamhet/dataskydd/det-har-galler-enligt-gdpr/introduktion-till-gdpr/personuppgifter/personuppgifter-om-barn/) beskriver bland annat att vårdnadshavares samtycke krävs när en onlinetjänst behandlar personuppgifter med stöd av samtycke för barn under 13 år, samt att informationen ska vara tydlig och begriplig. Webbplatsens registreringsintyg kontrollerar inte i sig vårdnadshavarens identitet.
- [Supabase: API keys](https://supabase.com/docs/guides/getting-started/api-keys) är teknisk referens för publishable keys och secret keys. Secret keys kan kringgå RLS och får därför bara användas på servern.
- [Vercel Functions](https://vercel.com/docs/functions) är teknisk referens för serverfunktionerna i `/api`. Dessa leverantörskällor beskriver teknisk konfiguration, inte utbildningsinnehåll.

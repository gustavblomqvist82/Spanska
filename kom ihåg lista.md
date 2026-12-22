# Kom ihåg-lista

Punkter vi vill jobba vidare med framåt:

## Kunskap

- [ ] **Bygg spelens progression utifrån kursplanen i moderna språk.** Använd Skolverkets betygskriterier som riktmärken vid slutet av årskurs 6 och 9. Kursplanen har inte separata slutmål för varje år däremellan, så nivåer för årskurs 7–8 ska beskrivas som hemsidans egen träningsprogression, inte som officiella Skolverket-krav. [Kursplan hos Skolverket](https://www.skolverket.se/undervisning/grundskolan/kursplaner-for-grundskolan/subjects/GRGRMSP01).

- [ ] **Gör en tydlig väg från nybörjare till årskurs 9.** Föreslagna huvudsteg:
  1. **Start:** känna igen och förstå vanliga ord och hälsningsfraser.
  2. **På väg mot årskurs 6:** förstå och använda vanliga, enkla ord och fraser om bekanta ämnen; läsa korta, enkla texter och formulera korta svar.
  3. **Bygga vidare (egen progression för årskurs 7–8):** sätta ihop meningar, förstå korta dialoger och texter, hålla igång enkla samtal och använda strategier när ett ord saknas.
  4. **På väg mot årskurs 9:** förstå huvudinnehåll och tydliga detaljer i enkelt tal och text om vardagliga ämnen, hitta enkel information och uttrycka sig begripligt i tal, skrift och samtal.

- [ ] **Visa vad spelaren lär sig när ett steg är avklarat.** Skriv konkreta "Efter det här kan du …"-mål för varje nivå, exempelvis förstå en kort dialog om familj eller skriva en enkel presentation. Låt spelaren se vilka mål som är uppnådda och vad som är nästa steg.

- [ ] **Träna flera språkfärdigheter, inte bara glosor.** Variera ord- och frasspel med hörförståelse, läsning, meningsbyggnad, korta skrivuppgifter, uttal och samtalsövningar. Knyt varje spel till en eller flera färdigheter så att det framgår vad övningen tränar.

- [ ] **Gör svårighetsgraden mätbar och rättvis.** Börja med igenkänning och stöd på skärmen. Gå sedan vidare till att minnas utan ledtråd, förstå i en mening, lyssna utan text och själv formulera ett svar. Ge återkoppling som visar vad som blev rätt och vad som behöver övas mer.

- [ ] **Återanvänd ordlistan mellan spelen.** Filtrera ord efter ämne, ordklass och spelens träningsnivå så att samma ord kan återkomma i exempelvis quiz, hörförståelse och meningsbyggnad. Märk inte automatiskt en ordnivå som ett officiellt skolår eller betyg; nivåetiketterna i ordlistan är hemsidans egna.

- [ ] **Låt spelare repetera och bygga vidare.** Ta tillbaka ord och fraser som varit svåra i senare rundor, blanda nytt innehåll med repetition och öka utmaningen när spelaren visar att hen behärskar grunderna.

- [ ] **Var tydlig med vad ett spelresultat betyder.** Att klara ett spel visar att spelaren klarat just de uppgifterna. Det ska inte beskrivas som ett skolbetyg; enligt Skolverket bygger betygssättning på en sammantagen bedömning av elevens kunskaper.




- [ ] Meningsuppbyggnad
  Spanska ord visas i oordning. Dra orden till rätt plats för att bilda en korrekt mening.
  Övningen ska ha fyra svårighetsgrader:
  1. **Nybörjare:** Korta meningar med 3–5 ord och tydlig grundstruktur (subjekt + verb + objekt).
  2. **Lätt:** Lite längre meningar med enkla bestämningar, till exempel adjektiv och tids- eller platsord.
  3. **Medel:** Meningar med negation, frågor och vanliga verbböjningar; vissa ord kan flyttas beroende på meningsstruktur.
  4. **Avancerad:** Längre meningar med pronomen, bindeord och bisatser, där ordföljden kräver mer eftertanke.



- [ ] Uttal
  Användaren får spanska ord att uttala. Övningen ska ha fyra svårighetsgrader:
  1. **Nybörjare:** Korta och välbekanta ord med tydliga vokalljud och enkel stavning.
  2. **Lätt:** Vanliga ord med två eller tre stavelser och grundläggande ljudkombinationer.
  3. **Medel:** Längre ord med betoning, diftonger och ljud som kan vara ovana, till exempel r och rr.
  4. **Avancerad:** Långa eller mindre vanliga ord med flera utmanande ljud och stavelsekombinationer; användaren får även öva på ord med varierad betoning.




- [ ] Stavning
  Användaren får höra ett spanskt ord och skriver det så korrekt som möjligt. Efter svaret visas rätt stavning och eventuell förklaring, till exempel var accenten ska stå.
  Övningen ska ha fyra svårighetsgrader:
  1. **Nybörjare:** Korta, vanliga ord med enkel stavning och utan accenttecken.
  2. **Lätt:** Vanliga ord med fler stavelser och grundläggande stavemönster, till exempel *que* och *gue*.
  3. **Medel:** Ord med accenttecken eller ljud som stavas på flera sätt, till exempel *b/v*, *c/s/z* och *g/j*.
  4. **Avancerad:** Längre och mindre vanliga ord med flera stavningsutmaningar, inklusive accenter och *ü*.

## Skolpilot och databas

- [ ] **Bestäm och förbered databasmiljö innan skolpilot med riktiga elever.** Skollägesmigreringen finns i `supabase/migrations/20261218230000_school_pilot.sql`. Den lägger till fyra nya tabeller, index och Row Level Security (RLS); den har inte körts och produktionsdatabasen saknar skoltabellerna. Granska migreringen och lärarnas e-postinloggning, välj testmiljö och godkänn den innan riktiga elevuppgifter används. Produktionskörning kräver projektägarens uttryckliga godkännande. En Supabase-utvecklingsgren kan medföra kostnad; ta fram och godkänn kostnaden innan en sådan skapas.

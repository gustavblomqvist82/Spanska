# Projektöversikt – Hola! — Lär dig spanska

* **Repository:** `gustavblomqvist82/Spanska`
* **Live / Hosting:** Vercel (automatisk förhandsvisning per Pull Request, produktion via `main`)
* **Databas:** Supabase
* **Arbetsregel:** Ingen merge till `main` eller ändring i produktionsdatabasen utan uttryckligt klartecken.

---

## 1. Pågående Pull Requests & Krockkontroll

| PR | Område / Funktion | Status | Berörda filer (känt) | Kommentar |
| :--- | :--- | :--- | :--- | :--- |
| **PR #39** | Integritetsärenden i adminvyn | Öppen | `admin.html` | Kontrollera adminvyn i Vercel Preview. |
| **PR #40** | Skolläge (lärarinloggning & elevnamnsbyte) | Öppen (Draft) | `index.html` m.fl. | **OBS:** Överlappar PR #42 i `index.html`. Väntar på tester och databasbeslut. |
| **PR #41** | Snake Español – större ord | Öppen | `snake-espanol.js` | Kontrollera i Preview innan merge. |
| **PR #42** | Privata rum och lobby | Öppen | `index.html`, `snake-multiplayer.js`, `api/`, `privacy-content.js`, `supabase/migrations/` | **OBS:** Överlappar PR #40 i `index.html`. Migreringsfilen är inte applicerad på Supabase-produktion. |

### Senast slutförda PR

| PR | Område | Status | Resultat |
|---|---|---|---|
| **PR #43** | Projektöversikt och gemensamma instruktioner | **Mergead 2026-12-22** | `PROJEKTOVERSIKT.md` och `GEMENSAMMA_PROJEKTINSTRUKTIONER.md` är införda på `main`. Merge-commit: `9cee6b9`. |

---

## 2. Aktuellt läge: Skolläge (PR #40)

### Färdigt
* Frontend-kod och grundläggande struktur för skolläget är inlagd i **PR #40**.
* Återanslutning, återanvändning av klassnamn mellan lektioner och lärarens lektionskontroller är rättade.
* Syntaxkontroll passerad och senaste **Vercel Preview** är byggd och redo (*Ready*).
* Lokal checklista för databas och lansering är dokumenterad i repot.

### Pågående (nästa steg)
1. **Testa i Vercel Preview / lokal miljö:**
   * Testa lärarinloggningen med riktig session.
   * Kontrollera elevanslutningen.
   * Testa elevnamnsbyte och lärarens godkännande.
   * Säkerställa att inga säkerhetsproblem finns.
2. **Samordna `index.html`:** Kontrollera ändringarna i `index.html` mot **PR #42** så inget skrivs över vid framtida merge.
3. **Färdigställa PR #40:** Ta bort Draft-status när testerna är godkända.

### Planerat / Pausat (Viktiga beslut)
* **Supabase-migrering pausad:** Skoltabellerna är ännu inte skapade i produktionsdatabasen och ingen separat testgren finns uppsatt. Vi avvaktar med databasmigrering tills vidare.
* **Full klassprovning avvaktar:** Riktiga elever kan inte använda skolläget i produktion förrän databasmigreringen har granskats och aktiverats.

---

## 3. Arbetsflöde just nu
* **Chattläge:** Arbetet sker i vanlig **Chat** (utan Codex/Work-agent). Kodändringar ges i textform och läggs in manuellt på aktuell gren innan de pushas till GitHub.

---

## 4. Att-göra / Kom ihåg-lista
* Projektets fil `kom ihåg lista.md` finns på `main` i GitHub.
* Filen innehåller bland annat punkt 5 om spanska bokstäver.
* **Kontrollnotering:** Tidigare uppgift hänvisade till en öppen PR #45 för filen. Vid kontroll 2026-12-22 kunde GitHub inte hitta PR #45 (direkt uppslag gav 404), och den finns inte bland repots öppna PR:er. Därför anges PR #45 inte som en aktuell öppen PR eller som bekräftad merge.
* Håll `PROJEKTOVERSIKT.md` och `kom ihåg lista.md` synkroniserade när projektets beslut och kom-ihåg-punkter ändras.

---

## 5. Aktuellt läge: Gemensam språkbank

**Status:** Inventering och planering pågår. Ingen implementation har påbörjats.

Målet är en gemensam källa för språkdata som kan återanvändas av spel, övningar, lektioner och framtida funktioner. Språkbanken omfattar fyra områden: ord, meningar, dialoger och grammatik.

### Inventerat nuläge

| Innehåll | Antal | Befintlig placering |
|---|---:|---|
| Ord | 147 | `wordbank.js` på `main` |
| Meningar | 211 | `sentence-data.js` på `main` |
| Dialoger | 142 | `completa-frase.js` på `feature/completa-la-frase-v1` (93 befintliga + 49 tillagda i aktuell filversion) |
| Strukturerade grammatikposter | 0 identifierade | Behöver byggas |

**Viktigt:** Dialogerna finns på en separat feature-gren och ska inte betraktas som införda på `main`. GitHub-kontrollen 2026-12-22 visar att den aktuella filen innehåller 142 dialogposter. Den senaste committen avser 49 nya dialogposter, men nivåintervallen och urvalen reserverar 52 indexplatser (93–144). Tre index (142–144) saknar motsvarande poster och behöver rättas innan dialogerna kan användas som en tillförlitlig gemensam bank.

### Identifierade brister

- **Ord:** Verb saknas i den gemensamma ordlistan. Grundform, böjningar, genus, plural och regionala varianter behöver struktureras.
- **Meningar:** Kopplingar till ord och grammatik saknas som gemensam struktur. Nivåer, översättningar och exempel behöver kvalitetssäkras.
- **Dialoger:** Indexbaserad nivåindelning innehåller felaktiga referenser. Dialogerna behöver permanenta ID:n, svensk översättning för varje replik och språklig granskning.
- **Grammatik:** En separat strukturerad grammatikbank saknas. Regler behöver förklaringar, exempel och kopplingar till ord, meningar och dialoger.

### Föreslagen datamodell – inte beslutad

Varje post föreslås få ett permanent ID, exempelvis `ord-0001`, `verb-0001`, `mening-0001`, `dialog-0001`, `dialog-0001-replik-01`, `gram-0001` och `kat-0001`.

Föreslagna fält:
- **Ord:** svenska, spanska, betydelse, ordklass, genus, plural, böjningar, kategori, nivå, regionala varianter och källa.
- **Meningar:** spanska, svenska, nivå, kategori, kopplade ord-ID:n, grammatik-ID:n och källa.
- **Dialoger:** titel, situation, nivå, talare, repliker, svenska översättningar, ordkopplingar och grammatikkopplingar.
- **Grammatik:** regel, svensk förklaring, nivå, spanska exempel, svenska översättningar och kopplingar till övrigt innehåll.

Datamodellen och ID-systemet är arbetsförslag och får inte ändras eller fastställas av andra arbetschattar på eget initiativ.

### Källor och kvalitet

Källdokumentation finns i `SOURCES.md`. Lexin-baserade ord ska behålla källspårning och CC BY 4.0-attribution. Egna meningar och dialoger ska skiljas från externt källmaterial. RAE/ASALE och Instituto Cervantes används som språkstöd och Skolverket som referens för skolanknuten progression. Webbplatsens nivåer är egna pedagogiska nivåer och ska inte automatiskt beskrivas som officiella CEFR-nivåer eller skolbetyg.

Föreslagna kvalitetsstatusar: **Utkast**, **Granskat**, **Godkänt**.

### Tekniskt vägval – rekommendation, inte implementation

Första versionen rekommenderas använda gemensamma JavaScript-/JSON-filer i GitHub. I detta skede planeras ingen ny databas, ingen ny betaltjänst och ingen ändring av befintlig Supabase. Testning ska ske via Vercel Preview och övergången från befintliga filer ska ske stegvis. Framtida kostnader och affärsmodell är inte beslutade.

### Nästa steg i språkbankens arbetschatt

1. Slutföra inventeringen och kvalitetssäkringen.
2. Fastställa gemensam datamodell.
3. Fastställa permanent ID-system och övergång från gamla ID:n.
4. Planera ord- och verbbanken.
5. Planera normalisering av meningsbanken.
6. Planera normalisering av dialogbanken.
7. Planera och bygga den strukturerade grammatikbanken.
8. Ta fram en säker migreringsordning.

**Färdigt hittills:** Inventering av 147 ord, 211 meningar och 142 dialoger på separat feature-gren, övergripande granskning av grammatiska områden, identifierade brister samt förslag till datamodell, ID-system och migreringsordning.

**Återstår:** Slutlig kvalitetssäkring, dialogernas nivåklassificering och repliköversättningar, fastställande av datamodell och ID-system, strukturerad grammatikbank samt migreringsplan.

**Säkerhetsregel:** Inga kodfiler, grenar, PR:er eller databaser har ändrats inom språkbankens inventeringsarbete. Ingen implementation får påbörjas förrän Gustav uttryckligen godkänner övergången från planering till implementation.


---

## 6. Aktuellt läge: Completa la frase

**Status:** Aktiv utveckling på den separata grenen `feature/completa-la-frase-v1`. Funktionen är inte mergead till `main`.

### Verifierat mot GitHub 2026-12-22

- **Senaste branch-commit:** `2065c4aee1aef09472ab689e0cfc4897302c19e0` (2026-12-22 11:30:35 UTC).
- **Commitmeddelande:** `Greatly expand intermediate and advanced dialogue and vocabulary banks`.
- **Ändrad fil i senaste committen:** `completa-frase.js` (+64 / -2 rader).
- **Aktuell filversion:** 142 dialogposter identifierade i `completa-frase.js`: 93 poster i den befintliga dialoglistan och 49 poster i `EXTRA_HIGHER_CONVERSATIONS`.
- Koden definierar fem lägen: Nybörjare, Lätt, Medel, Avancerad och Konversation.
- Koden innehåller stöd för drag-and-drop, inskrivna svar, svensk text som stöd samt poäng/återkoppling och omspelning. Detta är kodinspektion, inte ett genomfört funktionstest.

### Identifierad avvikelse – måste rättas

Den senaste committen utökar urvalen för Medel med 20 index (93–112) och Avancerad med 32 index (113–144), alltså 52 avsedda platser. Samtidigt lägger `EXTRA_HIGHER_CONVERSATIONS` till 49 faktiska dialogposter. Dialoglistan får därmed 142 poster med giltiga index 0–141, medan urvalen kan begära index 142, 143 och 144.

**Konsekvens:** Tre dialogreferenser saknar motsvarande dialogpost. Completa la frase behöver rätta dialoginnehållet eller indexintervallen innan funktionen kan betraktas som färdigtestad.

### Branch- och PR-status

- Grenen är **28 commits före och 6 commits efter `main`** enligt GitHubs jämförelse 2026-12-22; grenarna har alltså divergerat.
- Ingen aktuell PR för `feature/completa-la-frase-v1` kunde identifieras i repots PR-lista vid kontrollen.
- Ingen Vercel Preview för denna gren har verifierats här.
- Inga ändringar har gjorts i `main`, Supabase eller produktionsmiljön genom denna kontroll.

### Ansvar och nästa steg

1. Completa la frase-arbetschatten rättar de tre saknade dialogposterna eller justerar indexintervallen så att alla referenser är giltiga.
2. Granska dialogernas språk, luckor, facit och svarsalternativ samt nivåindelningen.
3. Kör syntaxkontroll och funktionstest i Vercel Preview när en PR finns.
4. Samordna dialogernas framtida ID:n och format med språkbankens arbetschatt. Skapa ingen parallell gemensam språkbank i spelet.
5. Kontrollera skillnaderna mot `main` och möjliga konflikter innan en PR skapas eller uppdateras.

**Säkerhetsregel:** Ingen merge till `main` och inga produktions- eller Supabase-ändringar utan Gustavs uttryckliga godkännande.


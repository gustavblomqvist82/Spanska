# Skolläge – säkerhetsgranskning och testplan

**Status:** Förberedelse för kontrollerad pilot. Inte godkänd för riktiga elevuppgifter.
**Berörd PR:** [#40 – Skollägets lärarflöde](https://github.com/gustavblomqvist82/Spanska/pull/40)

## 1. Säkerhetsöversikt

### API och autentisering

- Läraråtgärder ska kräva en Supabase Auth-session med bekräftad e-post.
- Servern verifierar access-token via `auth.getUser(token)`.
- Lärarens klassåtkomst ska alltid begränsas med `teacher_id = auth user id` innan roster, sessioner eller elever kan ändras.
- Lärarens e-post måste finnas i Vercels miljövariabel `SCHOOL_TEACHER_EMAIL_ALLOWLIST`. Värdet är en kommaseparerad lista. Saknad eller tom lista stänger lärarflödet.
- Elevåtkomst använder en slumpmässig, opak token. Databasen lagrar hashvärdet, inte den råa elevtokenen.
- Elevtokenen ger bara åtkomst till elevens egen status och tillåtna spelåtgärder. Läraråtgärder får aldrig acceptera elevtoken.
- Alla klientanrop ska gå till samma-origin API. Service-role-nyckeln får endast finnas i servermiljön.

### Supabase och RLS

- Migrationen skapar `school_teachers`, `school_classes`, `school_sessions` och `school_students`.
- RLS aktiveras på samtliga fyra tabeller.
- `anon` och `authenticated` får inga direkta tabellrättigheter; servern använder service role.
- Eftersom service role kringgår RLS måste varje serveråtgärd ha uttrycklig behörighetskontroll. RLS är ett extra skydd, inte ersättning för API-kontroller.
- Klientens Supabase-konfiguration får endast innehålla URL och publishable/anon-nyckel. Aldrig service-role/secret key.
- Skoltabellerna ska inte öppnas direkt för klientroller i denna pilotmodell.

### Personuppgifter och datalagring

- Elevens visningsnamn, klasskoppling, status, spelval och tidsstämplar lagras.
- Återanslutningskod och klassinbjudan ska lagras som hash, inte klartext.
- Elevens råa sessionstoken lagras i webbläsarens `sessionStorage`; den rensas när lektionen avslutas eller token inte längre är giltig.
- Lagringstid, radering, export, överföring mellan skolor och ansvarsfördelning är inte fastställda. Detta är blockerande inför en riktig skolpilot.
- Använd inte riktiga elevuppgifter innan skolan/projektägaren har godkänt information, lagring och hantering.

### Kvarstående risker att godkänna

1. **E-postallowlist måste konfigureras i Vercel Preview innan lärarflödet kan testas.** Konfigurera endast testlärarens adress i Preview. Produktionslistan ska hanteras separat.
2. **Lagrings- och integritetsfrågor är inte beslutade.** En policy för lagringstid och radering måste finnas innan riktiga elever används.
3. **Namnfilter är endast en enkel ordlista.** Det stoppar kända ord som fristående ord men är inte en fullständig modereringslösning eller ett skydd mot alla stavningsvarianter.
4. **Ingen faktisk Supabase-miljötestning har gjorts i denna kodändring.** Migration och Auth-konfiguration måste verifieras i en separat testmiljö.
5. **Ingen penetrationstestning har utförts.** Testplanen nedan är funktionell och grundläggande behörighetskontroll, inte en formell säkerhetsrevision.
6. **Ingen särskild rate limiting har verifierats för publika elevanslutningsförsök.** Inbjudningskoder har hög entropi, men API:t bör få begränsning per IP/session innan bredare extern användning för att minska automatiserade gissningsförsök.

## 2. Automatiska tester

Kör från repo-roten:

```bash
npm run test:school
```

Testerna i `tests/school-name.test.js` ska kontrollera:

- Vanliga namn: Stefan, Fanny, Anna-Lisa, José, Åsa, Sofia, Liam och Noah godkänns.
- Falsk positiv: Stefan stoppas inte för att det innehåller teckenföljden `fan`.
- Förbjudna ord som hela ord blockeras: exempelvis fan, fuck, f*ck, shit, bitch, jävlar, mierda, coño och cabrón.
- Extra blanksteg normaliseras.
- Namnlängd 1–20 tecken valideras.

Automatiska tester täcker namnvalideringen. De ersätter inte API-/databastest eller manuell testning av elev- och lärarflöden.

## 3. Manuell testplan – Vercel Preview

### Förberedelser

- [ ] Öppna PR #40:s senaste Vercel Preview, inte produktion.
- [ ] Kontrollera att Preview är byggd på den senaste committen i PR #40.
- [ ] Lägg till `SCHOOL_TEACHER_EMAIL_ALLOWLIST` i Vercel Preview Environment Variables med endast testlärarens e-postadress.
- [ ] Kontrollera att Supabase Auth tillåter testlärarens e-postlänk och att redirect-URL till Preview är tillåten.
- [ ] Kontrollera att skolmigreringen finns i testdatabasen innan API-test körs. Kör inte migrationen i produktion.
- [ ] Använd syntetiska testnamn och inga riktiga elevuppgifter.

### Lärarflöde

- [ ] En e-postadress som finns i allowlist kan begära inloggningslänk.
- [ ] Länken återför läraren till rätt Preview-adress.
- [ ] En e-postadress som inte finns i allowlist får avslag.
- [ ] Om allowlist saknas eller är tom stängs lärarflödet.
- [ ] Läraren kan skapa klass och välja den.
- [ ] Läraren kan skapa inbjudan med minst ett valt spel.
- [ ] Klasskod och länk visas.
- [ ] Läraren ser väntande elev.
- [ ] Läraren kan godkänna och neka elev.
- [ ] Läraren kan tilldela spel, stoppa spel och stänga av elev.
- [ ] Läraren kan skapa personlig återanslutningskod.
- [ ] Lektion kan startas, pausas, återupptas och avslutas.
- [ ] En lärare kan inte läsa eller ändra en annan lärares klass genom att ändra classId i API-anrop.

### Elevflöde

- [ ] Elev kan ansluta med giltig inbjudan och ett normalt namn.
- [ ] Stefan och Fanny godkänns av namnfilter.
- [ ] Förbjudna ord som hela ord blockeras med begripligt fel.
- [ ] Efter lyckad anslutning döljs anslutningsformuläret.
- [ ] Statusen “Ansluten · väntar på lärarens godkännande” syns tydligt även innan eleven godkänts.
- [ ] Eleven ser inte spel innan läraren godkänt och startat lektionen.
- [ ] Eleven kan endast välja spel som klassen tilldelats.
- [ ] Eleven kan inte starta ett andra spel innan första omgången är klar.
- [ ] När läraren pausar eller avslutar lektionen blockeras spelåtkomst.
- [ ] När läraren godkänner namnbyte uppdateras elevens namn i status och lärarens deltagarlista.
- [ ] När läraren nekar namnbyte behålls det tidigare namnet.
- [ ] Eleven kan inte föreslå ett nytt namn medan ett tidigare förslag väntar.
- [ ] Dubblettnamn nekas vid förslag eller vid lärarens godkännande.
- [ ] Efter utloggning/utgången session krävs ny giltig inbjudan eller personlig återanslutningskod.
- [ ] Återanslutning med giltig personlig kod och aktuellt godkänt namn fungerar.
- [ ] Återanslutningskoden kan inte användas två gånger.

### Samspel med Snake Multiplayer

- [ ] Skollägets navigation och elevlänkar fungerar efter att PR #40 och PR #42:s separata `index.html`-ändringar kombinerats.
- [ ] Snake Multiplayer visas med sitt eget namn och lobbyflöde.
- [ ] Skollägets `finishGame`-kontroll påverkar inte Snake Multiplayer eller dess lobby.
- [ ] Snake Multiplayer får inte av misstag läggas till som ett av skolans fyra spel innan spelintegration har beslutats.

## 4. Separat Supabase-testmiljö

1. Kontrollera vilken Supabase-plan projektet använder och vilka utvecklingsgrenar/testprojekt som kan skapas.
2. Ta reda på eventuell kostnad innan en branch eller ett separat projekt skapas.
3. Skapa eller välj en isolerad testmiljö först efter godkännande.
4. Använd separata Auth-redirect-URL:er och testkonton.
5. Kontrollera att Preview pekar mot testprojektets URL och publishable key, inte produktion.
6. Granska `supabase/migrations/20261218230000_school_pilot.sql` manuellt.
7. Applicera migrationen endast i den godkända testmiljön, aldrig automatiskt från denna PR.
8. Kontrollera tabeller, index, RLS och grants i testmiljön.
9. Kör automatiska tester och hela den manuella testplanen.
10. Dokumentera testresultat, miljö och commit innan någon pilot kan godkännas.

**Ingen migration får köras i produktion utan Gustavs uttryckliga godkännande.**

## 5. Säker samordning med PR #42

PR #40 och PR #42 ändrar båda `index.html`, men i olika separata avsnitt i de diffar som granskats:

- PR #40: navigationen får lärar-/elevlänkar; skolans rundavslut och spelspärrar kopplas in i befintliga spel.
- PR #42: Snake Español får multiplayer-namn/introduktion och `snake-multiplayer.js` kopplas in.

Plan:

1. Låt båda PR-diffarna vara oförändrade tills de jämförs mot samma aktuella `main`.
2. Kombinera först PR #40:s navigation och skolhooks.
3. Lägg därefter in PR #42:s Snake Multiplayer-texter och scriptreferens.
4. Kontrollera att båda uppsättningarna finns kvar i en gemensam testdiff.
5. Kontrollera scriptordning och att skolans spelspärr endast gäller de fyra definierade skolspelen.
6. Testa båda funktionerna i en gemensam Preview innan merge.
7. Ingen av PR:erna ska mergeas som del av detta arbete.

Denna PR-arbetsrunda ändrar inte `index.html`; filen lämnas för separat samordning när båda diffarna kan hanteras tillsammans.

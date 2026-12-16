# Supabase — steg 1

Följ stegen i ordning. Koden aktiveras inte fullt förrän Supabase och Vercel har konfigurerats.

1. Skapa PR-förhandsvisningen och kontrollera den innan merge. **Merge behövs innan Vercel Production uppdateras.**
2. I ett nytt Supabase-projekt: öppna SQL Editor, klistra in hela `supabase/setup.sql` och kör. För en befintlig databas: kontrollera redan registrerade migrationer och kör de ännu ej tillämpade filerna under `supabase/migrations/` i namnordning. Det inkluderar migrationsfilerna för highscore, privat meningsprogress, flexibel rundlängd, highscore-regeln, privat stavningsprogress och optimering av RLS-policyer och index på främmande nycklar samt adminverktygen. Kör inte samma migration två gånger. RLS aktiveras och endast Vercel-serverfunktionerna använder hemlig nyckel för att skapa konton och spara resultat.
3. I `supabase-config.js`, klistra in Project URL och Publishable key från Supabase Connect/Data API. Dessa två värden är avsedda att synas i webbläsaren. Ersätt platshållarna.
4. I Vercel Project Settings → Environment Variables lägger du till för Production, Preview och Development:
   - `SUPABASE_URL` = samma Project URL
   - `SUPABASE_SECRET_KEY` = Supabase Secret key (börjar ofta med `sb_secret_`). **Bara här; aldrig i HTML, JavaScript eller GitHub.** Denna nyckel går förbi RLS.
   - `PARENT_INVITE_CODE` = en lång, unik kod som ni delar privat med vårdnadshavaren.
5. I Supabase Auth: stäng av offentlig självregistrering (detta skyddar inte den särskilda kontoregistreringen med kod, men förhindrar separata öppna signups). Skapa/aktivera inte konto med adminnyckel i webbläsaren.
6. Efter merge: vänta på Vercel-deploy och prova först föräldrakonto, skapa ett testbarnskonto, logga in som barnet och kontrollera att spelområdet kräver inloggning.

## Viktiga begränsningar i steg 1

- Resultat sparas via serverfunktioner och kopplas till Supabase Auth-id. Highscore är topp 5 bland alla inloggade spelare och är skild från den privata utvecklingsöversikten. Quizresultat verifieras av quizservern; Meningsuppbyggnad sparar vald rundlängd och Stavning sparar fortfarande rundor om 15 frågor. Meningsuppbyggnadens highscore rangordnas efter andel rätt och därefter längre runda. Den privata utvecklingsöversikten finns för Meningsuppbyggnad och Stavning; stavningsresultaten visas per nivå och är separata från topplistan. Motsvarande detaljhistorik för Ordorm och export återstår. Radering av konto tar bort kopplade resultat.
- Källorna och licensnotisen i sidfoten behålls; se `SOURCES.md`. Quizresultatet är en övningspoäng, inte ett skolbetyg.
- Integritetssidan innehåller kontaktadressen spanskasidan.kontakt@gmail.com. Bekräfta att den är rätt och komplettera integritetsinformationen före publik användning. Formulärintyget är inte en fristående verifiering av vårdnadshavare. Beakta detta före bred lansering, särskilt för barn under 13 år.
- Quizfrågorna och rättningen hanteras av serverfunktioner. Klienten kan inte skicka in ett eget poängtal; servern verifierar varje svar och sparar slutresultatet. Frågetext kan fortfarande inspekteras av en tekniskt kunnig användare i webbläsaren.


## Adminverktyg (internt)

Adminpanelen finns på `admin.html` och länkas inte från den publika navigeringen. Inloggning använder Supabase Auth med engångskod och TOTP; kontoåtkomst begränsas till `spanskasidan.kontakt@gmail.com` och kräver en redan skapad, e-postverifierad Auth-användare. Lägg aldrig till den adressen som Supabase-projektmedlem enbart för att få e-postkoder; teammedlemskap ger kontrollpanelsbehörighet. Supabases inbyggda e-post skickar bara till organisationens teamadresser (2 mejl/timme). Den godkända utskicksvägen är Gmail SMTP från det befintliga kontaktkontot, utan betaltjänst eller planuppgradering. SMTP-hemligheten lagras bara i Supabases Auth-inställningar och får aldrig läggas i kod, GitHub eller chatt. Konfigurationen sparades 2026-12-16; leverans behöver verifieras genom admininloggningen.

Admin API:er kräver verifierad AAL2-token och använder den befintliga serverhemligheten. Admin kan se användarnamn/roll/kontostatus, moderera highscores, registrera integritetsärenden, se aggregerad driftstatus och granska adminåtgärdsloggen. Individuella privata övningsresultat exponeras inte. Ändringar av ord och meningar görs fortfarande via GitHub-granskning.

För befintliga projekt: tillämpa migrationen `admin_tools` efter merge. Nya installationer får samma tabeller och kolumner via `supabase/setup.sql`.

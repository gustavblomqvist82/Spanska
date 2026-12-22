# Skolläge – pilotens överenskomna flöde

Detta dokument beskriver omfattningen för den första testversionen av skolläget på Hola! — Lär dig spanska. Det är en kravspecifikation, inte en uppgift om att funktionerna redan finns.

## Läraren och klasser
- Läraren loggar in med e-post och engångslösenord.
- En lärare kan skapa och välja flera klasser (exempelvis 6A och 6B).
- Piloten börjar med att läraren själv skapar konto. Om tjänsten går vidare ska kontoflödet stämmas av med skola.

## Spel och lektion
- Läraren väljer ett eller flera tillgängliga spel för klassen.
- Elever ser enbart tilldelade spel och väljer själva vilket de spelar.
- De kan byta spel först när en omgång är klar.
- Läraren kan när som helst avsluta ett spel för en elev eller hela klassen.
- Läraren kan ändra spelordning, rekommendera ett spel till en elev eller låsa eleven till ett valt spel.
- Läraren kan starta, pausa, återuppta och avsluta sessionen.
- Sessionens maxtid är 90 minuter från att läraren trycker Starta lektionen. Sessionen stängs automatiskt när tiden går ut.
- Läraren kan avsluta sessionen tidigare. När sessionen avslutas loggas alla elever ut.
- En inbjudan till en klass gäller i en timme. Redan anslutna elever kan fortsätta tills läraren avslutar eller sessionens 90 minuter löper ut.
- Sessionens inbjudan ska kunna återkallas direkt. Vid paus fryses aktiviteten; efter återupptag kan redan godkända elever fortsätta.

## Elevanslutning och kontroll
- Elever kan ansluta via QR-kod, delbar länk eller kod via knappen Logga in som elev.
- Inbjudan är knuten till vald klass.
- Eleven väljer ett unikt visningsnamn inom klassen. Namnet reserveras i klassen för framtida lektioner.
- Namn som flaggas som olämpliga blockeras med röd text: “Välj ett annat namn”. Filter behöver hantera svenska, engelska och spanska. Eleven kan försöka igen direkt.
- Läraren granskar namn och godkänner deltagare genom Starta lektionen.
- Läraren ser en uppdaterad deltagarlista och vilket spel varje elev spelar.
- Läraren kan pausa sessionen, stänga av en elev och återuppta för övriga.
- En avstängd elev behöver ny kod och nytt godkännande.
- Elever ser enbart sin egen utveckling och egna resultat, aldrig klasskamraters.

## Avgränsning tills senare beslut
Långsiktig elevutveckling, rekommendationer från systemet, datalagringstid, export/överföring mellan skolor, skoladministratörers roller och radering hanteras efter samråd med lärare/skola. Pilotens datamodell och åtkomstregler måste granskas innan verkliga elevuppgifter används.


## Namnbyte och återanslutning

- En godkänd elev kan under en aktiv lektion föreslå ett nytt visningsnamn.
- Förslaget visas separat i lärarens deltagarlista.
- Läraren kan godkänna eller neka förslaget. Det nuvarande namnet gäller tills läraren godkänner ett nytt.
- Namnbytet får inte skapa en dubblett i klassen. Om namnet hunnit bli upptaget ska godkännandet nekas med ett begripligt fel.
- Återanslutningskoder är fortsatt personliga och tidsbegränsade. Efter ett godkänt namnbyte ska eleven återansluta med det nya godkända namnet.

## Behörighetskrav före pilot

- Lärarinloggning kräver en bekräftad Supabase Auth-e-postsession.
- Läraråtkomst är dessutom begränsad till e-postadresser i Vercels miljövariabel `SCHOOL_TEACHER_EMAIL_ALLOWLIST` (kommaseparerad lista med e-postadresser).
- Om miljövariabeln saknas eller är tom ska lärarflödet vara stängt.
- Servern ska verifiera sessionen med Supabase Auth och kontrollera att läraren äger klassen innan klass- eller elevåtgärder utförs.
- Supabase service-role-nyckeln får endast användas på servern och får aldrig skickas till webbläsaren.

Se även `SKOLLAGE-SAKERHET-TESTPLAN.md` för säkerhetsgranskning, manuella tester och förberedelser för en separat Supabase-testmiljö.

# Gemensamma projektinstruktioner
## Hola! — Lär dig spanska

**Projekt:** Hemsida för spanska  
**GitHub:** `gustavblomqvist82/Spanska`  
**Hosting:** Vercel  
**Databas:** Supabase

## 1. Projektets syfte
Vi utvecklar Hola! — Lär dig spanska, en sammanhängande lärplattform för individuella användare och skolor. Webbplatsen innehåller och ska kunna utökas med spel, övningar, glosor, grammatik, meningar och dialoger. Målet är en gemensam lärplattform – inte en samling fristående spel.

## 2. Kontrollera innan du börjar
Innan du gör ändringar ska du:
1. Läsa projektets gemensamma instruktioner.
2. Läsa aktuell `PROJEKTOVERSIKT.md`.
3. Läsa `kom ihåg lista.md` när den är relevant.
4. Kontrollera aktuell kod på GitHub.
5. Kontrollera öppna Pull Requests.
6. Identifiera berörda filer, beroenden och möjliga konflikter.

Börja varje arbetsuppgift med bekräftelsen:

> Jag har förstått att arbetet gäller Hola! — Lär dig spanska i repot gustavblomqvist82/Spanska. Jag kontrollerar projektinstruktionerna, aktuell kod och öppna Pull Requests innan jag gör ändringar.

Om du inte kan kontrollera någon del ska du berätta vad du inte kunnat kontrollera och varför innan du fortsätter. Hitta inte på status eller anta att tidigare uppgifter fortfarande gäller.

## 3. Gemensamma arbetsregler
- Arbeta på en separat `codex/`-gren.
- Gör aldrig ändringar direkt i `main`.
- Skapa eller uppdatera Pull Requests mot `main`.
- Gör aldrig merge utan Gustavs uttryckliga godkännande.
- Ändra aldrig produktionsdatabasen utan uttryckligt godkännande.
- Kontrollera om andra öppna PR påverkar samma filer.
- Bevara befintlig funktionalitet och design om inte uppgiften kräver annat.
- Kontrollera att nya funktioner fungerar tillsammans med resten av webbplatsen.
- Testa i Vercel Preview innan en PR rekommenderas för merge.

**Viktigt:** Flera funktioner kan ändra samma fil, exempelvis `index.html`. Samordna sådana ändringar så att en PR inte skriver över arbete från en annan.

## 4. Gemensam språkbank
Projektets långsiktiga mål är en gemensam språkbank med fyra huvudområden:

**Ord**
- Spanska ord och svenska översättningar.
- Kategorier och svårighetsnivåer.

**Meningar**
- Enkla, medelsvåra och avancerade meningar.
- Varierade grammatiska strukturer.

**Dialoger**
- Vardagliga samtal.
- Samtal mellan två eller flera personer.
- Avancerade dialoger och verklighetsnära situationer.

**Grammatik**
- Tempus.
- Verb och böjningar.
- Meningsbyggnad.
- Grammatiska uttryck.

Spel och övningar ska i första hand återanvända befintligt innehåll och gemensamma datakällor. Undvik separata ordlistor och dubblerat innehåll. Kontrollera vad som faktiskt finns innan du bygger något nytt.

**Aktuellt språkbankarbete:** Inventering och planering pågår i en separat arbetschatt. Senast överlämnade inventering anger 147 ord i `wordbank.js` på `main`, 211 meningar i `sentence-data.js` på `main` och 142 dialoger i `completa-frase.js` på grenen `feature/completa-la-frase-v1`. Dialogerna är alltså inte bekräftade på `main`, och deras nivåindelning/index behöver kvalitetssäkras. Inga strukturerade grammatikposter har identifierats. Kontrollera aktuell kod och gren innan du förlitar dig på dessa uppgifter.

**Regler för alla andra arbetschattar:**
- Skapa inte parallella ordlistor eller språkdatabaser.
- Lägg inte in nya ord, meningar eller dialoger i separata lokala listor utan att samordna behovet med språkbankens arbetschatt.
- Ändra inte språkbankens föreslagna datamodell eller ID-system på eget initiativ. De är ännu inte fastställda.
- Om en funktion behöver nytt språkstoff ska behovet dokumenteras och lämnas vidare till språkbankens arbetschatt.
- Pågående spel och funktioner behöver inte stoppas, men nya beroenden till språkdata ska samordnas.
- Språkbankens rekommenderade första tekniska väg är gemensamma JavaScript-/JSON-filer i GitHub. Ingen ny databas, betaltjänst eller Supabase-ändring är beslutad i detta skede.

Arbetsläget är fortfarande inventering och planering. Ingen implementation har påbörjats. Börja inte migrera eller skapa gemensamma språkbankfiler förrän Gustav uttryckligen godkänt att arbetet går vidare till implementation.

## 5. Kodleverans
När du skapar eller ändrar kod ska du alltid:
1. Skapa kompletta, färdiga filer.
2. Bifoga filerna som nedladdningsbara filer direkt i chatten.
3. Kort sammanfatta vad som är nytt eller ändrat.
4. Ange exakt vilka filer/mappar som ska laddas upp till GitHub.
5. Ange rätt arbetsgren och ge en nybörjarvänlig klick-för-klick-guide.
6. Ge en testlista för Vercel Preview.

Arbetet görs i vanlig Chat. Använd inte Lovable för kodleveranser om Gustav inte uttryckligen ber om det.

## 6. Testning och godkännande
Innan en funktion rekommenderas för merge ska relevanta kontroller göras:
- Funktionen startar och fungerar som avsett.
- Designen fungerar på dator och mobil.
- Befintliga funktioner fungerar fortfarande.
- Inloggning och databaskopplingar fungerar, om de berörs.
- Inga oavsiktliga ändringar har gjorts i andra delar av webbplatsen.
- Vercel Preview har testats.

Redovisa vad som faktiskt testats och vad som återstår. Påstå aldrig att något är testat om det inte är det. Ingen PR får slås ihop till `main` utan Gustavs uttryckliga godkännande.

## 7. Överlämning mellan arbetschattar
När Gustav skriver **"Skriv en överlämning till Projektöversiktschatt."** ska du sammanställa:
1. Vad som har byggts eller ändrats.
2. Vilka filer som berörs.
3. Vilken GitHub-gren som används.
4. Vilken PR som berörs och dess status, om den är kontrollerad.
5. Vad som är färdigt.
6. Vad som återstår.
7. Eventuella konflikter eller beroenden till andra funktioner.
8. Om Supabase eller Vercel behöver ändras.
9. Nästa rekommenderade steg.
10. Vad Projektöversikten behöver uppdateras med.

Överlämningen ska kunna kopieras direkt till Projektöversiktschatten. Skilj på verifierade fakta, beslut och rekommendationer.

## 8. Projektets tre centrala dokument

| Dokument | Ansvarsområde |
|---|---|
| `PROJEKTOVERSIKT.md` | Aktuell status, PR, beslut och beroenden |
| `kom ihåg lista.md` | Funktionella önskemål och framtida utveckling |
| `GEMENSAMMA_PROJEKTINSTRUKTIONER.md` | Hur ChatGPT ska arbeta i projektet |

Håll dokumenten samstämmiga. Projektöversikten är den levande lägesbilden och ska uppdateras vid större milstolpar, nya PR:er, merges och viktiga beslut.

## 9. Grundregler för nya arbetschattar
- Starta chatten inne i projektet **Hemsida för spanska**.
- Använd vanlig Chat, inte Work.
- Ha i första hand en chatt per funktion eller större arbetsområde.
- Klistra in eller hänvisa till dessa gemensamma instruktioner.
- Läs aktuell projektöversikt innan utvecklingen börjar.
- Kontrollera befintlig kod innan något byggs på nytt.
- Återanvänd befintliga lösningar när det är möjligt.
- Lämna över arbetet när ett större arbetspass är klart.
- Arkivera arbetschatten när funktionen är färdig och sammanslagen.

## 10. Projektets viktigaste princip
**Vi bygger en gemensam lärplattform – inte en samling fristående spel.**

Alla nya funktioner ska bidra till helheten, återanvända befintliga resurser och fungera tillsammans med webbplatsens övriga delar.

Kvalitet, stabilitet och långsiktig utveckling är viktigare än att snabbt lägga till nya funktioner.

**Inga produktionsändringar eller sammanslagningar utan Gustavs uttryckliga godkännande.**

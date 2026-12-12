# Källkollen

Tolv inlägg att granska. Tryck på avsändare, datum och källa för att se vad de säger, och välj sedan: går det att lita på, borde du kolla vidare, eller är det troligen falskt? Tre nivåer med påhittade exempel.

![Källkollen](public/kort.png)

**Spela:** https://kallkollen.skolappar.org · **På Skolappar:** [skolappar.org/app/kallkollen](https://www.skolappar.org/app/kallkollen) · öppen källkod (MIT)

## Om appen

Källkollen tränar källkritik i samhällskunskap åk 4–6. Varje runda är ett inlägg som ser ut som något man möter i sociala medier, och eleven ska avgöra om det går att lita på. Tre rader – avsändare, datum och källa – går att trycka på: då förklaras vad just den uppgiften säger, till exempel att avsändaren är anonym, att inlägget är elva år gammalt eller att siffran inte har någon källa. Sedan väljer eleven ett av tre omdömen: går att lita på, kolla vidare eller troligen falsk.

Nivå 1 har tydliga varningstecken: en anonym avsändare, en vinst man aldrig varit med och tävlat om, en bild som är ”hittad på nätet”. Nivå 2 ser nästan trovärdigt ut: den som säljer glassen har testat glassen själv, ett gammalt inlägg om skolstängning dyker upp igen i en chatt, och ”9 av 10 barn” saknar källa. Nivå 3 blandar in ett inlägg som faktiskt går att lita på – ett meddelande från kommunens egen webbplats med datum och namngiven källa – så att eleven också lär sig att inte misstänka allt.

Rätt omdöme på första försöket ger en stjärna. Fel kostar inget: Kotten funderar, raden står kvar och eleven får en ny chans; efter två försök markeras rätt omdöme med en förklaring som säger vilket kriterium som avgjorde. Fyra inlägg per nivå, tre nivåer, tolv stjärnor. Frågan, förklaringarna och alla rader finns både skrivna och som färdiga mp3-filer, så appen fungerar med ljudet avstängt. Alla inlägg är påhittade exempel – inga verkliga personer, företag eller myndigheter förekommer. Metoden är de fyra källkritiska kriterierna äkthet, tid, beroende och tendens, och källan anges på startskärmen: Skolverket, Lgr22, och Internetstiftelsen, Källkritik. Ingen inloggning, inga annonser, inga länkar ut, inga personuppgifter.

## Läroplanen

Källkollen följer Lgr22 och tränar det här centrala innehållet:

- **Samhällskunskap, åk 4–6 – Granskning av samhällsfrågor:** Hur budskap, avsändare och syfte kan urskiljas och granskas med ett källkritiskt förhållningssätt i såväl digitala medier som i andra typer av källor som rör samhällsfrågor. (SH.4-6.6.2)

## Om Skolappar

Källkollen är en av apparna på [Skolappar](https://www.skolappar.org) – enkla pedagogiska appar som föräldrar bygger för att göra lärande tillgängligt för alla barn. Apparna följer svensk läroplan (Lgr22), är gratis att använda och är öppen källkod. Källkollen körs på [Shipholm](https://shipholm.com), som driftar appar på servrar i EU.

## Kör lokalt

Vanlig HTML, CSS och JavaScript utan byggsteg. Servera mappen med valfri webbserver:

```bash
cd public && python3 -m http.server 8080
```

Det finns också en `Dockerfile` för att köra appen i en container.

## Bygg en egen app

Koppla din AI-agent (Claude, ChatGPT, Cursor med flera) till `https://www.skolappar.org/mcp`. Agenten får byggguiden, färdiga startmallar, maskoten Kotten och kontrollerna, och den skickar in den färdiga appen för granskning.

Appen kan publiceras var som helst med en publik https-adress. [Shipholm](https://shipholm.com) är gjort för det: agenten publicerar i ett steg, varje push till `main` blir en ny version och appen körs i Europa.

## Licens

Koden är öppen källkod under MIT-licensen – se [LICENSE](LICENSE).

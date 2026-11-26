# Källkollen – koncept och testplan

**Mål (en sak):** eleven ska kunna avgöra om ett inlägg går att lita på genom att
granska avsändare, datum och källa.
**Målgrupp:** åk 4–6 (10–12 år). Läser korta texter; inget måste läsas högt för att spela.
**Kärnmekanik (touch först):** ett inlägg visas som ett kort. Tre rader (Avsändare,
Datum, Källa) går att trycka på – då förklaras vad just den uppgiften säger. Sedan
väljer eleven ett av tre omdömen: *Går att lita på · Kolla vidare · Troligen falsk*.
Rätt på första försöket ger en stjärna; fel kostar inget, andra felet visar rätt svar
med förklaring.
**Session:** 4 inlägg per nivå, 3 nivåer = 12 inlägg, ca 5 minuter.
**Belöning barnet kan berätta om:** 12 stjärnor och namnet på de tre kriterierna
(avsändare, tid, källa) – ”jag hittade den som sålde glassen själv”.
**Vad barnet lär:** att skilja äkthet, tid, beroende och tendens; att ett trovärdigt
utseende inte är samma sak som en trovärdig källa; att inte misstänka allt (nivå 3
har ett inlägg som faktiskt går att lita på).
**Lgr22:** SH.4-6.6.2 – ”Hur budskap, avsändare och syfte kan urskiljas och granskas
med ett källkritiskt förhållningssätt i såväl digitala medier som i andra typer av
källor som rör samhällsfrågor.”
**iPad:** två tryck per inlägg, 46 px rader och 54 px omdömen, allt ryms utan scroll.

## Testplan (mätbart)
1. `node verify.cjs`: 12 inlägg, 36 rader, alla med förklaring; alla tre omdömen
   används; inget radvärde avslöjar svaret; pålitligt inlägg har inget varningstecken.
2. 0 px scroll (båda axlarna) i 1024×768, 768×1024, 390×844, 1440×900 efter start.
3. Hela spelet spelat: 3 nivåer → ”Klart!”; felvägen prövad (1 fel = ny chans,
   2 fel = rätt svar + förklaring).
4. Röst: alla 72 datasträngar har mp3 (117 filer), faktiska mp3-anrop i webbläsaren.
5. Kortbild 1200×900 ur spelmoment.

## Validering (egen granskning, ingen andre agent tillgänglig i cron)
(a) Ett barn spelar frivilligt fem minuter: ja – korta inlägg, omedelbar dom, stjärnor.
(b) Verkligt kunskapskrav: ja, SH.4-6.6.2 är exakt budskap/avsändare/syfte.
(c) Teknisk risk: låg – statisk HTML/CSS/JS, data i en tabell, verify.cjs kontrollerar den.
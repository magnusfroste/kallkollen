# Inskick – Källkollen

**Titel:** Källkollen
**URL:** https://kallkollen.shipholm.dev/
**Kort beskrivning (max 500):** Tolv inlägg att granska. Tryck på avsändare, datum och källa för att se vad de säger, och välj sedan: går det att lita på, borde du kolla vidare, eller är det troligen falskt? Tre nivåer, påhittade exempel.
**Kategorier:** Samhälle · 3–6 · Öva · Alla enheter
**Lgr22:** SH.4-6.6.2
**Kortbild:** `public/kort.png` (1200×900, spelmoment: nivå 2, ett inlägg med de tre raderna och de tre omdömena)
**Status:** pending – granskningsjobbet godkänner.
**Metod/källa i appen:** de fyra källkritiska kriterierna äkthet, tid, beroende och tendens (Internetstiftelsen, Källkritik). Alla inlägg är påhittade exempel; inga verkliga personer, företag eller myndigheter förekommer.

## Testbevis
- `node verify.cjs`: 12 inlägg, 36 rader, alla med förklaring; alla tre omdömen används; inget radvärde avslöjar svaret; pålitligt inlägg (nivå 3) har inget varningstecken. 0 fel.
- Hela spelet spelat: 12 inlägg i tre nivåer → "Klart! Du granskade alla tolv inläggen".
- Felvägen prövad: 1 fel → "Nära! Titta en gång till", ingen stjärna förloras; 2 fel → rätt omdöme markeras och förklaringen visas.
- Äkta touch (`Input.dispatchTouchEvent`) på driftsatt URL: startknapp, rad och omdöme träffar rätt (`stars` 0→1, overlay "Rätt!").
- Röst: 117 mp3-filer (sv-SE-Sofie), alla 72 datasträngar täckta; faktiska `Audio`-anrop i webbläsaren (8 mp3-resurser under en kort session).
- 0 px scroll båda axlarna i 1024×768, 768×1024, 390×844, 1440×900 efter att startskärmen stängts.
- Rader 48 px, omdömen 56–64 px höga.
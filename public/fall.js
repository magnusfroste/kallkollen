/* Källkollen – tolv påhittade inlägg att granska.
   Varje inlägg har tre uppgifter att titta på (avsändare, datum, källa) och
   ett rätt svar bland tre omdömen. Alla inlägg är konstruerade exempel – inga
   verkliga personer, företag eller myndigheter förekommer i texten.
   Metoden är de fyra källkritiska kriterierna: äkthet, tid, beroende, tendens
   (Internetstiftelsen, "Källkritik"). */

window.FALL = {
  domar: ["Går att lita på", "Kolla vidare", "Troligen falsk"],

  nivaer: [
    [
      {
        rubrik: "CHOCKERANDE! Alla måste veta detta!!!",
        text: "Sprid vidare till alla du känner. Ingen får missa det här!",
        rader: [
          { namn: "Avsändare", varde: "anonym12345", svar: "Ingen vet vem som skriver. En anonym avsändare kan påstå nästan vad som helst." },
          { namn: "Datum", varde: "inget datum", svar: "Datumet saknas, så du kan inte veta om det gäller nu." },
          { namn: "Källa", varde: "ingen källa", svar: "Ingen källa anges. Det finns inget att kontrollera mot." }
        ],
        ratt: 0,
        dom: 2,
        forklaring: "Avsändaren är anonym och det finns ingen källa. Då kan du inte veta om det är sant – och orden i versaler och utropstecknen ska få dig att känna starkt i stället för att tänka."
      },
      {
        rubrik: "Skolan stänger i morgon",
        text: "En kompis kompis har hört det av någon som jobbar där.",
        rader: [
          { namn: "Avsändare", varde: "Ett konto som heter Skolsnack", svar: "Kontot är inte skolans eget – det är någon annan som skriver." },
          { namn: "Datum", varde: "i går", svar: "Datumet är nytt, så det handlar om nu. Men datumet säger inget om det är sant." },
          { namn: "Källa", varde: "”en kompis kompis har hört”", svar: "En källa som är ”någon som hört” går inte att fråga. Riktiga besked kommer från skolan själv." }
        ],
        ratt: 2,
        dom: 2,
        forklaring: "Informationen kommer från en källa som inte går att kontrollera: någon som hört av någon. Skolan egna sidor eller en vuxen på skolan kan svara på om det stämmer."
      },
      {
        rubrik: "Du har vunnit en ny telefon!",
        text: "Klicka på länken och fyll i ditt namn och din adress för att få priset.",
        rader: [
          { namn: "Avsändare", varde: "Priset AB", svar: "Namnet låter som ett företag, men det finns inget som visar att det är riktigt." },
          { namn: "Datum", varde: "i dag", svar: "Datumet är nytt – men det är också det enda som ser trovärdigt ut." },
          { namn: "Källa", varde: "ingen, bara en länk", svar: "Det finns ingen tävling att kontrollera – bara en länk som vill ha dina uppgifter." }
        ],
        ratt: 2,
        dom: 2,
        forklaring: "Ett pris du inte har varit med och tävlat om finns inte. Länken vill ha namn och adress – det är uppgifter du aldrig lämnar till någon du inte känner."
      },
      {
        rubrik: "Jättehaj fångad i Stockholms skärgård",
        text: "Bilden visar en haj som är längre än en buss.",
        rader: [
          { namn: "Avsändare", varde: "Fisknytt", svar: "Avsändaren säger sig vara en fisketidning, men ingen tidning visas någonstans." },
          { namn: "Datum", varde: "förra veckan", svar: "Datumet är nytt. Men en ny bild kan visa något som hände för länge sedan." },
          { namn: "Källa till bilden", varde: "”hittad på nätet”", svar: "Bilden har ingen källa. En bild kan vara lånad från en annan plats eller ändrad." }
        ],
        ratt: 2,
        dom: 2,
        forklaring: "En bild utan källa bevisar ingenting. Man kan söka på bilden och se var den kommer ifrån – ofta dyker samma bild upp på helt andra ställen, långt borta."
      }
    ],
    [
      {
        rubrik: "Bästa glassen i stan – testad av oss!",
        text: "Vi har testat tolv glassar och vår egen blev bäst i alla kategorier.",
        rader: [
          { namn: "Avsändare", varde: "Glasshuset", svar: "Glasshuset säljer själva glassen. Då är de inte en oberoende testare." },
          { namn: "Datum", varde: "i juni", svar: "Datumet är nytt och tydligt – det är inte problemet här." },
          { namn: "Källa", varde: "”vårt eget test”", svar: "Testet är gjort av den som säljer varan. Det är en källa, men en partisk sådan." }
        ],
        ratt: 0,
        dom: 1,
        forklaring: "Det här kallas beroende: den som berömmer varan tjänar pengar på den. Testet kan vara helt sant – men du behöver ett test från någon som inte säljer glassen."
      },
      {
        rubrik: "Forskare: läxor behövs inte",
        text: "En ny undersökning visar att läxor inte hjälper. Därför borde alla skolor sluta med dem.",
        rader: [
          { namn: "Avsändare", varde: "Studiehjälp AB", svar: "Företaget säljer hjälp med läxor. Då finns ett intresse i vilket svar de vill ha." },
          { namn: "Datum", varde: "i går", svar: "Datumet är nytt – det är inte där problemet sitter." },
          { namn: "Källa", varde: "”vår egen undersökning”", svar: "Undersökningen är gjord av företaget självt och går inte att läsa någon annanstans." }
        ],
        ratt: 0,
        dom: 1,
        forklaring: "Titta på syftet: ett företag som säljer läxhjälp har ett intresse av att säga att läxor inte behövs. En riktig forskningsrapport går att läsa i sin helhet och är gjord av någon utan varan att sälja."
      },
      {
        rubrik: "Skolan stänger på grund av snö",
        text: "Alla elever är lediga i morgon. Sprid vidare!",
        rader: [
          { namn: "Avsändare", varde: "En elev i klassen", svar: "En elev är en person, inte skolan. Hen kan ha hört fel." },
          { namn: "Datum", varde: "3 februari 2018", svar: "Inlägget är flera år gammalt. Det som hände då gäller inte i morgon." },
          { namn: "Källa", varde: "rektor har sagt det", svar: "Källan sägs vara rektorn – men det finns inget från rektorn själv." }
        ],
        ratt: 1,
        dom: 1,
        forklaring: "Det här är kriteriet tid: ett gammalt inlägg kan vara sant om då, men det säger ingenting om nu. Ett inlägg som dyker upp igen i en chatt är ofta gammalt."
      },
      {
        rubrik: "9 av 10 barn sover för lite",
        text: "Nästan alla barn i Sverige sover mindre än de borde. Det visar siffrorna.",
        rader: [
          { namn: "Avsändare", varde: "Sömnbloggen", svar: "En blogg är en persons egen sida. Personen kan tycka mycket utan att veta." },
          { namn: "Datum", varde: "i mars", svar: "Datumet finns och är nytt, men det gör inte siffran sann." },
          { namn: "Källa", varde: "”det visar siffrorna”", svar: "Ingen källa till siffrorna anges. Vem har mätt, och hur många barn?" }
        ],
        ratt: 2,
        dom: 1,
        forklaring: "En siffra utan källa går inte att kontrollera. ”9 av 10” låter exakt, men utan att veta vem som mätt och när är den bara ett påstående."
      }
    ],
    [
      {
        rubrik: "Vattnet i Björkby ska kokas",
        text: "Kommunens mätningar visar bakterier i dricksvattnet i norra delen. Koka vattnet innan du dricker det.",
        rader: [
          { namn: "Avsändare", varde: "Björkby kommun, på kommunens webbplats", svar: "Avsändaren är tydlig och går att kontakta. Det är ett gott tecken." },
          { namn: "Datum", varde: "i dag, 08.15", svar: "Datum och tid är med och är från i dag. Det gäller nu." },
          { namn: "Källa", varde: "kommunens egna vattenprover", svar: "Källan är namngiven: prover från kommunens eget laboratorium." }
        ],
        ratt: null,
        dom: 0,
        forklaring: "Här stämmer allt: avsändaren är tydlig, datumet är i dag och källan är namngiven. Ett meddelande från kommunens egen webbplats om kommunens eget vatten är just det man ska lita på."
      },
      {
        rubrik: "SMHI varnar för storm",
        text: "Klass 2-varning. Håll dig inne i morgon.",
        rader: [
          { namn: "Avsändare", varde: "en väderapp", svar: "Avsändaren är en app – den kan visa gamla varningar som ligger kvar." },
          { namn: "Datum", varde: "12 januari 2015", svar: "Varningen är elva år gammal. Den gäller inte i morgon." },
          { namn: "Källa", varde: "SMHI", svar: "Källan är SMHI, som är en riktig myndighet – men den här varningen är gammal." }
        ],
        ratt: 1,
        dom: 1,
        forklaring: "En riktig avsändare och en riktig källa räcker inte om texten är gammal. Väder gäller bara för sin egen dag – kontrollera datumet, och öppna SMHI direkt i stället för en bild någon skickat."
      },
      {
        rubrik: "Forskare har hittat ett nytt djur i sjön",
        text: "En bild på djuret sprids nu. Experter säger att det är en ny art.",
        rader: [
          { namn: "Avsändare", varde: "Nyfiken i naturen, enligt en delning", svar: "Avsändaren är en delning av en delning. Ingen redaktion står bakom." },
          { namn: "Datum", varde: "för två dagar sedan", svar: "Datumet är nytt, men nytt betyder inte sant." },
          { namn: "Källa", varde: "”experter säger”", svar: "Ingen expert är namngiven och ingen bildkälla anges. Då finns inget att kontrollera." }
        ],
        ratt: 2,
        dom: 1,
        forklaring: "”Experter säger” utan namn är ingen källa. Riktiga fynd beskrivs av forskare som går att läsa om – ofta på ett museums eller ett universitets egen sida."
      },
      {
        rubrik: "Läkaren tipsar: den här drycken botar förkylning",
        text: "Drick en flaska om dagen och du blir aldrig sjuk igen.",
        rader: [
          { namn: "Avsändare", varde: "hälsoboost24.se, som säljer drycken", svar: "Avsändaren säljer drycken. Det finns pengar i att du tror på den." },
          { namn: "Datum", varde: "i går", svar: "Datumet är nytt – det är inte där problemet sitter." },
          { namn: "Källa", varde: "”en läkare”", svar: "Läkaren har inget namn och ingen studie visas. Ett påstående om botemedel kräver en källa som går att läsa." }
        ],
        ratt: 0,
        dom: 2,
        forklaring: "Här finns både beroende och tendens: den som säljer drycken säger att den botar, och ingen källa visas. Inget man äter eller dricker botar alla förkylningar – sådana löften är ett tecken på att något inte stämmer."
      }
    ]
  ]
};
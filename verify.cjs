/* verify.cjs – kontrollerar fall.js utan webbläsare.
   Kör: node verify.cjs  */
const fs = require("fs");
const vm = require("vm");
const src = fs.readFileSync(__dirname + "/public/fall.js", "utf8");
const ctx = { window: {} };
vm.createContext(ctx);
vm.runInContext(src, ctx);
const F = ctx.window.FALL;

let fel = [];
const alla = [];
F.nivaer.forEach((niva, ni) => {
  if (niva.length !== 4) fel.push(`nivå ${ni + 1}: ${niva.length} fall, väntade 4`);
  niva.forEach((f, fi) => {
    const id = `nivå ${ni + 1} fall ${fi + 1}`;
    alla.push(f);
    if (!f.rubrik || f.rubrik.length < 4) fel.push(`${id}: rubrik saknas`);
    if (!f.text || f.text.length < 10) fel.push(`${id}: text saknas`);
    if (!Array.isArray(f.rader) || f.rader.length !== 3) fel.push(`${id}: väntade 3 rader`);
    const namn = f.rader.map(r => r.namn).join("|");
    const ok = ["Avsändare", "Datum", "Källa"].every((n, i) => f.rader[i].namn.startsWith(n));
    if (!ok) fel.push(`${id}: radnamnen är ${namn}`);
    f.rader.forEach(r => {
      if (!r.varde) fel.push(`${id}: ${r.namn} saknar värde`);
      if (!r.svar || r.svar.length < 20) fel.push(`${id}: ${r.namn} saknar förklaring`);
    });
    if (!(f.dom === 0 || f.dom === 1 || f.dom === 2)) fel.push(`${id}: omdöme ${f.dom} ogiltigt`);
    if (!f.forklaring || f.forklaring.length < 40) fel.push(`${id}: förklaring för kort`);
    if (f.ratt !== null && !(f.ratt >= 0 && f.ratt < 3)) fel.push(`${id}: ratt ${f.ratt} utanför 0–2`);
    // den rad som pekas ut som varningstecken måste ha en förklaring som inte säger att allt är bra
    if (f.ratt !== null) {
      const s = f.rader[f.ratt].svar;
      if (/inte problemet|inte där problemet|gott tecken|inte där/i.test(s)) fel.push(`${id}: varningsraden säger att den inte är problemet`);
    }
    // ett inlägg utan varningstecken måste vara det som går att lita på
    if (f.ratt === null && f.dom !== 0) fel.push(`${id}: inget varningstecken men omdömet är inte "går att lita på"`);
    if (f.dom === 0 && f.ratt !== null) fel.push(`${id}: pålitligt inlägg har ändå ett varningstecken`);
  });
});

// unika rubriker
const rubriker = alla.map(f => f.rubrik);
if (new Set(rubriker).size !== rubriker.length) fel.push("dubbla rubriker");
// alla tre omdömen ska förekomma, annars går det att svara utan att läsa
const domar = new Set(alla.map(f => f.dom));
if (domar.size !== 3) fel.push("alla tre omdömen används inte: " + [...domar]);
// ordet "varning" får inte finnas i radvärden (då avslöjas svaret)
alla.forEach(f => f.rader.forEach(r => { if (/varning/i.test(r.varde)) fel.push(`${f.rubrik}: radvärdet avslöjar svaret`); }));

console.log(`Kontrollerade ${alla.length} inlägg, ${alla.reduce((a, f) => a + f.rader.length, 0)} rader.`);
if (fel.length) { console.log("FEL:"); fel.forEach(f => console.log(" - " + f)); process.exit(1); }
console.log("0 fel");
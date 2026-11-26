/* Källkollen – går det att lita på?
   Statisk app, inga beroenden. Tränar Lgr22 SH.4-6.6.2:
   "Hur budskap, avsändare och syfte kan urskiljas och granskas med ett
   källkritiskt förhållningssätt i såväl digitala medier som i andra typer av
   källor som rör samhällsfrågor."

   Ett inlägg i taget: eleven kan trycka på avsändare, datum och källa för att
   få en förklaring, och väljer sedan ett av tre omdömen. Rätt på första
   försöket ger en stjärna. Alla inlägg är påhittade exempel. */
(function () {
  "use strict";

  var PER_NIVA = 4, ANTAL_NIVAER = 3;

  var startEl = document.getElementById("startskarm");
  var spelEl = document.getElementById("spel");
  var rubrikEl = document.getElementById("rubrik");
  var textEl = document.getElementById("text");
  var raderEl = document.getElementById("rader");
  var domarEl = document.getElementById("domar");
  var tipsEl = document.getElementById("tips");
  var fragaEl = document.getElementById("fraga");
  var prickarEl = document.getElementById("prickar");
  var stjarnorEl = document.getElementById("stjarnor");
  var kottenEl = document.getElementById("kotten");
  var overlay = document.getElementById("overlay");
  var ljudKnapp = document.getElementById("ljud");

  var S = {
    skarm: "start", niva: 1, lista: [], idx: 0, stjarnor: 0, nivaStjarnor: 0,
    fel: 0, oppnad: [], visaRatt: false, last: false, fro: (Date.now() % 100000) + 1
  };
  var ljudPa = true, ljudkontext = null;

  /* ---------------- Kotten: egen SVG, samma figur som i familjen ---------- */
  function kottenInner(uttryck) {
    var F = "#b07d4b", M = "#8a5f36", O = "#2b2118", mun, ogen = "", extra = "";
    if (uttryck === "hejar") mun = '<path d="M22 36 q8 8 16 0" fill="none" stroke="' + O + '" stroke-width="2.4" stroke-linecap="round"/>';
    else if (uttryck === "firar") {
      mun = '<path d="M21 34 q9 12 18 0" fill="#fff"/><path d="M21 34 q9 12 18 0" fill="none" stroke="' + O + '" stroke-width="2.4" stroke-linecap="round"/>';
      extra = '<path d="M10 12 l3 6M50 12 l-3 6M30 6 v5" stroke="#e8a33d" stroke-width="2.2" stroke-linecap="round" fill="none"/>';
    } else if (uttryck === "tanker") {
      mun = '<path d="M24 37 h11" stroke="' + O + '" stroke-width="2.4" stroke-linecap="round" fill="none"/>';
      ogen = '<circle cx="47" cy="22" r="4" fill="none" stroke="' + M + '" stroke-width="1.6" opacity=".5"/>';
    } else if (uttryck === "funderar") mun = '<path d="M22 38 q8 -6 16 0" fill="none" stroke="' + O + '" stroke-width="2.4" stroke-linecap="round"/>';
    else mun = '<path d="M22 34 q8 8 16 0" fill="none" stroke="' + O + '" stroke-width="2.4" stroke-linecap="round"/>';
    var oga = '<circle cx="23" cy="24" r="5.2" fill="#fff"/><circle cx="37" cy="24" r="5.2" fill="#fff"/>' +
      '<circle cx="24" cy="24.6" r="2.5" fill="' + O + '"/><circle cx="36" cy="24.6" r="2.5" fill="' + O + '"/>';
    return extra +
      '<path d="M30 6 q9 4 12 12 q9 12 4 24 q-4 12 -16 14 q-12 -2 -16 -14 q-5 -12 4 -24 q3 -8 12 -12z" fill="' + F + '"/>' +
      '<path d="M19 20 q11 -5 22 0M16 30 q14 -5 28 0M16 40 q14 -4 28 0" stroke="' + M + '" style="fill:none" stroke-width="1.7" opacity=".85" stroke-linecap="round"/>' +
      oga + ogen + mun;
  }
  function kottenSvg(uttryck, klass) {
    return '<svg class="' + (klass || "kotten-svg") + '" viewBox="0 0 60 60" aria-hidden="true">' + kottenInner(uttryck) + '</svg>';
  }
  function kottenByt(uttryck) { if (kottenEl) kottenEl.innerHTML = kottenSvg(uttryck); }

  /* ---------------- Ljud: mp3 först, talsyntes som reserv ----------------- */
  function ljud(frekvens, langd, typ) {
    if (!ljudPa) return;
    try {
      if (!ljudkontext) ljudkontext = new (window.AudioContext || window.webkitAudioContext)();
      var o = ljudkontext.createOscillator(), g = ljudkontext.createGain();
      o.type = typ || "sine"; o.frequency.value = frekvens;
      g.gain.value = 0.001; o.connect(g); g.connect(ljudkontext.destination);
      var t = ljudkontext.currentTime;
      g.gain.exponentialRampToValueAtTime(0.12, t + 0.01);
      g.gain.exponentialRampToValueAtTime(0.001, t + langd);
      o.start(t); o.stop(t + langd + 0.02);
    } catch (e) { }
  }
  function sag(text) {
    if (!ljudPa || !text) return;
    try {
      if (window.__rost) { var a = window.__rost(text); if (a) return; }
      if ("speechSynthesis" in window) {
        var u = new SpeechSynthesisUtterance(text);
        u.lang = "sv-SE"; u.rate = 0.96; u.volume = 0.9;
        window.speechSynthesis.cancel(); window.speechSynthesis.speak(u);
      }
    } catch (e) { }
  }
  function tysta() { try { window.__rostStopp && window.__rostStopp(); } catch (e) { } try { window.speechSynthesis && window.speechSynthesis.cancel(); } catch (e) { } }
  function spar(namn, varde) { try { if (window.skolappar && window.skolappar.event) window.skolappar.event(namn, varde); } catch (e) { } }

  /* ---------------- Fast tal (blir mp3-filer) ----------------------------- */
  var NIVA_ROST = {
    1: "Nivå ett. Titta på avsändare, datum och källa. Går det att lita på?",
    2: "Nivå två. Nu ser det nästan trovärdigt ut. Går det att lita på?",
    3: "Nivå tre. En del går faktiskt att lita på. Går det att lita på?"
  };
  var NIVA_KLAR_ROST = { 1: "Nivå ett klar! Nu blir det svårare att se.", 2: "Nivå två klar! Nu blandas riktiga och falska." };
  var SLUT_ROST = "Alla inlägg granskade! Du är en riktig källgranskare.";
  var TIPS_START = "Titta på avsändare, datum och källa. Tryck på en rad om du vill veta mer.";
  var RATT_ROST = "Precis!";
  var NARA_ROST = "Nära! Titta en gång till på raderna.";
  var FEL_ROST = "Inte riktigt. Nu visar jag rätt svar.";

  /* ---------------- Spelet ------------------------------------------------ */
  function blanda(a, fro) {
    var x = fro || 1, b = a.slice();
    for (var i = b.length - 1; i > 0; i--) {
      x = (x * 1103515245 + 12345) % 2147483648;
      var j = x % (i + 1), t = b[i]; b[i] = b[j]; b[j] = t;
    }
    return b;
  }

  function startaNiva(n) {
    S.niva = n;
    S.lista = blanda(window.FALL.nivaer[n - 1], S.fro + n * 977);
    S.idx = 0; S.nivaStjarnor = 0; S.fel = 0; S.visaRatt = false; S.oppnad = [];
    S.skarm = "spel";
    startEl.hidden = true; spelEl.hidden = false; overlay.hidden = true;
    kottenByt("glad");
    rita();
    fragaEl.textContent = (n === 1 ? "Vad borde du kolla extra noga?" : n === 2 ? "Vad borde du kolla extra noga?" : "Går det att lita på?");
    sag(NIVA_ROST[n] || NIVA_ROST[1]);
    spar("level", n);
    spar("round_start", n);
  }

  function aktuell() { return S.lista[S.idx]; }
  function domar() { return window.FALL.domar; }

  function rita() {
    var u = aktuell();
    if (!u) return;
    rubrikEl.textContent = u.rubrik;
    textEl.textContent = u.text;

    var h = "", i;
    for (i = 0; i < u.rader.length; i++) {
      h += '<button class="rad" data-i="' + i + '" aria-label="' + u.rader[i].namn + ': ' + u.rader[i].varde + '">' +
        '<span class="r-namn">' + u.rader[i].namn + '</span><span class="r-varde">' + u.rader[i].varde + '</span></button>';
    }
    raderEl.innerHTML = h;
    var kn = raderEl.querySelectorAll("button.rad");
    for (i = 0; i < kn.length; i++) {
      (function (k, nr) { k.addEventListener("click", function () { oppnaRad(nr); }); })(kn[i], i);
      if (S.oppnad[i]) kn[i].classList.add("oppnad");
    }
    if (S.visaRatt && u.ratt !== null && kn[u.ratt]) kn[u.ratt].classList.add("oppnad");

    var d = domar(), dh = "";
    for (i = 0; i < d.length; i++) {
      dh += '<button class="dom" data-d="' + i + '" aria-label="' + d[i] + '">' + d[i] + '</button>';
    }
    domarEl.innerHTML = dh;
    var dk = domarEl.querySelectorAll("button.dom");
    for (i = 0; i < dk.length; i++) {
      (function (k, nr) {
        k.addEventListener("click", function () { dom(nr); });
        if (S.visaRatt) {
          if (nr === u.dom) k.classList.add("ratt");
          k.disabled = true;
        }
      })(dk[i], i);
    }
    ritaPrickar();
    ritaStjarnor();
  }

  function oppnaRad(i) {
    var u = aktuell();
    if (!u || S.visaRatt) return;
    S.oppnad[i] = true;
    var r = u.rader[i], kn = raderEl.querySelectorAll("button.rad")[i];
    if (kn) kn.classList.add("oppnad");
    tipsEl.textContent = r.svar;
    sag(r.svar);
    if (u.ratt !== null && i === u.ratt) { kottenByt("hejar"); ljud(520, 0.1); }
    spar("hint");
  }

  function dom(nr) {
    var u = aktuell();
    if (!u || S.visaRatt) return;
    if (nr === u.dom) {
      var forsta = S.fel === 0;
      if (forsta) { S.stjarnor++; S.nivaStjarnor++; }
      S.visaRatt = true;
      kottenByt("firar");
      ljud(660, 0.12); setTimeout(function () { ljud(880, 0.16); }, 130);
      rita();
      sag(RATT_ROST);
      S.idx++;
      spar("round_done", Math.round((S.idx / PER_NIVA) * 100));
      visaOverlay("firar", forsta ? "Rätt!" : "Rätt till slut!", u.forklaring, S.idx >= PER_NIVA ? "Fortsätt" : "Nästa inlägg", function () {
        if (S.idx >= PER_NIVA) nivaKlar(); else nasta();
      });
      setTimeout(function () { sag(u.forklaring); }, 700);
    } else {
      S.fel++;
      var k = domarEl.querySelectorAll("button.dom")[nr];
      if (k) k.classList.add("fel");
      kottenByt(S.fel >= 2 ? "tanker" : "funderar");
      ljud(210, 0.16, "triangle");
      if (S.fel >= 2) {
        S.visaRatt = true;
        rita();
        sag(FEL_ROST);
        S.idx++;
        spar("round_done", Math.round((S.idx / PER_NIVA) * 100));
        visaOverlay("funderar", "Rätt svar: " + domar()[u.dom], u.forklaring, S.idx >= PER_NIVA ? "Fortsätt" : "Nästa inlägg", function () {
          if (S.idx >= PER_NIVA) nivaKlar(); else nasta();
        });
        setTimeout(function () { sag(u.forklaring); }, 700);
      } else {
        tipsEl.textContent = "Nära! Titta en gång till på avsändare, datum och källa.";
        sag(NARA_ROST);
        setTimeout(function () { if (!S.visaRatt) { var b = domarEl.querySelectorAll("button.dom")[nr]; if (b) b.classList.remove("fel"); } }, 400);
      }
    }
  }

  function nasta() {
    S.fel = 0; S.visaRatt = false; S.oppnad = [];
    kottenByt("glad");
    tipsEl.textContent = TIPS_START;
    rita();
  }

  function nivaKlar() {
    if (S.niva < ANTAL_NIVAER) {
      visaOverlay("firar", "Nivå " + S.niva + " klar!", S.nivaStjarnor + " av " + PER_NIVA + " stjärnor. Nu blir det svårare.", "Nästa nivå", function () {
        startaNiva(S.niva + 1);
      });
      sag(NIVA_KLAR_ROST[S.niva] || NIVA_KLAR_ROST[1]);
    } else {
      S.last = true;
      visaOverlay("firar", "Klart!", "Du granskade alla tolv inläggen och fick " + S.stjarnor + " stjärnor. Visa dem hemma!", "Spela igen", function () {
        S.fro = (Date.now() % 100000) + 1; S.stjarnor = 0; startaNiva(1);
      });
      sag(SLUT_ROST);
      spar("round_done", 100);
    }
  }

  function visaOverlay(uttryck, titel, text, knapptext, fn) {
    overlay.hidden = false;
    document.getElementById("ov-bild").innerHTML = kottenSvg(uttryck, "kotten-stor");
    document.getElementById("ov-titel").textContent = titel;
    document.getElementById("ov-text").textContent = text;
    var b = document.getElementById("ov-nasta");
    b.textContent = knapptext;
    b.onclick = function () { overlay.hidden = true; fn(); };
    var om = document.getElementById("ov-om");
    om.hidden = !S.last;
    om.onclick = function () { overlay.hidden = true; S.stjarnor = 0; S.fro = (Date.now() % 100000) + 1; startaNiva(1); };
    b.focus && b.focus();
  }

  function ritaPrickar() {
    var h = "", i;
    for (i = 0; i < PER_NIVA; i++) h += '<i class="' + (i < S.idx ? "klar" : i === S.idx ? "nu" : "") + '"></i>';
    prickarEl.innerHTML = h;
  }
  function ritaStjarnor() {
    stjarnorEl.innerHTML = '<span class="stjarna-ikon" aria-hidden="true">★</span><span class="stjarna-tal">' + S.stjarnor + "</span>";
  }

  /* ---------------- Kontroller ------------------------------------------- */
  var ljudIkoner = {
    pa: '<path d="M4 9h3l4-3v12l-4-3H4z"/><path d="M15 8a5 5 0 0 1 0 8M17.5 5.5a8.5 8.5 0 0 1 0 13" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>',
    av: '<path d="M4 9h3l4-3v12l-4-3H4z"/><path d="M15 9l6 6M21 9l-6 6" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/>'
  };
  function ritaLjud() { document.getElementById("ljudikon").innerHTML = ljudPa ? ljudIkoner.pa : ljudIkoner.av; }
  ljudKnapp.addEventListener("click", function () {
    ljudPa = !ljudPa;
    if (!ljudPa) tysta();
    ritaLjud();
    if (!ljudPa) spar("sound_off");
  });
  document.getElementById("hjalp").addEventListener("click", function () {
    var u = aktuell();
    if (!u) return;
    sag(u.rubrik + ". " + u.text + " " + TIPS_START);
    spar("hint");
  });

  document.getElementById("spela").addEventListener("click", function () {
    try {
      if (!ljudkontext) ljudkontext = new (window.AudioContext || window.webkitAudioContext)();
      if (ljudkontext.state === "suspended") ljudkontext.resume();
      if (window.__rostStart) window.__rostStart();
    } catch (e) { }
    startaNiva(1);
  });

  ritaLjud();
  kottenByt("glad");
  tipsEl.textContent = TIPS_START;

  /* Test- och granskningshandtag */
  window.__game = {
    S: S, startaNiva: startaNiva, dom: dom, oppnaRad: oppnaRad, rita: rita, aktuell: aktuell,
    allaFall: function () { return window.FALL.nivaer.reduce(function (a, b) { return a.concat(b); }, []); }
  };
})();
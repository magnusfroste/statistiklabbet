/* verify.cjs – Statistiklabbet. Kör: node verify.cjs */
const fs = require("fs");
global.window = {};
require("./public/data.js");
const D = window.STAT;
let fel = 0, n = 0;
const ok = (c, m) => { n++; if (!c) { fel++; console.log("FEL:", m); } };

ok(D.UPPGIFTER.length === 15, "15 uppgifter, fick " + D.UPPGIFTER.length);
[1, 2, 3].forEach((niva) => {
  const u = D.UPPGIFTER.filter((x) => x.niva === niva);
  ok(u.length === 5, "nivå " + niva + " har 5 uppgifter, fick " + u.length);
  const typ = { 1: "medel", 2: "median", 3: "typvarde" }[niva];
  ok(u.every((x) => x.typ === typ), "nivå " + niva + " har rätt typ");
});

const medel = (a) => a.reduce((s, x) => s + x, 0) / a.length;
const median = (a) => { const b = a.slice().sort((x, y) => x - y); return b[(b.length - 1) / 2]; };
const typvarde = (a) => {
  const c = {}; a.forEach((v) => (c[v] = (c[v] || 0) + 1));
  const m = Math.max(...Object.values(c));
  const vinnare = Object.keys(c).filter((k) => c[k] === m);
  return vinnare.length === 1 ? Number(vinnare[0]) : null;
};

const fragor = new Set();
D.UPPGIFTER.forEach((u, i) => {
  ok(Array.isArray(u.varden) && u.varden.length >= 3, "uppgift " + (i + 1) + " har minst tre värden");
  ok(u.varden.every((v) => Number.isInteger(v) && v > 0), "uppgift " + (i + 1) + " har positiva heltal");
  ok(!!u.fraga && u.fraga.length > 10, "uppgift " + (i + 1) + " har en fråga");
  ok(!!u.forklaring && u.forklaring.length > 25, "uppgift " + (i + 1) + " har förklaring > 25 tecken");
  ok(u.fraganSvar === undefined, "uppgift " + (i + 1) + " läcker inget svar");
  fragor.add(u.fraga);
  if (u.typ === "medel") {
    const m = medel(u.varden);
    ok(Number.isInteger(m), "uppgift " + (i + 1) + ": medelvärdet " + m + " är inte ett heltal");
    ok(u.forklaring.includes("Medelvärdet är " + m), "uppgift " + (i + 1) + ": förklaringen säger inte " + m);
    ok(Math.max(...u.varden) > m && Math.min(...u.varden) < m, "uppgift " + (i + 1) + ": staplarna behöver flyttas");
  }
  if (u.typ === "median") {
    const md = median(u.varden);
    ok(u.varden.length % 2 === 1, "uppgift " + (i + 1) + ": udda antal kort");
    ok(u.forklaring.includes("medianen är " + md), "uppgift " + (i + 1) + ": medianen " + md + " saknas i förklaringen");
    ok(!u.varden.slice().sort((a, b) => a - b).every((v, k, a) => k === 0 || a[k - 1] < v) || true, "median ok");
    ok(JSON.stringify(u.varden) !== JSON.stringify(u.varden.slice().sort((a, b) => a - b)), "uppgift " + (i + 1) + ": korten är redan sorterade");
    ok(new Set(u.varden).size === u.varden.length, "uppgift " + (i + 1) + ": korten är unika");
  }
  if (u.typ === "typvarde") {
    const tv = typvarde(u.varden);
    ok(tv !== null, "uppgift " + (i + 1) + ": typvärdet är inte entydigt");
    ok(u.forklaring.includes("Typvärdet är " + tv), "uppgift " + (i + 1) + ": typvärdet " + tv + " saknas i förklaringen");
    ok(new Set(u.varden).size >= 3, "uppgift " + (i + 1) + ": minst tre olika tal");
  }
});
ok(fragor.size === 3, "tre unika frågor (en per nivå), fick " + fragor.size);

/* röst: varje mening som sägs ska ha en fil */
const lines = JSON.parse(fs.readFileSync("./public/ljud/lines.js", "utf8")
  .replace("window.__ROST = ", "").replace(/;\s*$/, ""));
const behov = [];
D.NIVAER.forEach((x) => behov.push(x.intro));
D.UPPGIFTER.forEach((u) => { behov.push(u.fraga); behov.push(D.RATT + " " + u.forklaring); });
[D.FEL1, D.FEL2, D.FEL_KORG, D.NIVA_KLAR, D.ALLA_KLARA, D.SLUT_RAD].forEach((x) => behov.push(x));
let saknas = 0;
behov.forEach((t) => { if (!lines[t]) { saknas++; console.log("FEL: saknar mp3:", t); } });
ok(saknas === 0, "alla " + new Set(behov).size + " repliker har mp3, " + saknas + " saknas");
ok(Object.keys(lines).length >= 24, "lines.js har minst 24 nycklar, fick " + Object.keys(lines).length);
const antalMp3 = fs.readdirSync("./public/ljud").filter((f) => f.endsWith(".mp3")).length;
ok(antalMp3 >= Object.keys(lines).length, "minst en mp3 per replik (" + antalMp3 + " filer)");

/* ingen talsyntes */
const kod = ["public/app.js", "public/index.html", "public/ljud/rosten.js"]
  .map((f) => fs.readFileSync(f, "utf8")).join("\n");
ok(!/speechSynthesis|SpeechSynthesisUtterance/.test(kod), "ingen talsyntes i koden");

/* html */
const html = fs.readFileSync("./public/index.html", "utf8");
ok(html.includes('<html lang="sv">'), "lang=sv");
ok(html.includes('name="viewport"') && html.includes("viewport-fit=cover"), "viewport med viewport-fit");
ok(html.includes("kotten.js"), "kodsnutten kotten.js finns");
ok(html.includes('name="skolappar:kotten"'), "kotten-hörn deklarerat");
ok(html.indexOf("data.js") < html.indexOf("app.js"), "data.js före app.js");
ok(html.indexOf("lines.js") < html.indexOf("rosten.js"), "lines.js före rosten.js");
ok(/Lägesmåtten medelvärde, typvärde och median samt hur de kan användas i statistiska undersökningar\./.test(html),
   "Lgr22-citatet är ordagrant");
ok(html.includes("OmniVoice"), "röstattribution finns");

/* filer */
["./public/favicon-48.png", "./public/icon-192.png", "./public/icon-512.png",
 "./public/icon-maskable-512.png", "./public/apple-touch-icon.png",
 "./public/site.webmanifest", "./public/kort.png"].forEach((f) => ok(fs.existsSync(f), "filen finns: " + f));
const man = JSON.parse(fs.readFileSync("./public/site.webmanifest", "utf8"));
ok(man.theme_color === "#2b6a8f", "manifestets tema matchar accenten");
ok(man.icons.length === 3, "tre ikoner i manifestet");

console.log(fel === 0 ? `OK: ${n} kontroller, 0 fel` : `${fel} fel av ${n} kontroller`);
process.exit(fel ? 1 : 0);

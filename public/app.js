/* app.js – Statistiklabbet */
(function () {
  const D = window.STAT;
  const S = { niva: 1, idx: 0, stjarnor: 0, svarad: false, vald: null, fel: 0, ljud: true, rundor: [] };
  const $ = (id) => document.getElementById(id);

  const elFraga = $("fragrad"), elScen = $("scen"), elForklaring = $("forklaring"),
        elNasta = $("nasta"), elHudNiva = $("hudniva"), elHudUpg = $("hudupg"),
        elHudStjarnor = $("hudstjarnor"), elLjud = $("ljudknapp");

  function handelse(namn, varde) {
    try { if (window.skolappar && window.skolappar.event) window.skolappar.event(namn, varde); } catch (e) {}
  }

  function sag(text) {
    if (!S.ljud || !text) return;
    if (window.__rost) window.__rost(text);
    else console.warn("saknar mp3:", text);
  }

  function nivaUppgifter(n) { return D.UPPGIFTER.filter((u) => u.niva === n); }
  function nu() { return S.rundor[S.idx]; }

  function hud() {
    elHudNiva.textContent = "Nivå " + S.niva;
    elHudUpg.textContent = (S.idx + 1) + "/" + S.rundor.length;
    elHudStjarnor.textContent = S.stjarnor + " ★";
  }

  /* ---------- rita en uppgift ---------- */
  function rita() {
    const u = nu();
    S.svarad = false; S.vald = null; S.fel = 0;
    elFraga.textContent = u.fraga;
    elForklaring.hidden = true;
    elNasta.hidden = true;
    elScen.innerHTML = "";
    elScen.className = "scen";
    if (u.typ === "median") elScen.classList.add("kort-scen");

    if (u.typ === "medel") ritaStaplar(u.varden.slice());
    else if (u.typ === "median") ritaKort(u.varden.slice());
    else ritaTypvarde(u.varden.slice());

    hud();
    handelse("round_start");
    setTimeout(() => sag(u.fraga), 500);
  }

  function ritaStaplar(varden) {
    S.staplar = varden;
    const max = Math.max(...varden, medel(varden));
    const h = Math.min(420, Math.floor((elScen.clientHeight || 360) * 0.86 / max));
    elScen.style.setProperty("--enh", Math.max(12, h) + "px");
    varden.forEach((v, i) => {
      const b = document.createElement("button");
      b.className = "stapel";
      b.dataset.i = i;
      b.setAttribute("aria-label", "Stapel med " + v + " klossar");
      for (let k = 0; k < v; k++) {
        const c = document.createElement("span");
        c.className = "kloss" + (S.svarad ? " topp" : "");
        b.appendChild(c);
      }
      const t = document.createElement("span");
      t.className = "tal";
      t.textContent = v;
      b.appendChild(t);
      if (S.svarad) b.classList.add("hela");
      if (S.vald === i) b.classList.add("vald");
      b.addEventListener("click", () => tryckStapel(i));
      elScen.appendChild(b);
    });
  }

  function medel(a) { return Math.round(a.reduce((s, x) => s + x, 0) / a.length); }
  function lika(a) { return a.every((x) => x === a[0]); }

  function tryckStapel(i) {
    if (S.svarad) return;
    const v = S.staplar;
    if (S.vald === null) { S.vald = i; ritaStaplar(v); return; }
    if (S.vald === i) { S.vald = null; ritaStaplar(v); return; }
    const fran = S.vald, till = i;
    S.vald = null;
    if (v[fran] > v[till]) {
      v[fran]--; v[till]++;
      ritaStaplar(v);
      if (lika(v)) klar();
    } else {
      sag(D.FEL_KORG);
      ritaStaplar(v);
    }
  }

  function ritaKort(kort) {
    S.kort = kort;
    kort.forEach((v, i) => {
      const b = document.createElement("button");
      b.className = "kort";
      b.dataset.i = i;
      b.textContent = v;
      b.setAttribute("aria-label", "Kort med talet " + v);
      if (S.vald === i) b.classList.add("vald");
      if (S.svarad && i === (kort.length - 1) / 2) b.classList.add("mitten");
      b.addEventListener("click", () => tryckKort(i));
      elScen.appendChild(b);
    });
  }

  function sorterad(a) { return a.every((x, i) => i === 0 || a[i - 1] <= x); }

  function tryckKort(i) {
    if (S.svarad) return;
    if (S.vald === null) { S.vald = i; ritaKort(S.kort); return; }
    if (S.vald === i) { S.vald = null; ritaKort(S.kort); return; }
    const a = S.kort, j = S.vald;
    const t = a[i]; a[i] = a[j]; a[j] = t;
    S.vald = null;
    ritaKort(a);
    if (sorterad(a)) klar();
  }

  function ritaTypvarde(varden) {
    const antal = {};
    varden.forEach((v) => (antal[v] = (antal[v] || 0) + 1));
    S.antal = antal;
    S.maxAntal = Math.max(...Object.values(antal));
    const talen = Object.keys(antal).map(Number).sort((a, b) => a - b);
    const h = Math.min(300, Math.floor((elScen.clientHeight || 360) * 0.72 / S.maxAntal));
    elScen.style.setProperty("--enh", Math.max(16, h) + "px");
    talen.forEach((v) => {
      const b = document.createElement("button");
      b.className = "stapel";
      b.dataset.tal = v;
      b.setAttribute("aria-label", "Talet " + v + " förekommer " + antal[v] + " gånger");
      for (let k = 0; k < antal[v]; k++) {
        const c = document.createElement("span");
        c.className = "kloss" + (S.svarad ? " topp" : "");
        b.appendChild(c);
      }
      const t = document.createElement("span");
      t.className = "tal";
      t.textContent = v;
      b.appendChild(t);
      if (S.svarad && antal[v] === S.maxAntal) b.classList.add("hela");
      b.addEventListener("click", () => tryckTypvarde(v));
      elScen.appendChild(b);
    });
  }

  function tryckTypvarde(v) {
    if (S.svarad) return;
    if (S.antal[v] === S.maxAntal) { S.svarad = true; ritaTypvarde(nu().varden.slice()); klar(); return; }
    S.fel++;
    handelse("hint");
    sag(S.fel >= 2 ? D.FEL2 : D.FEL1);
    if (S.fel >= 2) {
      elScen.querySelectorAll(".stapel").forEach((b) => {
        if (S.antal[b.dataset.tal] === S.maxAntal) b.classList.add("puls");
      });
    }
  }

  /* ---------- klart ---------- */
  function klar() {
    if (S.svarad && S.klarad) return;
    S.klarad = true;
    S.svarad = true;
    S.stjarnor++;
    const u = nu();
    if (u.typ === "medel") ritaStaplar(S.staplar.slice());
    else if (u.typ === "median") ritaKort(S.kort.slice());
    elForklaring.textContent = u.forklaring;
    elForklaring.hidden = false;
    elNasta.hidden = false;
    hud();
    handelse("round_done", Math.round((S.idx + 1) / S.rundor.length * 100));
    setTimeout(() => sag(D.RATT + " " + u.forklaring), 250);
  }

  /* ---------- flöde ---------- */
  function startaNiva(n) {
    S.niva = n;
    S.rundor = nivaUppgifter(n);
    S.idx = 0;
    S.klarad = false;
    $("startskarm").hidden = true;
    $("nivaklar").hidden = true;
    $("slutskarm").hidden = true;
    $("spela").hidden = false;
    rita();
    handelse("level", n);
    sag(D.NIVAER[n - 1].intro);
  }

  elNasta.addEventListener("click", () => {
    S.klarad = false;
    S.idx++;
    if (S.idx < S.rundor.length) { rita(); return; }
    if (S.niva < 3) {
      const iNiva = D.UPPGIFTER.filter((u) => u.niva === S.niva).length;
      $("niva-titel").textContent = "Nivå " + S.niva + " är klar!";
      $("niva-stjarnor").textContent = iNiva + " av " + iNiva + " stjärnor";
      $("spela").hidden = true;
      $("nivaklar").hidden = false;
      sag(D.NIVA_KLAR);
    } else {
      $("spela").hidden = true;
      $("slutskarm").hidden = false;
      $("slut-stjarnor").textContent = "★ " + S.stjarnor + " av " + D.UPPGIFTER.length;
      $("slut-rad").textContent = D.SLUT_RAD;
      sag(D.ALLA_KLARA + " " + D.SLUT_RAD);
    }
  });

  $("niva-vidare").addEventListener("click", () => startaNiva(S.niva + 1));
  $("spela-igen").addEventListener("click", () => { S.stjarnor = 0; startaNiva(1); });
  document.querySelector("#startskarm .play").addEventListener("click", () => startaNiva(1));

  elLjud.addEventListener("click", () => {
    S.ljud = !S.ljud;
    elLjud.textContent = S.ljud ? "🔊" : "🔇";
    elLjud.setAttribute("aria-label", S.ljud ? "Stäng av ljud" : "Sätt på ljud");
    if (!S.ljud && window.__rostStopp) window.__rostStopp();
    if (!S.ljud) handelse("sound_off");
  });

  window.__stat = { S, startaNiva, rita, tryckStapel, tryckKort, tryckTypvarde, klar };
})();

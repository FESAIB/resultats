/* Web de resultats FESAIB — llegeix data/*.json generats per les apps */
(function () {
  "use strict";

  // ------------------------------------------------------------------ Textos
  const T = {
    ca: {
      titol: "Resultats i classificacions", inici: "Inici", basquet: "Bàsquet", atletisme: "Atletisme", natacio: "Natació",
      petanca: "Petanca", boccia: "Boccia", proxim: "Pròximament",
      proximText: "Aviat podreu consultar aquí els calendaris, resultats i classificacions de {esport}.",
      darrersDe: "Darrers resultats", esportista: "Esportista", pe: "PE", partides: "Partides", pgEq: "G", peEq: "E", ppEq: "P", tf: "TF", tc: "TC",
      parcials: "Parcials", desempat: "Desempat", empat: "Empat",
      llegPetEquips: "PJ enfrontaments jugats · Partides: individual, dupleta i tripleta (G guanyades, E empatades, P perdudes) · TF/TC tants a favor i en contra. Cada partida: victòria 3 punts, empat 1. Empat a punts: enfrontament directe, diferència de tants i tants a favor.",
      llegPet: "PJ jugats · PG guanyats · PE empatats · PP perduts · TF/TC tants a favor i en contra. Victòria 3 punts, empat 1. Empat a punts: enfrontament directe, diferència de tants i tants a favor.",
      llegVict: "PJ jugats · PG guanyats · PP perduts · PF/PC punts a favor i en contra. Ordre: victòries, diferència i punts a favor.",
      mods: { equipos: "Per equips (individual, dupleta i tripleta)", individual: "Individual", duo: "Dupleta", trio: "Tripleta" },
      intro: "Resultats, calendaris i classificacions de les competicions de la Federació d'Esports Adaptats de les Illes Balears.",
      temporada: "Temporada", anteriors: "Temporades anteriors", veureTot: "Veure totes", veureTots: "Veure tots els partits", sense: "Encara no hi ha competicions publicades.",
      propers: "Propers partits", darrers: "Darrers resultats de bàsquet", darreresJornades: "Darreres jornades",
      classificacio: "Classificació", partits: "Partits", eliminatories: "Eliminatòries", anotadors: "Màxims anotadors",
      individual: "Individual", clubs: "Clubs", resultats: "Resultats per jornada",
      pos: "Pos.", equip: "Equip", pj: "PJ", pg: "PG", pp: "PP", pf: "PF", pc: "PC", dif: "Dif.", punts: "Punts",
      llegBasquet: "PJ jugats · PG guanyats · PP perduts · PF punts a favor · PC punts en contra. Victòria 2 punts, derrota 1.",
      jornada: "Jornada", grup: "Grup", pista: "Pista", pendent: "Pendent de data", perJugar: "Per jugar",
      nom: "Nom", jugador: "Jugador/a", mitjana: "Mitjana", total: "Total", ordenarMitjana: "Per mitjana", ordenarTotal: "Per punts totals",
      categoria: "Cat.", classe: "Classe", club: "Club", marca: "Marca", ptsClub: "Pts club", ptsMulti: "Punts",
      femeni: "Femení", masculi: "Masculí", general: "General (Sub17 a Màster)", cerca: "Cerca nom o club…",
      campio: "Campió", sense_res: "No hi ha resultats amb aquest filtre.", llegIndiv: "Suma dels punts multiclasse de totes les proves de totes les jornades. La general inclou Sub17, Sub21, Sènior i Màster.",
      llegClubs: "Suma dels punts de club de cada jornada.", proves: "proves", participants: "participants",
      actualitzat: "Darrera actualització", jornades: "jornades", jornada1: "jornada", competicions: "competicions",
      fases: { cuartos: "Quarts de final", semifinal: "Semifinals", final: "Final", octavos: "Vuitens de final", eliminatoria: "Eliminatòria", tercer: "3r i 4t lloc" },
      sexes: { Femenino: "Femení", Masculino: "Masculí" },
      cats: { "Máster +35": "Màster +35", Senior: "Sènior" },
      locale: "ca-ES", fora: "No s'han pogut carregar les dades.",
    },
    es: {
      titol: "Resultados y clasificaciones", inici: "Inicio", basquet: "Baloncesto", atletisme: "Atletismo", natacio: "Natación",
      petanca: "Petanca", boccia: "Boccia", proxim: "Próximamente",
      proximText: "Muy pronto podréis consultar aquí los calendarios, resultados y clasificaciones de {esport}.",
      darrersDe: "Últimos resultados", esportista: "Deportista", pe: "PE", partides: "Partidas", pgEq: "G", peEq: "E", ppEq: "P", tf: "TF", tc: "TC",
      parcials: "Parciales", desempat: "Desempate", empat: "Empate",
      llegPetEquips: "PJ enfrentamientos jugados · Partidas: individual, dúo y trío (G ganadas, E empatadas, P perdidas) · TF/TC tantos a favor y en contra. Cada partida: victoria 3 puntos, empate 1. Empate a puntos: enfrentamiento directo, diferencia de tantos y tantos a favor.",
      llegPet: "PJ jugados · PG ganados · PE empatados · PP perdidos · TF/TC tantos a favor y en contra. Victoria 3 puntos, empate 1. Empate a puntos: enfrentamiento directo, diferencia de tantos y tantos a favor.",
      llegVict: "PJ jugados · PG ganados · PP perdidos · PF/PC puntos a favor y en contra. Orden: victorias, diferencia y puntos a favor.",
      mods: { equipos: "Por equipos (individual, dúo y trío)", individual: "Individual", duo: "Dúo", trio: "Trío" },
      intro: "Resultados, calendarios y clasificaciones de las competiciones de la Federació d'Esports Adaptats de les Illes Balears.",
      temporada: "Temporada", anteriors: "Temporadas anteriores", veureTot: "Ver todas", veureTots: "Ver todos los partidos", sense: "Todavía no hay competiciones publicadas.",
      propers: "Próximos partidos", darrers: "Últimos resultados de baloncesto", darreresJornades: "Últimas jornadas",
      classificacio: "Clasificación", partits: "Partidos", eliminatories: "Eliminatorias", anotadors: "Máximos anotadores",
      individual: "Individual", clubs: "Clubes", resultats: "Resultados por jornada",
      pos: "Pos.", equip: "Equipo", pj: "PJ", pg: "PG", pp: "PP", pf: "PF", pc: "PC", dif: "Dif.", punts: "Puntos",
      llegBasquet: "PJ jugados · PG ganados · PP perdidos · PF puntos a favor · PC puntos en contra. Victoria 2 puntos, derrota 1.",
      jornada: "Jornada", grup: "Grupo", pista: "Pista", pendent: "Pendiente de fecha", perJugar: "Por jugar",
      nom: "Nombre", jugador: "Jugador/a", mitjana: "Media", total: "Total", ordenarMitjana: "Por media", ordenarTotal: "Por puntos totales",
      categoria: "Cat.", classe: "Clase", club: "Club", marca: "Marca", ptsClub: "Pts club", ptsMulti: "Puntos",
      femeni: "Femenino", masculi: "Masculino", general: "General (Sub17 a Máster)", cerca: "Buscar nombre o club…",
      campio: "Campeón", sense_res: "No hay resultados con este filtro.", llegIndiv: "Suma de los puntos multiclase de todas las pruebas de todas las jornadas. La general incluye Sub17, Sub21, Senior y Máster.",
      llegClubs: "Suma de los puntos de club de cada jornada.", proves: "pruebas", participants: "participantes",
      actualitzat: "Última actualización", jornades: "jornadas", jornada1: "jornada", competicions: "competiciones",
      fases: { cuartos: "Cuartos de final", semifinal: "Semifinales", final: "Final", octavos: "Octavos de final", eliminatoria: "Eliminatoria", tercer: "3.º y 4.º puesto" },
      sexes: { Femenino: "Femenino", Masculino: "Masculino" },
      cats: {},
      locale: "es-ES", fora: "No se han podido cargar los datos.",
    },
  };

  let lang = "ca";
  try { const g = localStorage.getItem("fesaib_lang"); if (g === "es" || g === "ca") lang = g; } catch (e) { /* sense emmagatzematge */ }
  const t = (k) => T[lang][k] ?? k;

  // ------------------------------------------------------------------ Dades
  const DATA = { basquet: null, atletisme: null, natacio: null, petanca: null, boccia: null };
  const ESPORTS = ["basquet", "atletisme", "natacio", "petanca", "boccia"];
  const JOCS = ["petanca", "boccia"];          // esports de partits amb parcials (mateixa app)
  const AMB_PARTITS = ["basquet", ...JOCS];    // esports amb calendari de partits
  // Els fitxers data/*.js (generats per les apps) omplen window.__DATA__
  async function carregar() {
    Object.assign(DATA, window.__DATA__ || {});
  }

  // ------------------------------------------------------------------ Utilitats
  const $app = document.getElementById("app");
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const num = (n, d = 0) => (n == null || n === "") ? "" : Number(n).toLocaleString(T[lang].locale, { minimumFractionDigits: d, maximumFractionDigits: d });
  const pts = (n) => (n == null || n === "") ? "" : Number(n).toLocaleString(T[lang].locale, { maximumFractionDigits: 2 });
  const cat = (c) => T[lang].cats[c] || c;
  const sexe = (s) => T[lang].sexes[s] || s;
  function data(d, llarga) {
    if (!d) return "";
    const [y, m, dd] = d.split("-").map(Number);
    const dt = new Date(y, m - 1, dd);
    return dt.toLocaleDateString(T[lang].locale, llarga ? { weekday: "long", day: "numeric", month: "long", year: "numeric" } : { day: "2-digit", month: "2-digit", year: "numeric" });
  }
  const avui = new Date().toISOString().slice(0, 10);
  const ordreTemp = (a, b) => (b.temporada || "").localeCompare(a.temporada || "");
  const taula = (cap, files, buit) => files.length
    ? `<div class="taula-w"><table><thead><tr>${cap}</tr></thead><tbody>${files.join("")}</tbody></table></div>`
    : `<p class="res">${buit || t("sense_res")}</p>`;
  const norm = (s) => String(s || "").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

  // Estat de la pàgina (pestanyes, filtres)
  const estat = {};

  // ------------------------------------------------------------------ Navegació
  function nav(actiu) {
    const items = [["", t("inici")], ...ESPORTS.map((e) => [e, t(e)])];
    document.getElementById("nav").innerHTML = items.map(([k, v]) => `<a href="#/${k}" class="${k === actiu ? "on" : ""}">${v}</a>`).join("");
    document.querySelectorAll(".lang button").forEach((b) => b.classList.toggle("on", b.dataset.lang === lang));
    document.documentElement.lang = lang;
  }

  function peu() {
    const dates = Object.values(DATA).filter(Boolean).map((d) => d.actualizado).sort();
    const u = dates[dates.length - 1];
    document.getElementById("foot").innerHTML =
      `<strong>FESAIB</strong> · Federació d'Esports Adaptats de les Illes Balears` +
      (u ? `<br>${t("actualitzat")}: ${data(u.slice(0, 10))} ${u.slice(11)}` : "");
  }

  function render() {
    const parts = location.hash.replace(/^#\/?/, "").split("/").filter(Boolean).map(decodeURIComponent);
    const [esport, id] = parts;
    nav(esport || "");
    document.title = `${t("titol")} · FESAIB`;
    if (!esport) return inici();
    if (!ESPORTS.includes(esport)) return inici();
    if (!id) return llistaEsport(esport);
    if (esport === "basquet") return competicioBasquet(id);
    if (JOCS.includes(esport)) return competicioJoc(esport, id);
    return lliga(esport, id);
  }

  // ------------------------------------------------------------------ Inici
  function competicionsDe(esport) {
    const d = DATA[esport];
    if (!d) return [];
    return (d.competiciones || d.ligas || []).slice().sort(ordreTemp);
  }

  function inici() {
    const icones = { basquet: "🏀", atletisme: "🏃", natacio: "🏊", petanca: "🎯", boccia: "🔵" };
    const classes = { basquet: "bas", atletisme: "atl", natacio: "nat", petanca: "pet", boccia: "boc" };
    let h = `<h1>${t("titol")}</h1><p class="sub">${t("intro")}</p><div class="grid">`;
    for (const e of ESPORTS) {
      const comps = competicionsDe(e);
      const tActual = comps[0]?.temporada;
      const actuals = comps.filter((c) => c.temporada === tActual);
      h += `<section class="card esport ${classes[e]}"><h2><span aria-hidden="true">${icones[e]}</span>${t(e)}</h2>`;
      if (!comps.length) h += `<span class="etq proxim-etq">${t("proxim")}</span>`;
      else {
        h += `<div class="meta">${t("temporada")} ${esc(tActual)}</div><ul>` +
          actuals.map((c) => `<li><a href="#/${e}/${c.id}">${esc(c.nombre)}</a></li>`).join("") + `</ul>`;
        if (comps.length > actuals.length) h += `<a class="mes" href="#/${e}">${t("veureTot")} →</a>`;
      }
      h += `</section>`;
    }
    h += `</div>`;

    // Propers partits (tots els esports de partits) i darrers resultats de cada esport
    const tots = AMB_PARTITS.flatMap((e) => competicionsDe(e).flatMap((c) => c.partidos.map((p) => ({ ...p, comp: c, esport: e }))));
    const propers = tots.filter((p) => p.estado !== "played" && p.fecha && p.fecha >= avui)
      .sort((a, b) => (a.fecha + (a.hora || "")).localeCompare(b.fecha + (b.hora || ""))).slice(0, 6);
    if (propers.length) h += `<h2>${t("propers")}</h2>` + propers.map((p) => partit(p, true)).join("");
    for (const e of AMB_PARTITS) {
      const jugats = tots.filter((p) => p.esport === e && p.estado === "played" && p.fecha && p.pa != null);
      const ultimaData = jugats.map((p) => p.fecha).sort().pop();
      if (!ultimaData) continue;
      h += `<h2>${t("darrersDe")} · ${t(e)} · <span style="font-weight:500">${data(ultimaData, true)}</span></h2>`;
      const perComp = {};
      jugats.filter((p) => p.fecha === ultimaData).forEach((p) => (perComp[p.comp.id] ||= []).push(p));
      for (const ps of Object.values(perComp)) {
        const cid = ps[0].comp.id;
        h += `<div class="jornada"><h3><a href="#/${e}/${cid}">${esc(ps[0].comp.nombre)}</a></h3>${ps.slice(0, 4).map((p) => partit(p)).join("")}` +
          (ps.length > 4 ? `<a class="mes" href="#/${e}/${cid}" data-comp="${e}_${cid}">${t("veureTots")} (${ps.length}) →</a>` : "") + `</div>`;
      }
    }
    // Darreres jornades d'atletisme i natació
    const jorn = ["atletisme", "natacio"].flatMap((e) => competicionsDe(e).flatMap((l) => l.jornadas.map((j) => ({ ...j, e, l }))))
      .sort((a, b) => (b.fecha || "").localeCompare(a.fecha || "")).slice(0, 4);
    if (jorn.length) {
      h += `<h2>${t("darreresJornades")}</h2><div class="grid">` + jorn.map((j) =>
        `<a class="card link" href="#/${j.e}/${j.l.id}" data-tab="resultats" data-jornada="${j.id}"><span class="etq">${t(j.e)}</span>
         <div class="tit" style="margin-top:6px">${esc(j.nombre)}</div>
         <div class="meta">${data(j.fecha)}${j.lugar ? " · " + esc(j.lugar) : ""} · ${j.pruebas.length} ${t("proves")}</div></a>`).join("") + `</div>`;
    }
    $app.innerHTML = h;
    $app.querySelectorAll("a[data-comp]").forEach((a) => a.addEventListener("click", () => {
      const [e, cid] = a.dataset.comp.split("_");
      estat[e === "basquet" ? `bas_${cid}` : `joc_${e}_${cid}`] = { tab: "partits" };
    }));
    $app.querySelectorAll("a[data-tab]").forEach((a) => a.addEventListener("click", () => {
      estat[`lliga_${a.getAttribute("href")}`] = { tab: a.dataset.tab, jornada: a.dataset.jornada };
    }));
  }

  function llistaEsport(e) {
    const comps = competicionsDe(e);
    let h = `<div class="molla"><a href="#/">${t("inici")}</a> ›</div><h1>${t(e)}</h1>`;
    if (!comps.length) {
      $app.innerHTML = h + `<div class="proxim"><span class="etq proxim-etq">${t("proxim")}</span><p>${t("proximText").replace("{esport}", t(e).toLowerCase())}</p></div>`;
      return;
    }
    const perTemp = {};
    comps.forEach((c) => (perTemp[c.temporada || "—"] ||= []).push(c));
    for (const [temp, cs] of Object.entries(perTemp).sort((a, b) => b[0].localeCompare(a[0]))) {
      h += `<h2>${t("temporada")} ${esc(temp)}</h2><div class="grid">` + cs.map((c) => {
        let meta;
        if (AMB_PARTITS.includes(e)) {
          const jug = c.partidos.filter((p) => p.estado === "played").length;
          meta = `${esc(e === "basquet" ? c.modalidad : modTxt(e, c))} · ${jug}/${c.partidos.length} ${t("partits").toLowerCase()}${c.campeon ? ` · 🏆 ${esc(c.campeon)}` : ""}`;
        } else {
          meta = `${c.jornadas.length} ${t(c.jornadas.length === 1 ? "jornada1" : "jornades")}`;
        }
        return `<a class="card link" href="#/${e}/${c.id}"><div class="tit">${esc(c.nombre)}</div><div class="meta">${meta}</div></a>`;
      }).join("") + `</div>`;
    }
    $app.innerHTML = h;
  }

  // ------------------------------------------------------------------ Bàsquet
  function partit(p, ambComp) {
    const jugat = p.estado === "played" && p.pa != null && p.pb != null;
    const ga = jugat && (p.gana ? p.gana === "a" : p.pa > p.pb), gb = jugat && (p.gana ? p.gana === "b" : p.pb > p.pa);
    const marc = jugat ? `<span class="marcador">${p.pa} – ${p.pb}</span>` : `<span class="marcador pend">${p.fecha ? (p.hora || "vs") : t("perJugar")}</span>`;
    const info = [];
    if (ambComp) info.push(esc(p.comp.nombre));
    if (p.fecha) info.push(data(p.fecha) + (p.hora && jugat ? " · " + p.hora : ""));
    else if (!jugat) info.push(t("pendent"));
    if (p.pista) info.push(`${t("pista")} ${esc(p.pista)}`);
    if (jugat && p.gana === "empate") info.push(t("empat"));
    if (jugat && p.parciales && p.parciales.length) info.push(`${t("parcials")}: ${parcials(p)}`);
    return `<div class="partit"><span class="eq ${ga ? "guanya" : gb ? "perd" : ""}">${esc(p.a)}</span>${marc}<span class="eq b ${gb ? "guanya" : ga ? "perd" : ""}">${esc(p.b)}</span>` +
      (info.length ? `<span class="info">${info.join(" · ")}</span>` : "") + (jugat && p.partidas ? partides(p) : "") + `</div>`;
  }

  // Parcials "4-2 · 4-2 · 3-2 · Desempat 1-0"
  function parcials(x) {
    const r = (x.parciales || []).map(([a, b]) => `${a}-${b}`);
    (x.desempates || []).forEach(([a, b]) => r.push(`${t("desempat")} ${a}-${b}`));
    return r.join(" · ");
  }

  // Les tres partides d'un enfrontament de petanca per equips
  function partides(p) {
    const curt = { individual: "IND", duo: lang === "ca" ? "DUP" : "DÚO", trio: lang === "ca" ? "TRIP" : "TRÍO" };
    return `<div class="partides">` + p.partidas.map((g) => {
      const ga = g.gana === "a", gb = g.gana === "b";
      return `<div class="partida"><span class="mod" title="${esc(T[lang].mods[g.modalidad] || g.modalidad)}">${curt[g.modalidad] || esc(g.modalidad)}</span>
        <span class="jug ${ga ? "guanya" : ""}">${esc(g.jugadores_a.join(", ")) || "—"}</span>
        <span class="marc-p">${g.pa}–${g.pb}${g.desempates && g.desempates.length ? "*" : ""}</span>
        <span class="jug b ${gb ? "guanya" : ""}">${esc(g.jugadores_b.join(", ")) || "—"}</span></div>`;
    }).join("") + `</div>`;
  }

  function taulaClassBasquet(files) {
    const cap = `<th>${t("pos")}</th><th>${t("equip")}</th><th class="n">${t("pj")}</th><th class="n">${t("pg")}</th><th class="n">${t("pp")}</th><th class="n amaga-mobil">${t("pf")}</th><th class="n amaga-mobil">${t("pc")}</th><th class="n">${t("dif")}</th><th class="n">${t("punts")}</th>`;
    return taula(cap, files.map((f) => `<tr class="${f.pos === 1 ? "p1" : ""}"><td class="pos">${f.pos}</td><td class="nom">${esc(f.equipo)}<div class="meta" style="font-weight:400;color:var(--suau);font-size:.8rem">${esc(f.club)}</div></td>
      <td class="n">${f.pj}</td><td class="n">${f.pg}</td><td class="n">${f.pp}</td><td class="n amaga-mobil">${f.pf}</td><td class="n amaga-mobil">${f.pc}</td><td class="n">${f.dif > 0 ? "+" : ""}${f.dif}</td><td class="n fort">${f.puntos}</td></tr>`))
      + `<p class="llegenda">${t("llegBasquet")}</p>`;
  }

  function competicioBasquet(id) {
    const c = competicionsDe("basquet").find((x) => String(x.id) === String(id));
    if (!c) return llistaEsport("basquet");
    const clau = `bas_${id}`;
    const st = (estat[clau] ||= {});
    const lligaP = c.partidos.filter((p) => p.fase === "liga" || p.fase === "grupos");
    const elimP = c.partidos.filter((p) => p.fase === "playoff" || p.fase === "eliminatoria");
    const tabs = [];
    if (c.clasificacion.length || c.grupos.length) tabs.push(["class", t("classificacio")]);
    if (lligaP.length) tabs.push(["partits", t("partits")]);
    if (elimP.length) tabs.push(["elim", t("eliminatories")]);
    if (c.anotadores.length) tabs.push(["anot", t("anotadors")]);
    if (!tabs.some((x) => x[0] === st.tab)) st.tab = tabs[0]?.[0];

    let h = `<div class="molla"><a href="#/">${t("inici")}</a> › <a href="#/basquet">${t("basquet")}</a> ›</div>
      <h1>${esc(c.nombre)}</h1><p class="sub">${esc(c.modalidad)} · ${t("temporada")} ${esc(c.temporada)}</p>`;
    if (c.campeon) h += `<div class="campio">🏆 ${t("campio")}: ${esc(c.campeon)}</div>`;
    h += `<div class="tabs">${tabs.map(([k, v]) => `<button data-tab="${k}" class="${k === st.tab ? "on" : ""}">${v}</button>`).join("")}</div>`;

    if (st.tab === "class") {
      if (c.clasificacion.length) h += taulaClassBasquet(c.clasificacion);
      c.grupos.forEach((g) => { h += `<h2>${t("grup")} ${esc(g.nombre)}</h2>` + taulaClassBasquet(g.clasificacion); });
    } else if (st.tab === "partits") {
      const perJ = {};
      lligaP.forEach((p) => (perJ[(p.grupo ? `${t("grup")} ${p.grupo} · ` : "") + `${t("jornada")} ${p.jornada}`] ||= []).push(p));
      for (const [k, ps] of Object.entries(perJ)) {
        const dates = [...new Set(ps.map((p) => p.fecha).filter(Boolean))];
        h += `<div class="jornada"><h3>${esc(k)}${dates.length === 1 ? ` · <span style="font-weight:500;color:var(--suau)">${data(dates[0], true)}</span>` : ""}</h3>${ps.map((p) => partit(p)).join("")}</div>`;
      }
    } else if (st.tab === "elim") {
      const ordre = ["octavos", "cuartos", "semifinal", "tercer", "final"];
      const perR = {};
      elimP.forEach((p) => (perR[p.ronda || "eliminatoria"] ||= []).push(p));
      const idx = (r) => (ordre.indexOf(r) === -1 ? 99 : ordre.indexOf(r));
      Object.keys(perR).sort((a, b) => idx(a) - idx(b)).forEach((r) => {
        h += `<div class="jornada"><h3>${esc(T[lang].fases[r] || r)}</h3>${perR[r].map((p) => partit(p)).join("")}</div>`;
      });
    } else if (st.tab === "anot") {
      const ord = st.ordre || "ppp";
      const camp = ord === "ppp" ? "pos_ppp" : "pos_total";
      const llista = c.anotadores.slice().sort((a, b) => a[camp] - b[camp]);
      h += `<div class="filtres"><button class="chip ${ord === "ppp" ? "on" : ""}" data-ordre="ppp">${t("ordenarMitjana")}</button><button class="chip ${ord === "total" ? "on" : ""}" data-ordre="total">${t("ordenarTotal")}</button></div>`;
      h += taula(`<th>${t("pos")}</th><th>${t("jugador")}</th><th>${t("equip")}</th><th class="n">${t("pj")}</th><th class="n">${t("punts")}</th><th class="n">${t("mitjana")}</th>`,
        llista.map((s) => `<tr class="${s[camp] === 1 ? "p1" : ""}"><td class="pos">${s[camp]}</td><td class="nom">${esc(s.nombre)}</td><td class="club">${esc(s.equipo)}</td><td class="n">${s.pj}</td><td class="n ${ord === "total" ? "fort" : ""}">${s.puntos}</td><td class="n ${ord === "ppp" ? "fort" : ""}">${num(s.ppp, 2)}</td></tr>`));
    }
    $app.innerHTML = h;
    $app.querySelectorAll("[data-tab]").forEach((b) => b.addEventListener("click", () => { st.tab = b.dataset.tab; competicioBasquet(id); }));
    $app.querySelectorAll("[data-ordre]").forEach((b) => b.addEventListener("click", () => { st.ordre = b.dataset.ordre; competicioBasquet(id); }));
  }

  // ------------------------------------------------------------------ Petanca / Boccia
  function modTxt(e, c) {
    if (e === "petanca") return T[lang].mods[c.modalidad] || c.modalidad_texto;
    return c.modalidad_texto || "";
  }

  function taulaClassJoc(c, files) {
    const nomCol = c.individual ? t("esportista") : t("equip");
    const ambPunts = files.some((f) => f.puntos != null);
    const club = (f) => (f.club && f.club !== f.equipo ? `<div class="meta" style="font-weight:400;color:var(--suau);font-size:.8rem">${esc(f.club)}</div>` : "");
    const dif = (f) => `${f.dif > 0 ? "+" : ""}${f.dif}`;
    let cap, fila, lleg;
    if (c.por_equipos) {
      cap = `<th>${t("pos")}</th><th>${nomCol}</th><th class="n">${t("pj")}</th><th class="n amaga-mobil">${t("partides")}</th><th class="n">${t("pgEq")}</th><th class="n amaga-mobil">${t("peEq")}</th><th class="n amaga-mobil">${t("ppEq")}</th><th class="n amaga-mobil">${t("tf")}</th><th class="n amaga-mobil">${t("tc")}</th><th class="n">${t("dif")}</th><th class="n">${t("punts")}</th>`;
      fila = (f) => `<td class="n">${f.pj}</td><td class="n amaga-mobil">${f.partidas}</td><td class="n">${f.pg}</td><td class="n amaga-mobil">${f.pe}</td><td class="n amaga-mobil">${f.pp}</td><td class="n amaga-mobil">${f.tf}</td><td class="n amaga-mobil">${f.tc}</td><td class="n">${dif(f)}</td><td class="n fort">${f.puntos}</td>`;
      lleg = t("llegPetEquips");
    } else if (ambPunts) {
      cap = `<th>${t("pos")}</th><th>${nomCol}</th><th class="n">${t("pj")}</th><th class="n">${t("pg")}</th><th class="n amaga-mobil">${t("pe")}</th><th class="n amaga-mobil">${t("pp")}</th><th class="n amaga-mobil">${t("tf")}</th><th class="n amaga-mobil">${t("tc")}</th><th class="n">${t("dif")}</th><th class="n">${t("punts")}</th>`;
      fila = (f) => `<td class="n">${f.pj}</td><td class="n">${f.pg}</td><td class="n amaga-mobil">${f.pe}</td><td class="n amaga-mobil">${f.pp}</td><td class="n amaga-mobil">${f.tf}</td><td class="n amaga-mobil">${f.tc}</td><td class="n">${dif(f)}</td><td class="n fort">${f.puntos}</td>`;
      lleg = t("llegPet");
    } else {
      cap = `<th>${t("pos")}</th><th>${nomCol}</th><th class="n">${t("pj")}</th><th class="n">${t("pg")}</th><th class="n">${t("pp")}</th><th class="n amaga-mobil">${t("pf")}</th><th class="n amaga-mobil">${t("pc")}</th><th class="n fort">${t("dif")}</th>`;
      fila = (f) => `<td class="n">${f.pj}</td><td class="n fort">${f.pg}</td><td class="n">${f.pp}</td><td class="n amaga-mobil">${f.tf}</td><td class="n amaga-mobil">${f.tc}</td><td class="n">${dif(f)}</td>`;
      lleg = t("llegVict");
    }
    return taula(cap, files.map((f) => `<tr class="${f.pos === 1 ? "p1" : ""}"><td class="pos">${f.pos}</td><td class="nom">${esc(f.equipo)}${club(f)}</td>${fila(f)}</tr>`))
      + `<p class="llegenda">${lleg}</p>`;
  }

  function competicioJoc(e, id) {
    const c = competicionsDe(e).find((x) => String(x.id) === String(id));
    if (!c) return llistaEsport(e);
    const st = (estat[`joc_${e}_${id}`] ||= {});
    const lligaP = c.partidos.filter((p) => p.fase === "liga" || p.fase === "grupos");
    const elimP = c.partidos.filter((p) => p.fase !== "liga" && p.fase !== "grupos");
    const tabs = [];
    if (c.clasificacion.length || c.grupos.length) tabs.push(["class", t("classificacio")]);
    if (lligaP.length) tabs.push(["partits", t("partits")]);
    if (elimP.length) tabs.push(["elim", t("eliminatories")]);
    if (!tabs.some((x) => x[0] === st.tab)) st.tab = tabs[0]?.[0];

    let h = `<div class="molla"><a href="#/">${t("inici")}</a> › <a href="#/${e}">${t(e)}</a> ›</div>
      <h1>${esc(c.nombre)}</h1><p class="sub">${esc(modTxt(e, c))} · ${t("temporada")} ${esc(c.temporada)}</p>`;
    if (c.campeon) h += `<div class="campio">🏆 ${t("campio")}: ${esc(c.campeon)}</div>`;
    h += `<div class="tabs">${tabs.map(([k, v]) => `<button data-tab="${k}" class="${k === st.tab ? "on" : ""}">${v}</button>`).join("")}</div>`;
    if (st.tab === "class") {
      if (c.clasificacion.length) h += taulaClassJoc(c, c.clasificacion);
      c.grupos.forEach((g) => { h += `<h2>${t("grup")} ${esc(g.nombre)}</h2>` + taulaClassJoc(c, g.clasificacion); });
    } else if (st.tab === "partits") {
      const perJ = {};
      lligaP.forEach((p) => (perJ[(p.grupo ? `${t("grup")} ${p.grupo} · ` : "") + `${t("jornada")} ${p.jornada}`] ||= []).push(p));
      for (const [k, ps] of Object.entries(perJ)) {
        const dates = [...new Set(ps.map((p) => p.fecha).filter(Boolean))];
        h += `<div class="jornada"><h3>${esc(k)}${dates.length === 1 ? ` · <span style="font-weight:500;color:var(--suau)">${data(dates[0], true)}</span>` : ""}</h3>${ps.map((p) => partit(p)).join("")}</div>`;
      }
    } else if (st.tab === "elim") {
      const ordre = ["octavos", "cuartos", "semifinal", "tercer", "final"];
      const idx = (r) => (ordre.indexOf(r) === -1 ? 99 : ordre.indexOf(r));
      const perR = {};
      elimP.forEach((p) => (perR[p.ronda || "eliminatoria"] ||= []).push(p));
      Object.keys(perR).sort((a, b) => idx(a) - idx(b)).forEach((r) => {
        h += `<div class="jornada"><h3>${esc(T[lang].fases[r] || r)}</h3>${perR[r].map((p) => partit(p)).join("")}</div>`;
      });
    }
    $app.innerHTML = h;
    $app.querySelectorAll("[data-tab]").forEach((b) => b.addEventListener("click", () => { st.tab = b.dataset.tab; competicioJoc(e, id); }));
  }

  // ------------------------------------------------------------------ Atletisme / Natació
  function lliga(e, id) {
    const l = competicionsDe(e).find((x) => String(x.id) === String(id));
    if (!l) return llistaEsport(e);
    const clau = `lliga_#/${e}/${id}`;
    const st = (estat[clau] ||= {});
    st.tab ||= "indiv"; st.sexe ||= "femenino"; st.cat ||= "general"; st.q ||= "";
    st.jornada ||= l.jornadas[l.jornadas.length - 1]?.id;
    const cl = l.clasificacion;
    const jornades = l.jornadas;
    const multi = jornades.length > 1;
    const cols = (f) => multi ? jornades.map((j) => `<td class="n amaga-mobil">${f.por_jornada[j.id] != null ? pts(f.por_jornada[j.id]) : "–"}</td>`).join("") : "";
    const capJ = multi ? jornades.map((j) => `<th class="n amaga-mobil" title="${esc(j.nombre)}">J${j.num}</th>`).join("") : "";
    const coincideix = (f) => !st.q || norm(`${f.nombre} ${f.club}`).includes(norm(st.q));

    let h = `<div class="molla"><a href="#/">${t("inici")}</a> › <a href="#/${e}">${t(e)}</a> ›</div>
      <h1>${esc(l.nombre)}</h1><p class="sub">${t("temporada")} ${esc(l.temporada)} · ${jornades.length} ${t(jornades.length === 1 ? "jornada1" : "jornades")}</p>
      <div class="tabs">${[["indiv", t("individual")], ["clubs", t("clubs")], ["resultats", t("resultats")]].map(([k, v]) => `<button data-tab="${k}" class="${k === st.tab ? "on" : ""}">${v}</button>`).join("")}</div>`;

    if (st.tab === "indiv") {
      const cats = cl[`categorias_${st.sexe}`] || {};
      const opcions = [["general", t("general")], ...Object.keys(cats).map((c) => [c, cat(c)])];
      if (!opcions.some((o) => o[0] === st.cat)) st.cat = "general";
      const files = (st.cat === "general" ? cl[`general_${st.sexe}`] : cats[st.cat]) || [];
      h += `<div class="filtres">
          <button class="chip ${st.sexe === "femenino" ? "on" : ""}" data-sexe="femenino">${t("femeni")}</button>
          <button class="chip ${st.sexe === "masculino" ? "on" : ""}" data-sexe="masculino">${t("masculi")}</button>
          <select id="selcat" aria-label="${t("categoria")}">${opcions.map(([k, v]) => `<option value="${esc(k)}" ${k === st.cat ? "selected" : ""}>${esc(v)}</option>`).join("")}</select>
          <input type="search" id="cerca" placeholder="${t("cerca")}" value="${esc(st.q)}"></div>`;
      h += taula(`<th>${t("pos")}</th><th>${t("nom")}</th><th>${t("categoria")}</th><th>${t("classe")}</th><th class="amaga-mobil">${t("club")}</th>${capJ}<th class="n">${t("total")}</th>`,
        files.filter(coincideix).map((f) => `<tr class="${f.pos === 1 ? "p1" : ""}"><td class="pos">${f.pos}</td><td class="nom">${esc(f.nombre)}</td><td>${esc(cat(f.categoria))}</td><td>${esc(f.clase)}</td><td class="club amaga-mobil">${esc(f.club)}</td>${cols(f)}<td class="n fort">${pts(f.total)}</td></tr>`))
        + `<p class="llegenda">${t("llegIndiv")}</p>`;
    } else if (st.tab === "clubs") {
      h += taula(`<th>${t("pos")}</th><th>${t("club")}</th>${capJ}<th class="n">${t("total")}</th>`,
        cl.clubes.map((f) => `<tr class="${f.pos === 1 ? "p1" : ""}"><td class="pos">${f.pos}</td><td class="nom">${esc(f.club)}</td>${cols(f)}<td class="n fort">${pts(f.total)}</td></tr>`))
        + `<p class="llegenda">${t("llegClubs")}</p>`;
    } else {
      const j = jornades.find((x) => x.id === st.jornada) || jornades[jornades.length - 1];
      h += `<div class="filtres">${jornades.length > 1 ? `<select id="seljor" aria-label="${t("jornada")}">${jornades.map((x) => `<option value="${x.id}" ${x.id === j.id ? "selected" : ""}>${esc(x.nombre)}</option>`).join("")}</select>` : ""}
        <input type="search" id="cerca" placeholder="${t("cerca")}" value="${esc(st.q)}"></div>`;
      if (j) {
        h += `<p class="sub"><strong>${esc(j.nombre)}</strong><br>${data(j.fecha, true)}${j.lugar ? " · " + esc(j.lugar) : ""}</p>`;
        let alguna = false;
        for (const p of j.pruebas) {
          const rs = p.resultados.filter(coincideix);
          if (!rs.length) continue;
          alguna = true;
          h += `<details class="prova" ${st.q ? "open" : ""}><summary><span>${esc(p.prueba)}</span><span class="q">${sexe(p.sexo)} · ${p.resultados.length} ${t("participants")}</span></summary>` +
            taula(`<th>${t("pos")}</th><th>${t("nom")}</th><th>${t("categoria")}</th><th>${t("classe")}</th><th class="amaga-mobil">${t("club")}</th><th class="n">${t("marca")}</th><th class="n">${t("ptsMulti")}</th><th class="n amaga-mobil">${t("ptsClub")}</th>`,
              rs.map((r) => `<tr><td class="pos">${r.resultado ? r.puesto : "–"}</td><td class="nom">${esc(r.nombre)}</td><td>${esc(cat(r.categoria))}</td><td>${esc(r.clase)}</td><td class="club amaga-mobil">${esc(r.club)}</td><td class="n">${esc(r.resultado || "—")}${r.peso ? ` <span class="etq">${esc(r.peso)}</span>` : ""}</td><td class="n">${pts(r.puntos_multi)}</td><td class="n amaga-mobil">${r.puntos_club ? pts(r.puntos_club) : ""}</td></tr>`)) + `</details>`;
        }
        if (!alguna) h += `<p class="res">${t("sense_res")}</p>`;
      }
    }
    $app.innerHTML = h;
    const re = () => lliga(e, id);
    $app.querySelectorAll("[data-tab]").forEach((b) => b.addEventListener("click", () => { st.tab = b.dataset.tab; re(); }));
    $app.querySelectorAll("[data-sexe]").forEach((b) => b.addEventListener("click", () => { st.sexe = b.dataset.sexe; re(); }));
    const sc = $app.querySelector("#selcat"); if (sc) sc.addEventListener("change", () => { st.cat = sc.value; re(); });
    const sj = $app.querySelector("#seljor"); if (sj) sj.addEventListener("change", () => { st.jornada = sj.value; re(); });
    const q = $app.querySelector("#cerca");
    if (q) q.addEventListener("input", () => {
      st.q = q.value; const pos = q.selectionStart; re();
      const n = $app.querySelector("#cerca"); n.focus(); n.setSelectionRange(pos, pos);
    });
  }

  // ------------------------------------------------------------------ Arrencada
  document.querySelectorAll(".lang button").forEach((b) => b.addEventListener("click", () => {
    lang = b.dataset.lang;
    try { localStorage.setItem("fesaib_lang", lang); } catch (e) { /* res */ }
    render(); peu();
  }));
  window.addEventListener("hashchange", () => { render(); window.scrollTo(0, 0); });
  carregar().then(() => { render(); peu(); }).catch(() => { $app.innerHTML = `<p class="res">${t("fora")}</p>`; });
})();

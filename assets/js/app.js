/*
 * App: state, rendering and events. Everything on the page is a function of
 * { year, scen, born, group, place, family, sort, half, churn }.
 */
(function () {
  "use strict";
  const D = window.FJM, C = window.FJMCharts;
  const BASE = D.meta.baseYear;
  const HORIZONS = D.horizons.map(h => h.year);
  const P = D.population, E = P.entities, PY = P.years;
  const SC = D.scenarios;
  const scen = id => SC.find(s => s.id === id);
  const $ = id => document.getElementById(id);

  /* typographic quotes for all content strings (the data files use plain ones) */
  (function smarten(o, key) {
    if (typeof o === "string") return key === "url" || key === "id" ? o : o.replace(/(^|[\s(\[\u2014])"/g, "$1\u201c").replace(/"/g, "\u201d").replace(/'/g, "\u2019");
    if (Array.isArray(o)) { o.forEach((v, i) => { o[i] = smarten(v, key); }); return o; }
    if (o && typeof o === "object") { for (const k in o) if (k !== "population") o[k] = smarten(o[k], k); return o; }
    return o;
  })(D);

  /* ---------------------------------------------------------------- state */
  const state = { year: 2031, scen: "steady", born: D.meta.defaultBirthYear, group: "regions", place: "WLD", family: "health", sort: "group", half: null, churn: null };
  (function readUrl() {
    const q = new URLSearchParams(location.search);
    const y = +q.get("year"); if (HORIZONS.includes(y)) state.year = y;
    const s = q.get("scenario"); if (scen(s)) state.scen = s;
    const b = +q.get("born"); if (b >= 1940 && b <= 2026) state.born = b;
    const p = q.get("place"); if (p && E[p]) { state.place = p; const g = P.groups.find(g => g.ids.includes(p)); if (g) state.group = g.id; }
    const f = q.get("family"); if (D.families.some(x => x.id === f)) state.family = f;
  })();
  function writeUrl() {
    const q = new URLSearchParams();
    q.set("year", state.year); q.set("scenario", state.scen);
    if (state.born !== D.meta.defaultBirthYear) q.set("born", state.born);
    if (state.place !== "WLD") q.set("place", state.place);
    if (state.family !== "health") q.set("family", state.family);
    try { history.replaceState(null, "", "?" + q.toString() + location.hash); } catch (e) { /* file:// or sandboxed frame */ }
  }

  /* -------------------------------------------------------------- helpers */
  function h(tag, attrs, kids) {
    const el = document.createElement(tag);
    if (attrs) for (const k in attrs) {
      const v = attrs[k];
      if (v === null || v === undefined || v === false) continue;
      if (k === "class") el.className = v; else if (k === "text") el.textContent = v; else if (k === "on") for (const ev in v) el.addEventListener(ev, v[ev]);
      else if (k === "data") for (const dk in v) el.dataset[dk] = v[dk]; else el.setAttribute(k, v === true ? "" : v);
    }
    (Array.isArray(kids) ? kids : kids === undefined || kids === null ? [] : [kids]).forEach(c => { if (c !== null && c !== undefined && c !== false) el.appendChild(typeof c === "string" ? document.createTextNode(c) : c); });
    return el;
  }
  const clear = C.clear;
  const MINUS = "−";
  const sign = v => (v > 0 ? "+" : v < 0 ? MINUS : "");
  const fmtInt = n => Math.round(n).toLocaleString("en-US");
  const trim = (n, d) => String(+n.toFixed(d));
  function words(n) { // people, in words
    const a = Math.abs(n);
    if (a >= 1e9) return { v: (a / 1e9).toFixed(2), u: "billion" };
    if (a >= 1e7) return { v: (a / 1e6).toFixed(0), u: "million" };
    return { v: (a / 1e6).toFixed(1), u: "million" };
  }
  const inWords = n => { const w = words(n); return w.v + " " + w.u; };
  function short(n) { const a = Math.abs(n); if (a >= 1e9) return (a / 1e9).toFixed(2) + "B"; if (a >= 1e7) return (a / 1e6).toFixed(0) + "M"; return (a / 1e6).toFixed(1) + "M"; }
  function axisFmt(v) { if (v === 0) return "0"; if (v >= 1e9) return trim(v / 1e9, 2) + "B"; if (v >= 1e6) return trim(v / 1e6, 1) + "M"; return fmtInt(v); }
  // soft hyphens for the two words too long for the job-table column on the smallest phones
  const shy = s => !(window.matchMedia && matchMedia("(max-width: 24rem)").matches) ? s : s.replace("entrepreneurship", "entre\u00ADpre\u00ADneur\u00ADship").replace("administration", "adminis\u00ADtration");
  const pct = (v, d) => (v * 100).toFixed(d === undefined ? 0 : d) + "%";
  const spct = (v, d) => sign(v) + Math.abs(v * 100).toFixed(d === undefined ? 0 : d) + "%";

  /* population accessors */
  const pi = y => PY.indexOf(y);
  const at = (id, k, y) => E[id][k][pi(y)];
  const sum3 = (id, y) => at(id, "old", y) + at(id, "work", y) + at(id, "young", y);
  const total = (id, y) => (id === "WLD" && D.worldTotals[y]) ? D.worldTotals[y] : sum3(id, y);
  const olds = (id, y) => (id === "WLD" && D.worldTotals[y]) ? D.worldTotals[y] - at(id, "work", y) - at(id, "young", y) : at(id, "old", y);
  const dep = (id, y) => (100 * olds(id, y)) / at(id, "work", y);
  const nameOf = id => E[id].name, shortOf = id => E[id].short || E[id].name;

  /* the two stylised models (see Method) */
  const CAP = 0.85, F0 = 0.06, RENEW = -Math.log(0.4) / 78;
  function tasks(year, half) {
    const k = Math.log((CAP / F0 - 1) / (CAP / 0.5 - 1)) / (half - BASE);
    const t0 = half + Math.log(CAP / 0.5 - 1) / k;
    return CAP / (1 + Math.exp(-k * (year - t0)));
  }
  const newWork = (year, mult) => 1 - Math.exp(-RENEW * mult * (year - BASE));
  D.model = { tasks, newWork, CAP, F0, RENEW };

  /* source chips */
  function chips(ids, view) {
    const wrap = h("span", { class: "chips" });
    (ids || []).forEach(id => {
      const s = D.sources[id]; if (!s) return;
      // a source with no public address links to its entry in the source list instead
      wrap.appendChild(s.url ? h("a", { class: s.kind === "post" ? "chip chip--post" : "chip", href: s.url, target: "_blank", rel: "noopener", title: s.org + ": " + s.title, text: s.label })
        : h("a", { class: "chip", href: "#src-" + id, title: s.org + ": " + s.title, text: s.label }));
    });
    if (view) wrap.appendChild(h("span", { class: "chip chip--view", title: "This passage goes beyond the sources: it is this site's interpretation.", text: "interpretation" }));
    return wrap;
  }
  const para = (o, cls) => h("p", { class: cls || null }, [o.t, " ", chips(o.s, o.view)]);

  /* accessible radio groups with roving tabindex and arrow keys */
  function radios(container, items, onChange) {
    clear(container);
    const btns = items.map(it => {
      const b = h("button", { type: "button", role: "radio", class: it.cls || null, "aria-checked": "false", tabindex: "-1", data: { value: it.value }, on: { click: () => onChange(it.value) } }, it.kids || it.label);
      if (it.aria) b.setAttribute("aria-label", it.aria);
      container.appendChild(b); return b;
    });
    container.addEventListener("keydown", e => {
      const i = btns.indexOf(document.activeElement); if (i < 0) return;
      let j = i;
      if (e.key === "ArrowRight" || e.key === "ArrowDown") j = (i + 1) % btns.length;
      else if (e.key === "ArrowLeft" || e.key === "ArrowUp") j = (i - 1 + btns.length) % btns.length;
      else return;
      e.preventDefault(); onChange(items[j].value); btns[j].focus();
    });
    return { set(v) { btns.forEach(b => { const on = String(b.dataset.value) === String(v); b.setAttribute("aria-checked", on ? "true" : "false"); b.tabIndex = on ? 0 : -1; }); } };
  }

  function setState(patch, opts) {
    Object.assign(state, patch);
    render();
    writeUrl();
    if (opts && opts.announce) $("live").textContent = "Showing " + state.year + ", " + scen(state.scen).name + " scenario.";
  }

  /* ------------------------------------------------------- hero: route map */
  const route = C.routeMap($("routeCanvas"), {
    stations: [{ year: BASE, plus: 0 }].concat(D.horizons.map(x => ({ year: x.year, plus: x.plus }))),
    scenarios: SC,
    onYear: y => setState({ year: y }, { announce: true }),
    onScen: s => setState({ scen: s }, { announce: true })
  });
  $("routeCanvas").addEventListener("keydown", e => {
    if (!e.target.classList || !e.target.classList.contains("rstop")) return;
    const i = HORIZONS.indexOf(state.year); let j = i;
    if (e.key === "ArrowRight") j = Math.min(HORIZONS.length - 1, i + 1); else if (e.key === "ArrowLeft") j = Math.max(0, i - 1); else return;
    e.preventDefault(); setState({ year: HORIZONS[j] }, { announce: true });
    const b = $("routeCanvas").querySelector('.rstop[aria-checked="true"]'); if (b) b.focus();
  });

  const scOptItems = SC.map(s => ({
    value: s.id, cls: "scopt",
    kids: [
      h("span", { class: "scopt__top" }, [h("i", { class: "scopt__key scopt__key--" + s.id }), s.name, s.base ? h("span", { class: "scopt__base", text: "Base case" }) : null]),
      h("span", { class: "scopt__line", text: s.line }),
      h("span", { class: "scopt__odds", text: "Economists’ odds of AI progress at this pace by 2030: " + Math.round(s.odds) + "%" })
    ]
  }));
  const scOpts = radios($("scenOpts"), scOptItems, v => setState({ scen: v }, { announce: true }));
  const scDetail = h("p", { class: "scen__detail" }); $("scenSwitch").appendChild(scDetail);

  const stripYears = radios($("stripYears"), D.horizons.map(x => ({ value: x.year, cls: "sbtn", label: String(x.year), aria: x.year + ", " + x.plus + " years from now" })), v => setState({ year: +v }, { announce: true }));
  const stripScen = radios($("stripScen"), SC.map(s => ({ value: s.id, cls: "sbtn", kids: [h("i", { class: "scopt__key scopt__key--" + s.id }), s.name], aria: s.name + " scenario" })), v => setState({ scen: v }, { announce: true }));

  $("bornInput").addEventListener("change", e => {
    let v = Math.round(+e.target.value); if (!isFinite(v)) v = D.meta.defaultBirthYear;
    v = Math.min(2026, Math.max(1940, v)); e.target.value = v; setState({ born: v });
  });

  function stage(age) {
    if (age < 0) return "not born yet";
    if (age < 15) return age + ", still at school";
    if (age < 22) return age + ", about to start work";
    if (age < 35) return age + ", early in a working life";
    if (age < 50) return age + ", in mid-career";
    if (age < 65) return age + ", in the later part of a career";
    if (age < 75) return age + ", around pension age";
    return age + ", retired on today’s patterns";
  }

  function renderHero() {
    route.update(state);
    scOpts.set(state.scen); stripYears.set(state.year); stripScen.set(state.scen);
    const s = scen(state.scen);
    clear(scDetail);
    scDetail.appendChild(document.createTextNode(s.summary));
    scDetail.appendChild(h("small", null, [s.anchor + " ", chips(["mck23", "autor", "fri"])]));
    const a26 = BASE - state.born;
    $("bornNote").textContent = (a26 >= 0 ? "They are " + a26 + " today" : "They are born in " + state.born) + ". Ages on the line and in the text follow this person.";
  }

  /* --------------------------------------------------------------- summary */
  function renderGlance() {
    const sc = scen(state.scen), box = $("glanceTable"); clear(box);
    const cols = ["Year", "The world", "The job market, " + sc.name + " scenario", "Tasks from 2026 done by machines", "Jobs in new kinds of work", "People of working age", "Aged 65+ per 100 of working age"];
    const t = h("table", { class: "glance__table" });
    t.appendChild(h("thead", null, h("tr", null, cols.map((c, i) => h("th", { scope: "col", class: i > 2 ? "num" : null, text: c })))));
    const tb = h("tbody");
    D.horizons.forEach(hz => {
      const y = hz.year, go = () => { setState({ year: y }, { announce: true }); $("outlook").scrollIntoView(); };
      tb.appendChild(h("tr", { class: y === state.year ? "is-on" : null }, [
        h("th", { scope: "row" }, h("button", { type: "button", class: "glance__year", "aria-label": y + ", " + hz.plus + " years from now. Show the detail.", on: { click: go } }, [String(y), h("small", { text: "+" + hz.plus + " years" })])),
        h("td", { "data-label": cols[1], text: hz.title }),
        h("td", { "data-label": cols[2], class: "glance__head", text: hz.scen[state.scen].headline }),
        h("td", { "data-label": cols[3], class: "num", text: pct(tasks(y, sc.half)) }),
        h("td", { "data-label": cols[4], class: "num", text: pct(newWork(y, sc.churn)) }),
        h("td", { "data-label": cols[5], class: "num", text: inWords(at("WLD", "work", y)) }),
        h("td", { "data-label": cols[6], class: "num", text: String(Math.round(dep("WLD", y))) })
      ]));
    });
    t.appendChild(tb); box.appendChild(t);
  }

  /* --------------------------------------------------------------- outlook */
  function tile(label, value, unit, delta, sparkVals, sparkIdx) {
    const t = h("div", { class: "tile" }, [
      h("div", { class: "tile__label", text: label }),
      h("div", { class: "tile__value" }, [value, unit ? h("small", { text: unit }) : null]),
      delta ? h("div", { class: "tile__delta" }, delta) : null
    ]);
    if (sparkVals) { const sp = h("div", { class: "tile__spark" }); t.appendChild(sp); C.spark(sp, sparkVals, sparkIdx); }
    return t;
  }
  const CONF_WORD = { 5: "Very high", 4: "High", 3: "Medium", 2: "Low", 1: "Very low" };
  const CONF_NAME = { people: "Who is of working age", tech: "What machines can do, and how widely they are used", rules: "Rules and institutions: who gets the gains" };
  const SYMBOL = { "2": "++", "1": "+", "0": "=", "-1": MINUS, "-2": MINUS + MINUS };
  const cellClass = r => "cell cell--" + (r < 0 ? "m" + -r : r);
  const swClass = r => "sw sw--" + (r > 0 ? "p" + r : r < 0 ? "n" + -r : "0");

  function renderOutlook() {
    const hz = D.horizons.find(x => x.year === state.year), sc = scen(state.scen), sv = hz.scen[state.scen];
    const y = state.year, yi = pi(y), hi = HORIZONS.indexOf(y);
    $("plateYear").textContent = y;
    $("platePlus").textContent = hz.plus + " years from now";
    $("plateTitle").textContent = hz.title;
    $("plateAge").textContent = "Someone born in " + state.born + " is " + stage(y - state.born) + ".";

    $("worldH").textContent = "The world in " + y;
    const tiles = $("worldTiles"); clear(tiles);
    const tw = words(total("WLD", y)), dTot = total("WLD", y) - total("WLD", BASE);
    tiles.appendChild(tile("People in the world", tw.v, tw.u, sign(dTot) + inWords(dTot) + " since 2026", PY.map(yy => sum3("WLD", yy)), yi));
    const shareOld = y2 => olds("WLD", y2) / total("WLD", y2);
    tiles.appendChild(tile("Aged 65 and over", pct(shareOld(y), 1), null, inWords(olds("WLD", y)) + " people; " + pct(shareOld(BASE), 1) + " in 2026", PY.map(yy => at("WLD", "old", yy) / sum3("WLD", yy)), yi));
    const ww = words(at("WLD", "work", y)), dW = at("WLD", "work", y) - at("WLD", "work", BASE);
    tiles.appendChild(tile("Of working age, 15 to 64", ww.v, ww.u, sign(dW) + inWords(dW) + " since 2026", E.WLD.work, yi));
    const afr = y2 => at("AFR", "work", y2) / at("WLD", "work", y2);
    tiles.appendChild(tile("Share of working-age people who live in Africa", pct(afr(y), 1), null, pct(afr(BASE), 1) + " in 2026", PY.map(afr), yi));
    const wp = $("worldProse"); clear(wp); hz.world.forEach(o => wp.appendChild(para(o)));

    $("marketH").textContent = "The job market in " + y;
    const ms = $("marketScen"); clear(ms);
    ms.appendChild(h("i", { class: "scopt__key scopt__key--" + sc.id }));
    ms.appendChild(document.createTextNode(sc.name + " scenario" + (sc.base ? ", the base case." : ".") + " Change it above to see how the picture shifts."));
    $("marketHeadline").textContent = sv.headline;
    const mp = $("marketProse"); clear(mp);
    sv.market.forEach(o => mp.appendChild(para(o)));
    const wl = h("p", { class: "worklife" }, [h("b", { text: "What working life is like" }), sv.worklife.t, " ", chips(sv.worklife.s, false)]);
    mp.appendChild(wl);

    const mt = $("modelTiles"); clear(mt);
    const how = () => h("a", { href: "#models", text: "How this is calculated" });
    mt.appendChild(tile("Tasks people were paid for in 2026 that machines now do", "about " + pct(tasks(y, sc.half)), null, ["Stylised path: half by " + sc.half + ". ", how()]));
    mt.appendChild(tile("Jobs in kinds of work that did not exist in 2026", "about " + pct(newWork(y, sc.churn)), null, [(sc.churn === 1 ? "At" : "At " + sc.churn + " times") + " the 1940–2018 pace of renewal. ", how()]));

    const lists = $("marketLists"); clear(lists);
    const rated = D.families.map((f, i) => ({ f, r: f.r[state.scen][hi], i }));
    const more = rated.filter(x => x.r > 0).sort((a, b) => b.r - a.r || a.i - b.i).slice(0, 5);
    const less = rated.filter(x => x.r < 0).sort((a, b) => a.r - b.r || b.i - a.i).slice(0, 5);
    const famItem = x => h("li", null, h("button", { type: "button", title: D.ratingLabels[x.r] + ". Select to see why.", on: { click: () => { setState({ family: x.f.id }); $("jobs").scrollIntoView(); } } }, x.f.name));
    const listBlock = (title, sw, items, empty) => h("div", null, [h("h4", null, [sw ? h("i", { class: sw }) : null, title]), h("ul", null, items.length ? items : [h("li", { text: empty })])]);
    lists.appendChild(listBlock("More work than in 2026", "sw sw--p2", more.map(famItem), "None in this scenario."));
    lists.appendChild(listBlock("Less work than in 2026", "sw sw--n2", less.map(famItem), "None yet."));
    lists.appendChild(listBlock("New kinds of work", null, sv.emerging.map(t => h("li", { text: t })), ""));

    const sure = $("sureList"); clear(sure); hz.sure.forEach(o => sure.appendChild(h("li", null, [o.t, " ", chips(o.s)])));
    const open = $("openList"); clear(open); hz.open.forEach(t => open.appendChild(h("li", { text: t })));
    const cb = $("confBox"); clear(cb);
    ["people", "tech", "rules"].forEach(k => {
      const c = hz.confidence[k];
      const dots = h("span", { class: "dots", role: "img", "aria-label": CONF_WORD[c.level] + " confidence, " + c.level + " out of 5" }, [1, 2, 3, 4, 5].map(n => h("i", { class: n <= c.level ? "on" : null })));
      cb.appendChild(h("div", { class: "conf__row" }, [
        h("div", { class: "conf__top" }, [h("span", { text: CONF_NAME[k] }), h("span", null, [h("span", { class: "conf__word", text: CONF_WORD[c.level] }), dots])]),
        h("div", { class: "conf__note", text: c.note })
      ]));
    });

    const st = $("stepper"); clear(st);
    if (hi > 0) st.appendChild(h("button", { type: "button", class: "stepbtn", on: { click: () => { setState({ year: HORIZONS[hi - 1] }, { announce: true }); $("outlook").scrollIntoView(); } } }, "Back to " + HORIZONS[hi - 1]));
    if (hi < HORIZONS.length - 1) st.appendChild(h("button", { type: "button", class: "stepbtn stepbtn--next", on: { click: () => { setState({ year: HORIZONS[hi + 1] }, { announce: true }); $("outlook").scrollIntoView(); } } }, "Go on to " + HORIZONS[hi + 1]));
  }

  /* ---------------------------------------------------------------- people */
  const groupSeg = radios($("groupSeg"), P.groups.map(g => ({ value: g.id, label: g.label })), v => {
    const g = P.groups.find(x => x.id === v);
    setState({ group: v, place: g.ids.includes(state.place) ? state.place : g.ids[0] });
  });
  $("popTableBtn").addEventListener("click", () => toggleTable("popTableBtn", "popTable"));
  $("tasksTableBtn").addEventListener("click", () => toggleTable("tasksTableBtn", "tasksTable"));
  $("paceTableBtn").addEventListener("click", () => toggleTable("paceTableBtn", "paceTable"));
  function toggleTable(btnId, boxId) {
    const b = $(btnId), box = $(boxId), open = box.hidden;
    box.hidden = !open; b.setAttribute("aria-expanded", open ? "true" : "false"); b.textContent = open ? "Hide table" : "Show as table";
    markScrollables();
  }
  function table(head, rows, onIndex) {
    const t = h("table");
    t.appendChild(h("thead", null, h("tr", null, head.map(c => h("th", { scope: "col", class: c.num ? "num" : null }, c.sub ? [c.label, h("span", { class: "sub", text: c.sub })] : c.label)))));
    const tb = h("tbody");
    rows.forEach((r, i) => tb.appendChild(h("tr", { class: i === onIndex ? "is-on" : null }, r.map((c, j) => j === 0 ? h("th", { scope: "row" }, c) : h("td", { class: head[j].num ? "num" : null }, c)))));
    t.appendChild(tb); return t;
  }

  function renderPeople() {
    const y = state.year, g = P.groups.find(x => x.id === state.group);
    groupSeg.set(state.group);
    $("barsTitle").textContent = "Change in working-age population, 2026 to " + y;
    const rows = g.ids.map(id => ({ id, v: at(id, "work", y) / at(id, "work", BASE) - 1 })).sort((a, b) => b.v - a.v);
    const lo = Math.min(0, Math.min.apply(null, rows.map(r => r.v))), hi = Math.max(0, Math.max.apply(null, rows.map(r => r.v)));
    const span = hi - lo || 1, X = v => ((v - lo) / span) * 100;
    const bars = $("barsChart"); clear(bars);
    bars.style.setProperty("--pl", lo < 0 ? "3.1rem" : "0.2rem"); bars.style.setProperty("--pr", hi > 0 ? "3.3rem" : "0.2rem");
    rows.forEach(r => {
      const neg = r.v < 0, w = Math.abs(X(r.v) - X(0));
      const plot = h("span", { class: "brow__plot" }, [
        h("span", { class: "brow__zero", style: "left:" + X(0) + "%" }),
        h("span", { class: "brow__bar" + (neg ? " brow__bar--neg" : ""), style: "left:" + (neg ? X(r.v) : X(0)) + "%;width:" + w + "%" }),
        h("span", { class: "brow__val", style: neg ? "right:calc(" + (100 - X(r.v)) + "% + 6px)" : "left:calc(" + X(r.v) + "% + 6px)", text: spct(r.v) })
      ]);
      const info = () => ({ title: nameOf(r.id), rows: [
        { value: spct(r.v, 1), label: "change, 2026 to " + y },
        { value: sign(at(r.id, "work", y) - at(r.id, "work", BASE)) + short(at(r.id, "work", y) - at(r.id, "work", BASE)), label: "people aged 15 to 64" }
      ], foot: short(at(r.id, "work", BASE)) + " in 2026, " + short(at(r.id, "work", y)) + " in " + y });
      const b = h("button", { type: "button", class: "brow", "aria-pressed": r.id === state.place ? "true" : "false", on: {
        click: () => setState({ place: r.id }),
        pointermove: e => C.tip.show(e.clientX, e.clientY, info()),
        pointerleave: () => C.tip.hide(),
        focus: e => { const bb = e.currentTarget.getBoundingClientRect(); C.tip.show(bb.right - 40, bb.top, info()); },
        blur: () => C.tip.hide()
      } }, [h("span", { class: "brow__name", text: shortOf(r.id) }), " ", plot, h("span", { class: "vh", text: " by " + y + ". Show its path." })]);
      bars.appendChild(b);
    });

    const id = state.place, e = E[id];
    $("lineTitle").textContent = "Working-age population, " + nameOf(id);
    C.lineChart($("lineChart"), {
      years: PY, values: e.work, markYear: y, xTicks: [2026, 2036, 2046, 2056, 2066, 2076],
      label: "Line chart of the population aged 15 to 64 in " + nameOf(id) + ", 2026 to 2076. Use the arrow keys to read values, or open the table below.",
      yFormat: axisFmt, valueFormat: short,
      tooltip: i => ({ title: nameOf(id) + ", " + PY[i], rows: [
        { value: short(e.work[i]), label: "aged 15 to 64" },
        { value: short(e.old[i]), label: "aged 65 and over" },
        { value: short(e.young[i]), label: "under 15" }
      ], foot: Math.round((100 * e.old[i]) / e.work[i]) + " people aged 65+ per 100 of working age" })
    });
    const pt = $("placeTiles"); clear(pt);
    const w = words(at(id, "work", y)), ch = at(id, "work", y) / at(id, "work", BASE) - 1;
    pt.appendChild(tile("Aged 15 to 64 in " + y, w.v, w.u, spct(ch, 1) + " since 2026"));
    pt.appendChild(tile("Aged 65+ per 100 of working age", String(Math.round(dep(id, y))), null, Math.round(dep(id, BASE)) + " in 2026"));
    const pk = e.work.indexOf(Math.max.apply(null, e.work));
    pt.appendChild(tile("Working-age population peaks", pk === 0 ? "by 2026" : pk === PY.length - 1 ? "after 2076" : "about " + PY[pk], null, pk === 0 ? "Already falling" : "at " + inWords(e.work[pk])));
    const note = $("placeNote");
    note.textContent = D.regionNotes[id] || (nameOf(id) + "’s working-age population goes from " + inWords(e.work[0]) + " in 2026 to " + inWords(e.work[PY.length - 1]) + " in 2076, a change of " + spct(e.work[PY.length - 1] / e.work[0] - 1) + ". For every 100 people of working age there are " + Math.round(dep(id, BASE)) + " aged 65 or over today and " + Math.round(dep(id, 2076)) + " in 2076.");
    const pb = $("popTable"); clear(pb);
    pb.appendChild(table(
      [{ label: "Year" }, { label: "Aged 15 to 64", num: true }, { label: "Aged 65+", num: true }, { label: "Under 15", num: true }, { label: "65+ per 100 of working age", num: true }],
      PY.map((yy, i) => [String(yy), fmtInt(e.work[i]), fmtInt(e.old[i]), fmtInt(e.young[i]), String(Math.round((100 * e.old[i]) / e.work[i]))]), pi(y)));
    const src = $("peopleSrc"); clear(src);
    src.appendChild(document.createTextNode("Source: United Nations, World Population Prospects 2024, medium variant, via Our World in Data. "));
    src.appendChild(chips(["un"]));
  }

  /* ------------------------------------------------------------------ jobs */
  const sortSeg = radios($("sortSeg"), [{ value: "group", label: "Default order" }, { value: "year", label: "Sort by selected year" }], v => setState({ sort: v }));
  (function scaleLegend() {
    const box = $("scaleLegend");
    [2, 1, 0, -1, -2].forEach(r => box.appendChild(h("span", { class: "cellkey" }, [h("span", { class: cellClass(r) + " cell--key", "aria-hidden": "true", text: SYMBOL[r] }), D.ratingShort[r]])));
    box.appendChild(h("span", { text: "work than in 2026" }));
  })();

  function renderJobs() {
    const y = state.year, hi = HORIZONS.indexOf(y), sc = scen(state.scen);
    sortSeg.set(state.sort);
    $("matrixCap").textContent = "Outlook for sixteen families of work at six dates, " + sc.name + " scenario, relative to 2026.";
    const head = $("matrixHead"); clear(head);
    const tr = h("tr", null, [h("th", { scope: "col", text: sc.name + " scenario" })]);
    D.horizons.forEach(x => tr.appendChild(h("th", { scope: "col" }, h("button", { type: "button", class: "mhead", "aria-pressed": x.year === y ? "true" : "false", "aria-label": x.year + ", " + x.plus + " years from now", on: { click: () => setState({ year: x.year }, { announce: true }) } }, [h("span", { class: "y4", text: String(x.year) }), h("span", { class: "y2", text: "’" + String(x.year).slice(2) }), h("small", { text: "+" + x.plus })]))));
    head.appendChild(tr);
    const body = $("matrixBody"); clear(body);
    let fams = D.families.map((f, i) => ({ f, i }));
    if (state.sort === "year") fams.sort((a, b) => b.f.r[state.scen][hi] - a.f.r[state.scen][hi] || a.i - b.i);
    fams.forEach(({ f }) => {
      const row = h("tr", { class: f.id === state.family ? "is-on" : null });
      row.appendChild(h("th", { scope: "row" }, h("button", { type: "button", class: "mrow", "aria-pressed": f.id === state.family ? "true" : "false", on: { click: () => setState({ family: f.id }) } }, shy(f.name))));
      f.r[state.scen].forEach((r, k) => {
        const yr = HORIZONS[k];
        const info = () => ({ title: f.name, rows: [{ value: D.ratingLabels[r], label: "" }], foot: yr + ", " + sc.name + " scenario" });
        row.appendChild(h("td", { class: yr === y ? "is-col" : null }, h("button", { type: "button", class: cellClass(r), "aria-label": f.name + ", " + yr + ": " + D.ratingLabels[r], on: {
          click: () => setState({ family: f.id, year: yr }, { announce: true }),
          pointermove: e => C.tip.show(e.clientX, e.clientY, info()), pointerleave: () => C.tip.hide(),
          focus: e => { const bb = e.currentTarget.getBoundingClientRect(); C.tip.show(bb.right, bb.top, info()); }, blur: () => C.tip.hide()
        } }, SYMBOL[r])));
      });
      body.appendChild(row);
    });

    const f = D.families.find(x => x.id === state.family), panel = $("familyPanel"); clear(panel);
    const r = f.r[state.scen][hi];
    panel.appendChild(h("h3", { class: "family__name", text: f.name }));
    panel.appendChild(h("p", { class: "family__now" }, [h("span", { class: cellClass(r) + " cell--key", "aria-hidden": "true", text: SYMBOL[r] }), D.ratingLabels[r] + " in " + y + " (" + sc.name + ")."]));
    panel.appendChild(h("p", { class: "family__why", text: f.why }));
    const mini = h("table", { class: "mini" });
    mini.appendChild(h("caption", { class: "vh", text: f.name + ": outlook under each scenario" }));
    mini.appendChild(h("thead", null, h("tr", null, [h("th", { scope: "col" }, h("span", { class: "vh", text: "Scenario" }))].concat(HORIZONS.map(yy => h("th", { scope: "col", text: "’" + String(yy).slice(2) }))))));
    const mb = h("tbody");
    SC.forEach(s => mb.appendChild(h("tr", { class: s.id === state.scen ? "is-on" : null }, [h("th", { scope: "row", text: s.name })].concat(f.r[s.id].map((rr, k) => h("td", null, h("span", { class: cellClass(rr), title: HORIZONS[k] + ", " + s.name + ": " + D.ratingLabels[rr] }, [h("span", { "aria-hidden": "true", text: SYMBOL[rr] }), h("span", { class: "vh", text: D.ratingLabels[rr] })])))))));
    mini.appendChild(mb); panel.appendChild(mini);
    const bands = [{ label: "To 2036", on: y <= 2036 }, { label: "2046 to 2056", on: y === 2046 || y === 2056 }, { label: "2066 to 2076", on: y >= 2066 }];
    const arc = h("div", { class: "arc" });
    bands.forEach((b, k) => arc.appendChild(h("div", { class: "arc__item" + (b.on ? " is-on" : "") }, [h("div", { class: "arc__when", text: b.label }), h("div", { text: f.arc[k] })])));
    panel.appendChild(arc);
    if (f.id === "finance") panel.appendChild(h("a", { class: "family__src", href: "#finance", text: "Explore finance and investment" }));
    panel.appendChild(h("p", { class: "family__src" }, [chips(f.s, true)]));
  }

  /* ------------------------------------------------ finance and investment */
  const fin = D.finance;
  const financeFamily = D.families.find(f => f.id === "finance");
  const finTabs = Array.from(document.querySelectorAll("#finance [role=tab]"));
  function showFinanceTab(tab) {
    finTabs.forEach(btn => {
      const selected = btn === tab;
      btn.setAttribute("aria-selected", String(selected));
      btn.tabIndex = selected ? 0 : -1;
      $(btn.getAttribute("aria-controls")).hidden = !selected;
    });
  }
  finTabs.forEach((tab, i) => {
    tab.addEventListener("click", () => showFinanceTab(tab));
    tab.addEventListener("keydown", e => {
      const next = { ArrowRight: (i + 1) % finTabs.length, ArrowLeft: (i + finTabs.length - 1) % finTabs.length, Home: 0, End: finTabs.length - 1 }[e.key];
      if (next === undefined) return;
      e.preventDefault();
      showFinanceTab(finTabs[next]);
      finTabs[next].focus();
    });
  });

  const { roles, benchmark } = fin.official;
  const finPercent = n => sign(n) + Math.abs(n).toFixed(1) + "%";
  const growthLimit = Math.max(Math.abs(benchmark), ...roles.map(role => Math.abs(role.growth)));
  const openingsLimit = Math.max(...roles.map(role => role.openings));
  let metric = "growth", roleIndex = 0;
  const finMetric = radios($("finMetric"), [
    { value: "growth", label: "Employment growth" }, { value: "openings", label: "Annual openings" }
  ], value => { metric = value; renderFinanceChart(); });

  const finRoles = radios($("finRoles"), roles.map((role, i) => ({
    value: i, kids: [
      h("span", { class: "finance__name", text: role.name }),
      h("span", { class: "finance__track", "aria-hidden": "true" }, h("i")),
      h("b", { class: "finance__number" })
    ]
  })), value => { roleIndex = Number(value); renderFinanceRole(); });

  function renderFinanceRole() {
    const role = roles[roleIndex], growth = metric === "growth";
    const gap = +(role.growth - benchmark).toFixed(1);
    finRoles.set(roleIndex);
    $("finRoleName").textContent = role.name;
    $("finValue").textContent = growth ? finPercent(role.growth) : fmtInt(role.openings);
    if (growth) {
      const units = Math.abs(gap) === 1 ? "percentage point" : "percentage points";
      const comparison = gap === 0 ? "In line with" : [Math.abs(gap), units, gap > 0 ? "above" : "below"].join(" ");
      $("finComparison").textContent = "Projected employment change, 2025–35. " + comparison + " the US average.";
    } else {
      $("finComparison").textContent = "Projected openings per year, including replacements. Projected employment change over the decade is " + finPercent(role.growth) + ".";
    }
    $("finRoutine").textContent = role.routine;
    $("finJudgment").textContent = role.judgment;
  }
  function renderFinanceChart() {
    const growth = metric === "growth", chart = $("finRoles");
    finMetric.set(metric);
    chart.classList.toggle("is-growth", growth);
    chart.style.setProperty("--benchmark", (50 + 50 * benchmark / growthLimit) + "%");
    Array.from(chart.children).forEach((button, i) => {
      const role = roles[i], value = growth ? finPercent(role.growth) : fmtInt(role.openings);
      const bar = button.querySelector("i");
      const width = growth ? 50 * Math.abs(role.growth) / growthLimit : 100 * role.openings / openingsLimit;
      bar.style.width = width + "%";
      bar.style.left = growth ? Math.min(50, 50 + 50 * role.growth / growthLimit) + "%" : "0";
      bar.classList.toggle("is-negative", growth && role.growth < 0);
      button.querySelector("b").textContent = value;
      button.setAttribute("aria-label", role.name + ", " + value + (growth ? " employment change" : " annual openings"));
    });
    $("finLegend").classList.toggle("has-marker", growth);
    $("finLegend").textContent = growth ? "All US occupations " + finPercent(benchmark) + " over the decade. The solid line marks zero." : "Average openings per year from growth and workers leaving an occupation.";
    renderFinanceRole();
  }
  $("finSource").appendChild(chips(fin.official.s));
  renderFinanceChart();

  function renderFinanceDebate() {
    const topic = $("finTopic").value;
    $("finVoices").replaceChildren(...fin.investors.map(person => {
      const view = person[topic];
      return h("article", { class: "finance__voice" }, [
        h("h5", { text: person.name }), h("p", { class: "finance__byline", text: person.role }),
        h("h6", { text: view.title }), h("p", { text: view.t }), chips(view.s)
      ]);
    }));
    $("finQuestion").replaceChildren(h("b", { text: "The open question" }), fin.debate[topic]);
  }
  $("finTopic").addEventListener("change", renderFinanceDebate);
  fin.watsonDetail.forEach(detail => $("finWatson").appendChild(para(detail)));
  renderFinanceDebate();

  HORIZONS.forEach(year => $("finYear").appendChild(h("option", { value: year, text: String(year) })));
  $("finYear").addEventListener("change", e => setState({ year: Number(e.target.value) }, { announce: true }));
  const finPaths = radios($("finPaths"), SC.map(s => ({
    value: s.id, kids: [h("span", { text: s.name }), h("b"), h("small", { text: "work than in 2026" })]
  })), value => setState({ scen: value }, { announce: true }));
  function renderFinanceScenario() {
    $("finYear").value = state.year;
    finPaths.set(state.scen);
    const column = HORIZONS.indexOf(state.year);
    Array.from($("finPaths").children).forEach((button, i) => {
      const rating = financeFamily.r[SC[i].id][column];
      const label = rating === 0 ? "About the same" : D.ratingShort[rating];
      button.querySelector("b").textContent = label;
      button.querySelector("small").textContent = rating === 0 ? "work as in 2026" : "work than in 2026";
      button.setAttribute("aria-label", SC[i].name + ", " + state.year + ", " + label + " work compared with 2026");
    });
    const selected = fin.scenarios[state.scen];
    $("finPathTitle").textContent = "Why the " + state.scen + " path looks this way";
    $("finMechanism").textContent = selected.mechanism;
    $("finWatch").textContent = selected.watch;
  }

  /* ------------------------------------------------------------- reasoning */
  (function steps() {
    const ol = $("steps");
    D.logic.forEach((s, i) => {
      const li = h("li", { class: "step" }, [h("h3", { class: "step__title", text: s.title }), h("p", { class: "step__body" }, [s.body, " ", chips(s.s)])]);
      if (i === 0) li.appendChild(h("div", { class: "step__extra", id: "cohorts" }));
      ol.appendChild(li);
    });
  })();
  const ALLYEARS = []; for (let yy = BASE; yy <= 2076; yy++) ALLYEARS.push(yy);
  const halfRange = $("halfRange"), churnRange = $("churnRange");
  halfRange.addEventListener("input", () => setState({ half: +halfRange.value }));
  churnRange.addEventListener("input", () => setState({ churn: +churnRange.value }));
  $("tryReset").addEventListener("click", () => setState({ half: null, churn: null }));

  function renderReasoning() {
    const y = state.year, sc = scen(state.scen);
    const co = $("cohorts"); clear(co);
    const box = h("div", { class: "cohorts" }, [h("div", { class: "cohorts__cap", text: "Share of each year’s working-age birth cohorts already born in 2026" })]);
    HORIZONS.forEach(yy => { const v = D.cohortsBorn[yy]; box.appendChild(h("div", { class: "cohort" + (yy === y ? " is-on" : "") }, [h("span", { text: String(yy) }), h("span", { class: "cohort__track" }, h("span", { class: "cohort__fill", style: "width:" + v + "%" })), h("span", { class: "cohort__v", text: v + "%" })])); });
    co.appendChild(box);

    const half = state.half === null ? sc.half : state.half, churn = state.churn === null ? sc.churn : state.churn;
    const custom = state.half !== null && state.half !== sc.half;
    halfRange.value = half; churnRange.value = churn;
    $("halfOut").textContent = String(half);
    $("churnOut").textContent = trim(churn, 1) + "×";
    const series = SC.map(s => ({ id: s.id, name: s.name, half: s.half, on: s.id === state.scen && !custom, values: ALLYEARS.map(yy => tasks(yy, s.half)) }));
    if (custom) series.push({ id: "custom", name: "Your setting", half, on: true, values: ALLYEARS.map(yy => tasks(yy, half)) });
    const lg = $("tasksLegend"); clear(lg);
    series.forEach(s => lg.appendChild(h("span", { class: "key" }, [h("i", { class: "key__line", style: "color:" + (s.id === "custom" ? "var(--ink)" : "var(--sc-" + s.id + ")") }), s.name + ": half by " + s.half])));
    C.curveChart($("tasksChart"), {
      years: ALLYEARS, series, markYear: y, cap: CAP, xTicks: [2026, 2036, 2046, 2056, 2066, 2076],
      label: "Line chart: share of 2026’s paid tasks done by machines, 2026 to 2076, for three scenarios. Use the arrow keys to read values, or open the table below.",
      tooltip: i => ({ title: String(ALLYEARS[i]), rows: series.map(s => ({ key: s.id === "custom" ? "none" : s.id, value: pct(s.values[i]), label: s.name })), foot: "of the tasks people were paid for in 2026" })
    });
    const tt = $("tasksTable"); clear(tt);
    tt.appendChild(table(
      [{ label: "Year" }].concat(SC.map(s => ({ label: s.name, sub: "tasks done by machines", num: true }))).concat(SC.map(s => ({ label: s.name, sub: "jobs in new kinds of work", num: true }))),
      HORIZONS.map(yy => [String(yy)].concat(SC.map(s => pct(tasks(yy, s.half)))).concat(SC.map(s => pct(newWork(yy, s.churn))))), HORIZONS.indexOf(y)));
    const tr = $("tryTable"); clear(tr);
    tr.appendChild(table([{ label: "Year" }, { label: "Tasks done by machines", num: true }, { label: "Jobs in new kinds of work", num: true }],
      HORIZONS.map(yy => [String(yy), pct(tasks(yy, half)), pct(newWork(yy, churn))]), HORIZONS.indexOf(y)));
  }

  /* ---------------------------------------------- static blocks (render once) */
  (function evidence() {
    const fc = D.forecasters;
    $("fcTable").appendChild(table(
      [{ label: "United States" }, { label: "Latest", num: true }, { label: "2030", sub: "central", num: true }, { label: "2030", sub: "if AI is rapid", num: true }, { label: "2050", sub: "central", num: true }, { label: "2050", sub: "if AI is rapid", num: true }],
      fc.rows.map(r => [r.measure, r.latest || "", r.y2030[0], r.y2030[1], r.y2050[0], r.y2050[1]])));
    const fn = $("fcNote"); fn.appendChild(document.createTextNode(fc.note + " GDP growth is the average for 2025–29 and for 2045–49. Even in the rapid case, the authors note, economists expect large shifts but “not the transformative acceleration some have predicted”. ")); fn.appendChild(chips(fc.s));

    const sp = h("table");
    sp.appendChild(h("thead", null, h("tr", null, ["Signpost", "Latest reading", "Points to a gradual path if", "Points to a rapid path if"].map(t => h("th", { scope: "col", text: t })))));
    const sb = h("tbody");
    D.signposts.forEach(s => sb.appendChild(h("tr", null, [h("th", { scope: "row", text: s.name }), h("td", { "data-label": "Latest reading" }, [s.now + " ", chips(s.s)]), h("td", { "data-label": "Points to a gradual path if", text: s.slow }), h("td", { "data-label": "Points to a rapid path if", text: s.fast })])));
    sp.appendChild(sb); $("spTable").appendChild(sp);
    D.alsoWatch.forEach(o => $("alsoWatch").appendChild(h("li", null, [o.t, " ", chips(o.s)])));

    D.actions.groups.forEach(g => $("actGroups").appendChild(h("section", { class: "acts__group", id: g.id }, [
      h("h3", { class: "h3", text: g.who }),
      h("ol", { class: "acts__list" }, g.items.map(it => h("li", null, [h("b", { text: it.t }), h("p", null, [it.why, " ", chips(it.s, it.view)])])))
    ])));

    D.actions.groups.map(g => [g.id, g.short]).concat([["by-scenario", "By scenario"], ["what-not-to-do", "What not to do"], ["starting-over", "Starting over"], ["own-business", "Working for yourself"]])
      .forEach(([id, text]) => $("actPartsList").appendChild(h("li", null, h("a", { href: "#" + id, text }))));

    // AI-native service firms
    const svc = D.services;
    $("svcLede").append(svc.lede, " ", chips(svc.s));
    svc.shift.forEach((c, i) => $("svcShift").appendChild(h("div", { class: "svc__card" + (i ? " svc__card--now" : "") }, [h("b", { text: c.h }), h("p", { text: c.p })])));
    svc.tests.forEach(o => $("svcTests").appendChild(h("li", null, [h("b", { text: o.t }), h("p", null, [o.p, " ", chips(svc.s)])])));
    $("svcExclude").append(svc.exclude, " ", chips(svc.s));
    svc.run.forEach(o => $("svcRun").appendChild(h("li", null, [h("b", { text: o.t }), h("p", null, [o.p, " ", chips(svc.s)])])));
    svc.reading.forEach(o => $("svcReading").appendChild(h("li", null, [h("b", { text: o.t }), h("p", null, [o.p, " ", chips([], true)])])));
    $("svcVia").textContent = svc.via;
    let svcIndex = 0;
    const svcPick = radios($("svcPick"), svc.examples.map((x, i) => ({ value: i, label: x.name })), v => { svcIndex = Number(v); renderService(); });
    function renderService() {
      const x = svc.examples[svcIndex], box = $("svcResult");
      svcPick.set(svcIndex); clear(box);
      const passed = x.r.filter(m => m === "yes").length;
      box.appendChild(h("ul", { class: "svc__marks", "aria-label": x.name + ": " + passed + " of 4 tests fully met" }, svc.tests.map((tt, i) => h("li", null, [
        h("span", { class: "svc__mark svc__mark--" + x.r[i], "aria-hidden": "true" }),
        h("span", { class: "svc__test" }, [h("b", { text: tt.t }), h("em", { text: svc.marks[x.r[i]] })]),
        h("span", { class: "svc__why", text: x.why[i] })
      ]))));
      box.appendChild(h("div", { class: "svc__verdict" }, [
        h("p", null, [h("b", { text: "Verdict. " }), x.verdict]),
        h("p", null, [h("b", { text: "For jobs. " }), x.jobs, " ", chips([], true)])
      ]));
    }
    renderService();

    // new rails: the essay's three technologies, then its six stages of who carries out a transaction
    const rl = D.rails;
    $("railsLede").append(rl.lede, " ", chips(rl.s));
    rl.triad.forEach(o => $("railsTriad").appendChild(h("li", null, [
      h("p", { class: "rails__name" }, [h("b", { text: o.name }), h("span", { text: o.part })]),
      h("p", { class: "rails__claim" }, [h("span", { class: "rails__k", text: "In the essay" }), o.claim, " ", chips(rl.s)]),
      h("p", { class: "rails__check" }, [h("span", { class: "rails__k", text: "Checked" }), o.check, " ", chips(o.s)])
    ])));
    rl.reading.forEach(o => $("railsReading").appendChild(h("li", null, [h("b", { text: o.t }), h("p", null, [o.p, " ", chips(o.s, true)])])));
    $("railsVia").textContent = rl.via;
    let railsIndex = 2;   // opens on 1999, the stage with the fullest job record
    const railsPick = radios($("railsStops"), rl.stages.map((x, i) => ({ value: i, cls: "rails__stop", aria: x.when + ": " + x.name,
      kids: [h("span", { class: "rails__when", text: x.when }), h("span", { class: "rails__dot", "aria-hidden": "true" })] })), v => { railsIndex = Number(v); renderRails(); });
    function renderRails(focus) {
      const x = rl.stages[railsIndex], box = $("railsStage"), last = rl.stages.length - 1;
      railsPick.set(railsIndex); clear(box);
      Array.from($("railsStops").children).forEach((b, i) => b.classList.toggle("is-past", i < railsIndex));
      box.appendChild(h("p", { class: "rails__stagehead" }, [h("b", { text: x.name }), x.term ? h("span", { text: "The essay’s term: " + x.term }) : null]));
      box.appendChild(h("dl", { class: "rails__facts" }, [
        h("div", null, [h("dt", { text: "Who does it" }), h("dd", { text: x.who })]),
        h("div", null, [h("dt", { text: "For example" }), h("dd", null, [x.example.t, " ", chips(x.example.s)])]),
        h("div", { class: "rails__work" }, [h("dt", { text: "What happened to the work" }), h("dd", null, [x.work.t, " ", chips(x.work.s, x.work.view)])])
      ]));
      // back and forward, outside the announced panel so that focus can stay on them
      const step = $("railsStep"); clear(step);
      const go = (d, cls) => h("button", { type: "button", class: cls, data: { dir: d }, on: { click: () => { railsIndex += d; renderRails(d); } } }, (d < 0 ? "Back to " : "Go on to ") + rl.stages[railsIndex + d].when);
      if (railsIndex > 0) step.appendChild(go(-1, "stepbtn"));
      if (railsIndex < last) step.appendChild(go(1, "stepbtn stepbtn--next"));
      if (focus) (step.querySelector('[data-dir="' + focus + '"]') || step.querySelector("button")).focus();
    }
    renderRails();

    D.faster.claims.forEach((c, i) => $("fasterClaims").appendChild(h("li", null, [c, " ", chips(D.faster.s)])));
    D.faster.reading.forEach((c, i) => $("fasterReading").appendChild(h("li", null, [c, " ", chips(i === 1 ? ["fri"] : [], true)])));

    // the furthest view: Musk's abundance claim, with a check of the robot arithmetic
    const ab = D.abundance, rb = ab.robots;
    $("abLede").append(ab.lede, " ", chips(ab.s));
    ab.claims.forEach(c => $("abClaims").appendChild(h("li", null, [c, " ", chips(["musk-pool"])])));
    ab.reading.forEach(o => $("abReading").appendChild(h("li", null, [h("b", { text: o.h }), " ", o.t, " ", chips(o.s, true)])));
    $("abVia").textContent = ab.via;
    $("rbSub").textContent = rb.sub;
    $("rbNote").append(rb.note, " ", chips(rb.s));
    let rbT = rb.defaultTarget, rbY = rb.defaultYear;
    const rbTargets = radios($("rbTarget"), rb.targets.map(v => ({ value: v, label: String(v / 1e9), aria: v / 1e9 + " billion robots" })), v => { rbT = Number(v); renderRobots(); });
    const rbYears = radios($("rbYear"), rb.years.map(y => ({ value: y, label: String(y) })), v => { rbY = Number(v); renderRobots(); });
    const bigNum = n => n >= 999.5e6 ? trim(n / 1e9, 1) + " billion" : n >= 9.95e6 ? fmtInt(n / 1e6) + " million" : n >= 1e6 ? trim(n / 1e6, 1) + " million" : fmtInt(Math.round(n / 1000) * 1000);
    const timesOf = r => (r < 0.95 ? Math.round(r * 100) + "% of" : r < 1.05 ? "about the same as" : (r < 9.95 ? trim(r, 1) : fmtInt(r)) + " times");
    // the yearly multiple at which output, starting from the base year, adds up to the target
    function robotGrowth(target, steps) {
      let lo = 1.0001, hi = 50;
      for (let i = 0; i < 80; i++) { const g = (lo + hi) / 2; if ((rb.base * g * (Math.pow(g, steps) - 1)) / (g - 1) < target) lo = g; else hi = g; }
      return (lo + hi) / 2;
    }
    const impliedGrowth = v => Math.pow(v / rb.base, 1 / (rb.forecast.year - rb.baseYear));
    const twoSig = n => { const p = Math.pow(10, Math.floor(Math.log10(n)) - 1); return Math.round(n / p) * p; }; // a stylised path does not earn a third digit
    function renderRobots() {
      rbTargets.set(rbT); rbYears.set(rbY);
      const steps = rbY - rb.baseYear, avg = rbT / steps, g = robotGrowth(rbT, steps), last = rb.base * Math.pow(g, steps);
      const cars = rb.ladder.find(x => x.id === "cars"), fc = rb.ladder.find(x => x.id === "forecast");
      $("rbFigure").textContent = bigNum(avg);
      $("rbUnit").textContent = "robots a year, on average, from " + (rb.baseYear + 1) + " to " + rbY;
      $("rbText1").textContent = "That is " + timesOf(avg / cars.v) + " the world’s output of cars, trucks and buses, and " + timesOf(avg / fc.v) + " the highest forecast for humanoid robots in " + rb.forecast.year + ".";
      $("rbText2").textContent = "The average is the easy version, because production starts from about " + fmtInt(rb.base) + " a year. On a steady climb, output would have to multiply by " + trim(g, 1) + " every year for " + steps + " years, ending with about " + bigNum(twoSig(last)) + " built in " + rbY + " alone. Forecasts for " + rb.forecast.year + " work out at " + trim(impliedGrowth(rb.forecast.low), 1) + " to " + trim(impliedGrowth(rb.forecast.high), 1) + " times a year, for ten years.";
      const list = $("rbLadder"); clear(list);
      rb.ladder.map(x => ({ v: x.v, show: x.show, name: x.name }))
        .concat([{ v: avg, show: bigNum(avg), name: "Needed each year, on average", need: true }])
        .sort((x, y) => y.v - x.v)
        .forEach(x => list.appendChild(h("li", { class: x.need ? "is-need" : null }, [h("b", { text: x.show }), h("span", { text: x.name })])));
    }
    renderRobots();

    D.track.forEach(t => $("track").appendChild(h("div", { class: "track__item" }, [
      h("div", null, [h("span", { class: "track__when", text: t.when }), h("span", { class: "track__who", text: t.who })]),
      h("div", { class: "track__col" }, [h("b", { text: "What was said" }), t.said]),
      h("div", { class: "track__col" }, [h("b", { text: "What happened" }), t.happened, " ", chips(t.s)]),
      h("div", { class: "track__col track__col--lesson" }, [h("b", { text: "What it teaches" }), t.lesson])
    ])));

    D.method.forEach(t => $("methodList").appendChild(h("li", { text: t })));
    Object.keys(D.sources).filter(id => D.sources[id].kind !== "post").forEach(id => { const s = D.sources[id]; $("srcList").appendChild(h("li", { id: "src-" + id }, h("div", null, [s.url ? h("a", { href: s.url, target: "_blank", rel: "noopener", text: s.title }) : h("b", { text: s.title }), h("span", { text: s.org })]))); });
    D.postTopics.forEach(tp => $("postGroups").appendChild(h("section", { class: "posts__group" }, [
      h("h4", { class: "h4", text: tp.name }),
      h("ul", { class: "posts__list" }, Object.keys(D.sources).filter(id => D.sources[id].kind === "post" && D.sources[id].topic === tp.id).map(id => { const s = D.sources[id]; return h("li", { id: "src-" + id }, [
        h("a", { href: s.url, target: "_blank", rel: "noopener", text: s.title }),
        h("span", { text: "Post on X by " + s.org }),
        h("p", null, [s.note].concat(s.also ? [" Checked against: ", h("a", { href: s.also.url, target: "_blank", rel: "noopener", text: s.also.text }), "."] : []))
      ]); }))
    ])));
    const ids = Object.keys(D.sources), nPosts = ids.filter(id => D.sources[id].kind === "post").length;
    const words = ["No", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten", "Eleven", "Twelve"];
    $("postCount").textContent = words[nPosts] || String(nPosts);
    $("srcLink").textContent = (ids.length - nPosts) + " sources";
    $("refFolder").href = D.referenceFolder;
    $("compiled").textContent = D.meta.compiled;
    if (D.meta.updated) $("updated").textContent = ", last updated on " + D.meta.updated + ",";
  })();

  /* ----------------------------------------------------------------- theme */
  (function theme() {
    const btn = $("themeBtn"), root = document.documentElement;
    const isDark = () => root.getAttribute("data-theme") === "dark" || (!root.getAttribute("data-theme") && window.matchMedia && matchMedia("(prefers-color-scheme: dark)").matches);
    const bar = document.querySelector('meta[name="theme-color"]');
    const sync = () => {
      const d = isDark(); btn.textContent = d ? "Light mode" : "Dark mode"; btn.setAttribute("aria-pressed", d ? "true" : "false");
      // the phone browser's own toolbar takes the page colour
      const paper = getComputedStyle(root).getPropertyValue("--paper").trim(); if (bar && paper) bar.setAttribute("content", paper);
    };
    btn.addEventListener("click", () => { const next = isDark() ? "light" : "dark"; root.setAttribute("data-theme", next); try { localStorage.setItem("fjm-theme", next); } catch (e) { /* storage unavailable */ } sync(); });
    // follow the device when it switches between light and dark and no choice has been saved
    if (window.matchMedia) { const mq = matchMedia("(prefers-color-scheme: dark)"); if (mq.addEventListener) mq.addEventListener("change", sync); }
    sync();
  })();

  /* ---------------------------------------------------------------- render */
  // a table that scrolls sideways has to be reachable from the keyboard
  const SCROLL_NAMES = { glanceTable: "All six years at a glance", popTable: "Population table", tasksTable: "Model values table", tryTable: "Your settings table", fcTable: "Economists’ forecasts table", spTable: "Signposts table" };
  function markScrollables() {
    document.querySelectorAll(".tablewrap").forEach(el => {
      const scrolls = !el.hidden && el.scrollWidth > el.clientWidth + 1;
      if (scrolls) { el.setAttribute("tabindex", "0"); el.setAttribute("role", "region"); el.setAttribute("aria-label", (SCROLL_NAMES[el.id] || "Table") + ", scrolls sideways"); }
      else { el.removeAttribute("tabindex"); el.removeAttribute("role"); el.removeAttribute("aria-label"); }
    });
  }
  function renderAction() {
    const ul = $("actScen"); clear(ul);
    SC.forEach(s => ul.appendChild(h("li", { class: s.id === state.scen ? "is-on" : null }, [
      h("button", { type: "button", class: "actscen__btn", "aria-pressed": s.id === state.scen ? "true" : "false", on: { click: () => setState({ scen: s.id }, { announce: true }) } }, [h("i", { class: "key__line", style: "color:var(--sc-" + s.id + ")" }), s.name]),
      h("p", null, [D.actions.byScenario[s.id], " ", chips([], true)])
    ])));
  }

  // what not to do: seven habits on a line that loops. Built once; only the note on how long a lead lasts follows the scenario.
  const lp = D.loop;
  let loopIndex = 0;
  $("loopLede").append(lp.lede, " ", chips(lp.s));
  const loopPick = radios($("loopStops"), lp.stops.map((x, i) => ({ value: i, cls: "loop__stop", label: String(i + 1), aria: "Stop " + (i + 1) + ": " + x.name })), v => { loopIndex = Number(v); renderLoop(); });
  Array.from($("loopStops").children).forEach((b, i) => {   // evenly round the ring, from the top, clockwise
    const a = (i / lp.stops.length) * 2 * Math.PI - Math.PI / 2;
    b.style.left = (50 + 40 * Math.cos(a)).toFixed(2) + "%"; b.style.top = (50 + 40 * Math.sin(a)).toFixed(2) + "%";
  });
  function renderLoop(focus, lapped) {
    const n = lp.stops.length, x = lp.stops[loopIndex], box = $("loopStage"), hub = $("loopHub"), at = i => (i + n) % n;
    loopPick.set(loopIndex); clear(box); clear(hub);
    hub.append(h("span", { text: "Stop " + (loopIndex + 1) + " of " + n }), h("b", { text: x.name }));
    box.appendChild(h("h4", { class: "loop__name" }, [h("span", { class: "vent__num", text: String(loopIndex + 1) }), h("span", { text: x.name })]));
    box.appendChild(h("dl", { class: "vent__facts loop__facts" }, [
      h("div", null, [h("dt", { text: "The habit" }), h("dd", null, [x.habit, " ", chips(lp.s)])]),
      h("div", null, [h("dt", { text: "Checked" }), h("dd", null, [x.check.t, " ", chips(x.check.s, x.check.view)])]),
      h("div", { class: "loop__ask" }, [h("dt", { text: "The way off" }), h("dd", null, [x.ask, " ", chips([], true)])])
    ]));
    if (lapped) box.appendChild(h("p", { class: "loop__lap", text: lp.lap }));
    // back and forward, outside the announced panel so that focus can stay on them; the line has no end, so both always work
    const step = $("loopStep"); clear(step);
    const go = (d, cls) => h("button", { type: "button", class: cls, data: { dir: d }, on: { click: () => { const round = d > 0 && loopIndex === n - 1; loopIndex = at(loopIndex + d); renderLoop(d, round); } } },
      d < 0 ? "Back to " + (at(loopIndex - 1) + 1) : (loopIndex === n - 1 ? "Round again to 1: " : "Ride on to " + (loopIndex + 2) + ": ") + lp.stops[at(loopIndex + 1)].name);
    step.appendChild(go(-1, "stepbtn")); step.appendChild(go(1, "stepbtn stepbtn--next"));
    if (focus) step.querySelector('[data-dir="' + focus + '"]').focus();
  }
  renderLoop();
  ["counts", "questions"].forEach(k => {
    const b = lp.boards[k];
    $("loopBoards").appendChild(h("div", { class: "loop__board loop__board--" + k }, [
      h("h5", { class: "loop__boardh", text: b.h }), h("p", { class: "svc__sub" }, [b.p, " ", chips(lp.boards.s)]),
      h("ul", null, b.items.map(t => h("li", null, [h("i", { class: "loop__mark", "aria-hidden": "true" }), h("span", { text: t })])))
    ]));
  });
  lp.reading.forEach(o => $("loopReading").appendChild(h("li", null, [h("b", { text: o.t }), h("p", null, [o.p, " ", chips(o.s, true)])])));
  $("loopVia").textContent = lp.via;
  function renderLoopLead() {
    const el = $("loopLead"); clear(el);
    el.append(h("b", { text: "How long a lead in tools lasts, in the " + scen(state.scen).name + " scenario." }), " ", lp.lead[state.scen], " ", chips([], true));
  }

  // the nearest view: an essay's two speeds, measured. The claims, the reading and the table are built once;
  // the chart is redrawn when another path is chosen or the page changes width.
  const ts = D.twoSpeeds, gp = ts.gap;
  $("tsLede").append(ts.lede, " ", chips(ts.s));
  ts.claims.forEach(c => $("tsClaims").appendChild(h("li", null, [c, " ", chips(ts.s)])));
  ts.reading.forEach(o => $("tsReading").appendChild(h("li", null, [h("b", { text: o.h }), " ", o.t, " ", chips(o.s, true)])));
  $("tsVia").textContent = ts.via;
  $("paceTitle").textContent = gp.title; $("paceSub").textContent = gp.sub;
  $("paceNote").append(gp.note, " ", chips(gp.s, true));
  (function marks() {
    const heads = ["The essay expects", "Where it stands, December 2026", "It would count if"], t = h("table"), tb = h("tbody");
    t.appendChild(h("thead", null, h("tr", null, heads.map(x => h("th", { scope: "col", text: x })))));
    ts.marks.forEach(k => tb.appendChild(h("tr", null, [h("th", { scope: "row", text: k.name }), h("td", { "data-label": heads[1] }, [k.now.t + " ", chips(k.now.s)]), h("td", { "data-label": heads[2] }, [k.test + " ", chips([], true)])])));
    t.appendChild(tb); $("tsMarks").appendChild(t);
  })();
  // a trend is a straight line through the logarithms of the survey figures (least squares): steady growth by a fixed multiple
  const fitTrend = v => {
    const n = v.length, ys = v.map(Math.log), mx = (n - 1) / 2, my = ys.reduce((a, b) => a + b, 0) / n;
    const b = ys.reduce((a, y, i) => a + (i - mx) * (y - my), 0) / ys.reduce((a, y, i) => a + (i - mx) * (i - mx), 0);
    return { a: my - b * mx, b, at: t => Math.exp(my + b * (t - mx)), yearly: Math.exp(4 * b) };
  };
  const pace = (function () {
    const A = fitTrend(gp.all), L = fitTrend(gp.lead), n = gp.all.length, last = n - 1;
    const xs = Array.from({ length: Math.round((gp.until - gp.start) * 4) + 1 }, (_, i) => gp.start + i / 4);
    const ratio = L.at(last) / A.at(last), paths = {};
    // to become one group in T years, all workers must close the ratio while the leaders keep their own pace
    gp.options.forEach(o => {
      if (!o.years) return;
      const need = L.yearly * Math.pow(ratio, 1 / o.years), meet = last + o.years * 4;
      paths[o.id] = { need, meet, values: xs.map((_, i) => (i < last ? null : i <= meet ? A.at(last) * Math.pow(need, (i - last) / 4) : L.at(i))) };
    });
    return { A, L, n, last, xs, ratio, paths, lagQ: (Math.log(L.at(0)) - A.a) / A.b };   // lagQ: quarters until all workers reach where the leaders began
  })();
  const paceQ = i => "Q" + (((i + 3) % 4) + 1) + " " + (2024 + Math.floor((i + 3) / 4));   // the series begins in the fourth quarter of 2024
  const paceYear = i => 2024 + Math.floor((i + 3) / 4);
  const times = v => "×" + v.toFixed(2), pc1 = v => v.toFixed(1) + "%", pc0 = v => Math.round(v) + "%";
  // the key names every kind of line on the chart, so the dotted path joins it only while a path is shown
  const paceKeys = [
    h("span", { class: "key" }, [h("i", { class: "key__line", style: "color:var(--ink)" }), gp.names.all]),
    h("span", { class: "key" }, [h("i", { class: "key__line", style: "color:var(--ink-3)" }), gp.names.lead])];
  const paceKeyNeed = h("span", { class: "key" }, [h("i", { class: "key__line key__line--dots", style: "color:var(--ink)" }), gp.names.allShort + ", on the path chosen"]);
  const paceKeyNote = h("span", { class: "key" }, "Circles: survey figures. Dashes: the trend continued.");
  $("paceTable").appendChild(table(
    [{ label: "Quarter" }, { label: gp.names.all, num: true }, { label: gp.names.lead, num: true }, { label: "Ratio", num: true }],
    gp.quarters.map((q, i) => [q, pc1(gp.all[i]), pc1(gp.lead[i]), (gp.lead[i] / gp.all[i]).toFixed(1)])
      .concat([["Trend, a year", times(pace.A.yearly), times(pace.L.yearly), pace.ratio.toFixed(1)]])));
  let paceId = gp.options[0].id;
  const pacePick = radios($("pacePath"), gp.options.map(o => ({ value: o.id, label: o.label })), v => { paceId = v; renderPace(); });
  function renderPace() {
    const { A, L, n, last, xs, paths } = pace, o = gp.options.find(x => x.id === paceId), path = paths[paceId] || null;
    pacePick.set(paceId);
    const key = $("paceLegend"); clear(key); key.append(...paceKeys.concat(path ? [paceKeyNeed] : [], [paceKeyNote]));
    if (!path) {
      const then = last + 20, level = A.at(then), leadersThere = Math.ceil((Math.log(level) - L.a) / L.b);
      $("paceFigure").textContent = "About " + Math.round(pace.lagQ / 4) + " years";
      $("paceUnit").textContent = "is how far the average worker trails computer occupations";
      $("paceText1").textContent = "Both trends rise about a fifth a year: " + times(A.yearly) + " for all workers and " + times(L.yearly) + " for computer occupations. So the gap holds at about two to one, as it has since late 2024.";
      $("paceText2").textContent = "At this pace AI assists about " + pc0(level) + " of the average worker’s hours in " + paceYear(then) + ". Computer occupations pass that level in " + paceYear(leadersThere) + ".";
    } else {
      $("paceFigure").textContent = times(path.need) + " a year";
      $("paceUnit").textContent = "is how fast all workers’ hours of AI use would have to grow. Measured: " + times(A.yearly);
      $("paceText1").textContent = "To meet computer occupations in " + (o.years === 5 ? "five" : "two") + " years, the average must rise " + Math.round((path.need - 1) * 100) + "% a year while they keep their pace. The lines meet at about " + pc0(L.at(path.meet)) + " of hours in " + paceYear(path.meet) + ".";
      $("paceText2").textContent = "First check: about " + pc1(A.at(last) * path.need) + " of hours in the third quarter of 2027. The measured pace gives " + pc1(A.at(last) * A.yearly) + ".";
    }
    C.paceChart($("paceChart"), {
      xs, measured: n, yMax: 32, yTicks: [0, 10, 20, 30],
      series: [{ id: "lead", name: gp.names.leadShort, survey: gp.lead, trend: xs.map((_, i) => L.at(i)) }, { id: "all", name: gp.names.allShort, survey: gp.all, trend: xs.map((_, i) => A.at(i)) }],
      path: path ? { values: path.values, meet: path.meet } : null,
      lag: path ? null : { y: L.at(0), i0: 0, i1: pace.lagQ, label: "about " + Math.round(pace.lagQ / 4) + " years" },
      label: "Line chart: share of US work hours in which generative AI is used, for computer and mathematical occupations and for all employed adults. Survey figures from late 2024 to the third quarter of 2026, and trends continued to 2031. Use the arrow keys to read values, or open the table below.",
      tooltip: i => i < n
        ? { title: paceQ(i) + ", survey", rows: [{ key: "lead", value: pc1(gp.lead[i]), label: gp.names.leadShort }, { key: "all", value: pc1(gp.all[i]), label: gp.names.allShort }], foot: "Trends: " + pc1(L.at(i)) + " and " + pc1(A.at(i)) }
        : { title: paceQ(i) + ", trend continued", rows: [{ key: "lead", value: pc1(L.at(i)), label: gp.names.leadShort }, { key: "all", value: pc1(A.at(i)), label: gp.names.allShort }].concat(path ? [{ key: "need", value: pc1(path.values[i]), label: gp.names.allShort + ", on the path chosen" }] : []), foot: "of work hours" }
    });
  }

  // starting over: an essay's four kinds of protection, tested, and three ways of beginning again on one time line
  const rs = D.restart, rsKinds = [];
  $("restartLede").append(rs.lede, " ", chips(rs.s));
  rs.kinds.forEach(k => {
    const details = h("details", { class: "vent__idea restart__kind" }, [
      h("summary", null, [
        h("span", { class: "vent__name restart__kname" }, [h("b", { text: k.name }), h("small", { text: k.covers })]),
        h("span", { class: "vent__fit" }, [h("i", { class: "vent__mark vent__mark--" + k.verdict.mark, "aria-hidden": "true" }), h("span", { text: k.verdict.label })]),
        h("span", { class: "vent__chev", "aria-hidden": "true" })
      ]),
      h("div", { class: "vent__body" }, [
        h("dl", { class: "vent__facts" }, [
          h("div", null, [h("dt", { text: "The essay’s case" }), h("dd", null, [k.claim, " ", chips(rs.s)])]),
          h("div", null, [h("dt", { text: "Checked" }), h("dd", null, [k.check.t, " ", chips(k.check.s, k.check.view)])])
        ]),
        h("p", { class: "vent__note" }, [h("b", { text: k.verdict.label + "." }), " ", k.verdict.t, " ", chips([], true)])
      ])
    ]);
    rsKinds.push(details);
    $("restartKinds").appendChild(h("li", null, details));
  });
  const rsAll = $("restartAll"), rsAllOpen = () => rsKinds.every(d => d.open);
  const syncRsAll = () => { rsAll.textContent = rsAllOpen() ? "Close all" : "Open all four"; };
  rsAll.addEventListener("click", () => { const open = !rsAllOpen(); rsKinds.forEach(d => { d.open = open; }); syncRsAll(); });
  rsKinds.forEach(d => d.addEventListener("toggle", syncRsAll));
  window.addEventListener("beforeprint", () => rsKinds.forEach(d => { d.open = true; }));
  // the line diagram: the present work runs along the top of each lane and ends at `stop`; the next thing runs
  // below it, dashed while it is being learned and solid once it pays. Positions are percentages of two years.
  const rsAt = (el, from, to) => { el.style.left = from + "%"; if (to !== undefined) el.style.width = (to - from) + "%"; return el; };
  $("restartWaysSub").textContent = rs.ways.sub;
  rs.ways.options.forEach(o => {
    const stop = rs.ways.stop, pays = o.next.find(x => x.kind === "pay"), marks = [];
    if (o.gap) marks.push(rsAt(h("i", { class: "restart__gap" }), o.gap[0], o.gap[1]));
    marks.push(rsAt(h("i", { class: "restart__bar restart__bar--now" }), 0, stop));
    o.next.forEach(x => marks.push(rsAt(h("i", { class: "restart__bar restart__bar--" + x.kind + (x.dropped ? " is-dropped" : "") }), x.from, x.to)));
    // where the old line ends and the new one starts to pay: one interchange if they meet, two stations if they do not
    if (pays && pays.from === stop) marks.push(rsAt(h("i", { class: "restart__change" }), stop));
    else { marks.push(rsAt(h("i", { class: "restart__stn restart__stn--now" }), stop)); if (pays) marks.push(rsAt(h("i", { class: "restart__stn restart__stn--next" }), pays.from)); }
    $("restartWays").appendChild(h("li", { class: "restart__way restart__way--" + o.id }, [
      h("div", { class: "restart__wayhead" }, [h("h5", { class: "restart__wayname", text: o.name }), h("p", { text: o.caption })]),
      h("div", { class: "restart__lane", "aria-hidden": "true" }, marks)
    ]));
  });
  document.querySelectorAll(".restart__tick").forEach(t => { t.style.left = t.dataset.at + "%"; });
  $("restartRoutineP").append(rs.routine.p, " ", chips(rs.routine.s));
  rs.routine.items.forEach(o => $("restartRoutine").appendChild(h("li", null, [
    h("b", { text: o.t }), h("p", { text: o.p }),
    o.check ? h("p", { class: "restart__checked" }, [o.check.t, " ", chips(o.check.s, o.check.view)]) : null
  ])));
  rs.reading.forEach(o => $("restartReading").appendChild(h("li", null, [h("b", { text: o.t }), h("p", null, [o.p, " ", chips(o.s, true)])])));
  $("restartVia").textContent = rs.via;
  function renderRestartClock() {
    const el = $("restartClock"); clear(el);
    el.append(h("b", { text: "The essay’s eighteen months, in the " + scen(state.scen).name + " scenario." }), " ", rs.clock[state.scen], " ", chips([], true));
  }

  // working for yourself: ten ideas from a shared post. Built once; the verdicts follow the scenario.
  const vent = D.ventures, ventIdeas = [];
  $("ventLede").append(vent.lede, " ", chips(vent.s));
  const ventScen = radios($("ventScen"), SC.map(s => ({ value: s.id, label: s.name })), v => setState({ scen: v }, { announce: true }));
  vent.groups.forEach(g => {
    const list = h("ol", { class: "vent__list", start: String(ventIdeas.length + 1) });
    g.ideas.forEach(o => {
      const n = ventIdeas.length + 1;
      const mark = h("i", { class: "vent__mark", "aria-hidden": "true" }), label = h("span"), note = h("p", { class: "vent__note" });
      const details = h("details", { class: "vent__idea" }, [
        h("summary", null, [h("span", { class: "vent__num", text: String(n) }), h("span", { class: "vent__name", text: o.name }), h("span", { class: "vent__fit" }, [mark, label]), h("span", { class: "vent__chev", "aria-hidden": "true" })]),
        h("div", { class: "vent__body" }, [
          h("dl", { class: "vent__facts" }, [
            h("div", null, [h("dt", { text: "The post’s idea" }), h("dd", null, [o.what, " ", chips(vent.s)])]),
            h("div", null, [h("dt", { text: "Checked" }), h("dd", null, [o.check.t, " ", chips(o.check.s, o.check.view), o.more ? h("a", { class: "vent__more", href: o.more.href, text: "See " + o.more.label }) : null])]),
            o.catch ? h("div", null, [h("dt", { text: "The catch" }), h("dd", null, [o.catch.t, " ", chips(o.catch.s, o.catch.view)])]) : null
          ]),
          note
        ])
      ]);
      ventIdeas.push({ o, mark, label, note, details });
      list.appendChild(h("li", null, details));
    });
    $("ventGroups").appendChild(h("section", { class: "vent__group" }, [
      h("div", { class: "vent__ghead" }, [h("h4", { class: "vent__gname", text: g.name }), h("p", { class: "vent__gtext" }, [g.t, " ", chips(g.s, g.view)])]),
      list
    ]));
  });
  vent.reading.forEach(o => $("ventReading").appendChild(h("li", null, [h("b", { text: o.t }), h("p", null, [o.p, " ", chips(o.s, true)])])));
  $("ventVia").textContent = vent.via;
  const ventAll = $("ventAll"), ventAllOpen = () => ventIdeas.every(x => x.details.open);
  const syncVentAll = () => { ventAll.textContent = ventAllOpen() ? "Close all" : "Open all ten"; };
  ventAll.addEventListener("click", () => { const open = !ventAllOpen(); ventIdeas.forEach(x => { x.details.open = open; }); syncVentAll(); });
  ventIdeas.forEach(x => x.details.addEventListener("toggle", syncVentAll));
  window.addEventListener("beforeprint", () => ventIdeas.forEach(x => { x.details.open = true; }));   // closed rows would not print
  function renderVentures() {
    const name = scen(state.scen).name, counts = {};
    ventScen.set(state.scen);
    ventIdeas.forEach(x => {
      const fit = x.o.fit[state.scen], text = typeof x.o.note === "string" ? x.o.note : x.o.note[state.scen];
      counts[fit] = (counts[fit] || 0) + 1;
      x.mark.className = "vent__mark vent__mark--" + fit;
      x.label.textContent = vent.fitLabels[fit];
      clear(x.note);
      x.note.append(h("b", { text: name + " scenario: " + vent.fitLabels[fit].toLowerCase() + "." }), " ", text, " ", fit === "none" ? "" : chips([], true));
    });
    const tally = $("ventTally"); clear(tally);
    vent.fitOrder.forEach(k => tally.appendChild(h("li", { class: counts[k] ? null : "is-none" }, [h("i", { class: "vent__mark vent__mark--" + k, "aria-hidden": "true" }), h("b", { text: String(counts[k] || 0) }), vent.fitLabels[k]])));
  }
  function render() { renderHero(); renderGlance(); renderOutlook(); renderPeople(); renderJobs(); renderFinanceScenario(); renderReasoning(); renderAction(); renderPace(); renderLoopLead(); renderRestartClock(); renderVentures(); markScrollables(); }

  // first paint: draw the route with its one orchestrated entrance
  const reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  route.build(!reduce);
  if (!reduce) { $("route").classList.add("is-drawing"); setTimeout(() => $("route").classList.remove("is-drawing"), 2400); }
  render();

  // the compact strip appears once the main controls have scrolled out of view
  // (a scroll check, not an IntersectionObserver: jumps via anchor links skip the observer)
  const syncStrip = (function strip() {
    const sw = $("scenSwitch"), el = $("strip"); let ticking = false;

    // section menu: the button names the section in view, the list jumps to any of them
    const btn = $("navBtn"), menu = $("navMenu"), now = $("navNow");
    const links = Array.from(menu.querySelectorAll("a"));
    const stops = links.map(a => ({ a, li: a.parentNode, sec: document.getElementById(a.getAttribute("href").slice(1)), top: a.parentNode.parentNode.classList.contains("navmenu__list") }));
    let here = null, hereSub = null;
    const setOpen = open => {
      menu.hidden = !open; btn.setAttribute("aria-expanded", open ? "true" : "false");
      // on a short screen the list scrolls: bring the current stop into view
      if (open && here && menu.scrollHeight > menu.clientHeight) menu.scrollTop = Math.max(0, here.li.offsetTop - menu.clientHeight / 2);
    };
    btn.addEventListener("click", () => setOpen(menu.hidden));
    menu.addEventListener("click", e => { if (e.target.closest("a")) setOpen(false); });
    document.addEventListener("pointerdown", e => { if (!menu.hidden && !e.target.closest(".strip__nav")) setOpen(false); });
    document.addEventListener("keydown", e => { if (e.key === "Escape" && !menu.hidden) { setOpen(false); btn.focus(); } });
    el.addEventListener("focusout", e => { if (!menu.hidden && e.relatedTarget && !e.relatedTarget.closest(".strip__nav")) setOpen(false); });
    function locate() {
      const line = el.offsetHeight + 28; let sec = stops[0], sub = null;
      stops.forEach(s => { const r = s.sec.getBoundingClientRect(); if (s.top) { if (r.top <= line) sec = s; } else if (r.top <= line && r.bottom > line) sub = s; });
      if (sec !== here) {
        if (here) { here.li.classList.remove("is-here"); here.a.removeAttribute("aria-current"); }
        here = sec; sec.li.classList.add("is-here"); sec.a.setAttribute("aria-current", "location");
        now.textContent = sec.a.querySelector("b").textContent;
      }
      if (sub !== hereSub) { if (hereSub) hereSub.li.classList.remove("is-here"); hereSub = sub; if (sub) sub.li.classList.add("is-here"); }
    }

    const sync = () => { ticking = false; const r = sw.getBoundingClientRect(); el.hidden = r.width === 0 || r.bottom > 40; if (el.hidden) setOpen(false); else locate(); };
    window.addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(sync); } }, { passive: true });
    sync();
    return sync;
  })();

  // Redraw the width-dependent pieces whenever the route's own width changes. Watching the
  // element, not just the window, also covers a page that was laid out while it was hidden
  // (zero width) and is shown later without any window resize.
  const canvas = $("routeCanvas");
  let lastW = Math.round(canvas.clientWidth), timer = null;
  function relayout() {
    const w = Math.round(canvas.clientWidth);
    if (w === 0 || w === lastW) return;
    lastW = w; clearTimeout(timer);
    timer = setTimeout(() => { $("route").classList.remove("is-drawing"); route.build(false); render(); syncStrip(); }, 120);
  }
  if (window.ResizeObserver) new ResizeObserver(relayout).observe(canvas);
  window.addEventListener("resize", relayout);
})();

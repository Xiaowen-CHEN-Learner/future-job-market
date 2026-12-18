/*
 * Small SVG chart helpers, written for this site. No dependencies.
 * Conventions: 2px lines, hairline solid grid, direct labels used sparingly,
 * a crosshair + tooltip on every line chart, keyboard access to the same values,
 * and labels inserted with textContent only.
 */
(function () {
  "use strict";
  const NS = "http://www.w3.org/2000/svg";

  function svg(tag, attrs, parent) {
    const el = document.createElementNS(NS, tag);
    if (attrs) for (const k in attrs) if (attrs[k] !== null && attrs[k] !== undefined) el.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(el);
    return el;
  }
  function text(parent, str, attrs) { const t = svg("text", attrs, parent); t.textContent = str; return t; }
  function clear(node) { while (node.firstChild) node.removeChild(node.firstChild); }
  // axis ticks on round numbers (1, 2, 2.5 or 5 times a power of ten), about five intervals
  function niceTicks(max) {
    if (!(max > 0)) return { yMax: 1, ticks: [0, 0.5, 1] };
    const rough = max / 5, p = Math.pow(10, Math.floor(Math.log10(rough))), m = rough / p;
    const step = (m <= 1 ? 1 : m <= 2 ? 2 : m <= 2.5 ? 2.5 : m <= 5 ? 5 : 10) * p;
    const n = Math.max(1, Math.ceil(max / step - 1e-9)), ticks = [];
    for (let i = 0; i <= n; i++) ticks.push(i * step);
    return { yMax: n * step, ticks };
  }

  /* ------------------------------------------------------------ tooltip */
  const tipEl = () => document.getElementById("tip");
  const tip = {
    show(clientX, clientY, data) {
      const el = tipEl(); if (!el) return;
      clear(el);
      if (data.title) { const t = document.createElement("div"); t.className = "tip__title"; t.textContent = data.title; el.appendChild(t); }
      (data.rows || []).forEach(r => {
        const row = document.createElement("div"); row.className = "tip__row";
        const key = document.createElement("i"); key.className = "tip__key tip__key--" + (r.key || "none"); row.appendChild(key);
        const b = document.createElement("b"); b.textContent = r.value; row.appendChild(b);
        const s = document.createElement("span"); s.textContent = r.label; row.appendChild(s);
        el.appendChild(row);
      });
      if (data.foot) { const f = document.createElement("div"); f.className = "tip__foot"; f.textContent = data.foot; el.appendChild(f); }
      el.hidden = false;
      const pad = 14, w = el.offsetWidth, h = el.offsetHeight;
      let x = clientX + pad, y = clientY + pad;
      if (x + w > window.innerWidth - 8) x = clientX - w - pad;
      if (x < 8) x = 8;
      if (y + h > window.innerHeight - 8) y = clientY - h - pad;
      if (y < 8) y = 8;
      el.style.left = x + "px"; el.style.top = y + "px";
    },
    hide() { const el = tipEl(); if (el) el.hidden = true; }
  };

  /* ---------------------------------------------------------- sparkline */
  function spark(container, values, idx) {
    clear(container);
    const w = 120, h = 26, pad = 4;
    const s = svg("svg", { viewBox: `0 0 ${w} ${h}`, preserveAspectRatio: "none", "aria-hidden": "true", focusable: "false" }, container);
    const min = Math.min.apply(null, values), max = Math.max.apply(null, values), span = max - min || 1;
    const x = i => pad + (i * (w - 2 * pad)) / (values.length - 1);
    const y = v => h - pad - ((v - min) / span) * (h - 2 * pad);
    svg("polyline", { class: "spark-line", points: values.map((v, i) => x(i).toFixed(1) + "," + y(v).toFixed(1)).join(" "), "vector-effect": "non-scaling-stroke" }, s);
    // the dot is drawn in an overlay so that it stays round when the line stretches
    const dot = document.createElement("span");
    dot.style.cssText = `position:absolute;left:${(x(idx) / w) * 100}%;top:${y(values[idx])}px;width:9px;height:9px;margin:-4.5px 0 0 -4.5px;border-radius:50%;background:var(--signal);border:1.5px solid var(--ink);`;
    container.style.position = "relative";
    container.appendChild(dot);
  }

  /* ------------------------------------------------- shared line scaffolding */
  function frame(container, opts) {
    clear(container);
    const W = Math.max(280, Math.round(container.clientWidth || 600));
    const compact = W < 480;
    const m = { l: opts.left || 44, r: opts.right || 22, t: opts.top || 18, b: 30 };
    const H = (opts.height || (compact ? 250 : 310)) + (m.t - 18); // a taller top margin does not shrink the plot
    const root = svg("svg", { viewBox: `0 0 ${W} ${H}`, width: W, height: H, role: "img", tabindex: "0", "aria-label": opts.label || "Chart" }, container);
    const [x0, x1] = opts.xDomain, yMax = opts.yMax;
    const sx = v => m.l + ((v - x0) / (x1 - x0)) * (W - m.l - m.r);
    const sy = v => H - m.b - (v / yMax) * (H - m.t - m.b);
    const ax = svg("g", { class: "ax" }, root);
    (opts.yTicks || []).forEach(tk => {
      svg("line", { class: tk.v === 0 ? "base" : "gridl", x1: m.l, x2: W - m.r, y1: sy(tk.v), y2: sy(tk.v) }, ax);
      text(ax, tk.label, { x: m.l - 8, y: sy(tk.v) + 4, "text-anchor": "end" });
    });
    // the first and last year labels hang inwards from the plot edges, unless the
    // ticks are so close together that they would run into their neighbours
    const xt = opts.xTicks || [], tight = xt.length > 1 && sx(xt[1]) - sx(xt[0]) < 48;
    xt.forEach(v => {
      svg("line", { class: "base", x1: sx(v), x2: sx(v), y1: H - m.b, y2: H - m.b + 4 }, ax);
      text(ax, String(v), { x: sx(v), y: H - m.b + 18, "text-anchor": tight ? "middle" : v === x0 ? "start" : v === x1 ? "end" : "middle" });
    });
    return { root, W, H, m, sx, sy, compact };
  }

  function hoverLayer(f, xs, onIndex, onLeave) {
    const { root, W, H, m, sx } = f;
    const cross = svg("line", { class: "cross", y1: m.t - 4, y2: H - m.b, x1: 0, x2: 0, visibility: "hidden" }, root);
    const hit = svg("rect", { x: m.l - 6, y: 0, width: W - m.l - m.r + 12, height: H, fill: "transparent" }, root);
    let cur = -1;
    const nearest = px => { let best = 0, d = Infinity; xs.forEach((v, i) => { const dd = Math.abs(sx(v) - px); if (dd < d) { d = dd; best = i; } }); return best; };
    function set(i, cx, cy) {
      cur = i;
      cross.setAttribute("x1", sx(xs[i])); cross.setAttribute("x2", sx(xs[i])); cross.setAttribute("visibility", "visible");
      onIndex(i, cx, cy);
    }
    function leave() { cur = -1; cross.setAttribute("visibility", "hidden"); tip.hide(); if (onLeave) onLeave(); }
    hit.addEventListener("pointermove", e => {
      const r = root.getBoundingClientRect();
      const px = ((e.clientX - r.left) / r.width) * W;
      set(nearest(px), e.clientX, e.clientY);
    });
    hit.addEventListener("pointerleave", leave);
    root.addEventListener("keydown", e => {
      if (e.key !== "ArrowLeft" && e.key !== "ArrowRight" && e.key !== "Home" && e.key !== "End") return;
      e.preventDefault();
      let i = cur < 0 ? (f.startIndex || 0) : cur;
      if (e.key === "ArrowLeft") i = Math.max(0, i - 1);
      if (e.key === "ArrowRight") i = Math.min(xs.length - 1, i + 1);
      if (e.key === "Home") i = 0;
      if (e.key === "End") i = xs.length - 1;
      const r = root.getBoundingClientRect();
      set(i, r.left + (sx(xs[i]) / W) * r.width, r.top + r.height * 0.3);
    });
    root.addEventListener("blur", leave);
    return { cross };
  }

  /* ------------------------------------------------ single-series line chart
   * opts: { years, values, markYear, label, yFormat(v), valueFormat(v), tooltip(i) -> {title, rows, foot} }
   */
  function lineChart(container, opts) {
    const years = opts.years, vals = opts.values;
    const nice = niceTicks(Math.max.apply(null, vals) * 1.04), yMax = nice.yMax;
    const yTicks = nice.ticks.map(v => ({ v, label: opts.yFormat(v) }));
    const f = frame(container, { xDomain: [years[0], years[years.length - 1]], yMax, yTicks, xTicks: opts.xTicks, label: opts.label, left: 50, right: 26 });
    const { root, sx, sy, H, m } = f;
    const pts = vals.map((v, i) => [sx(years[i]), sy(v)]);
    svg("path", { class: "area", d: "M" + pts.map(p => p[0].toFixed(1) + "," + p[1].toFixed(1)).join("L") + `L${pts[pts.length - 1][0].toFixed(1)},${sy(0)}L${pts[0][0].toFixed(1)},${sy(0)}Z` }, root);
    svg("path", { class: "ln ln--ink", d: "M" + pts.map(p => p[0].toFixed(1) + "," + p[1].toFixed(1)).join("L") }, root);

    // direct labels: the start value (soft) and the selected year (strong).
    // Each sits just above the highest point the line reaches underneath it, so a
    // rising line never runs through its own label.
    const width = (el, str) => { let w = 0; try { w = el.getComputedTextLength(); } catch (e) { w = 0; } return w > 0 ? w : str.length * 7; };
    const lineY = px => {
      if (px <= pts[0][0]) return pts[0][1];
      for (let i = 1; i < pts.length; i++) if (px <= pts[i][0]) { const a = pts[i - 1], b = pts[i]; return a[1] + ((b[1] - a[1]) * (px - a[0])) / (b[0] - a[0]); }
      return pts[pts.length - 1][1];
    };
    const topOf = (xa, xb) => pts.reduce((y, p) => (p[0] > xa && p[0] < xb ? Math.min(y, p[1]) : y), Math.min(lineY(xa), lineY(xb)));
    const bottomOf = (xa, xb) => pts.reduce((y, p) => (p[0] > xa && p[0] < xb ? Math.max(y, p[1]) : y), Math.max(lineY(xa), lineY(xb)));
    const mi = years.indexOf(opts.markYear);
    const firstStr = opts.valueFormat(vals[0]);
    const first = text(root, firstStr, { class: "lbl lbl--soft halo", x: pts[0][0] + 6, y: 0, "text-anchor": "start" });
    const firstBox = { x0: pts[0][0] + 6, x1: pts[0][0] + 6 + width(first, firstStr) };
    firstBox.y = topOf(firstBox.x0 - 3, firstBox.x1 + 5) - 8;
    first.setAttribute("y", firstBox.y);
    if (mi > 0) {
      svg("line", { class: "marker", x1: pts[mi][0], x2: pts[mi][0], y1: m.t - 4, y2: H - m.b }, root);
      svg("circle", { class: "dot dot--here", cx: pts[mi][0], cy: pts[mi][1], r: 5.5 }, root);
      const str = opts.valueFormat(vals[mi]) + " in " + opts.markYear;
      const lab = text(root, str, { class: "lbl halo", x: 0, y: 0 });
      const w = width(lab, str), toLeft = pts[mi][0] + 9 + w > f.W - 2;
      const x0 = toLeft ? pts[mi][0] - 9 - w : pts[mi][0] + 9, x1 = x0 + w;
      let y = Math.min(topOf(x0 - 4, x1 + 4) - 8, pts[mi][1] - 11);
      // where a steep line would push the label far above its dot, tuck it under the line instead
      const under = Math.max(bottomOf(x0 - 4, x1 + 4) + 19, pts[mi][1] + 21);
      if (pts[mi][1] - y > 26 && under < H - m.b - 6) y = under;
      lab.setAttribute("x", toLeft ? x1 : x0); lab.setAttribute("text-anchor", toLeft ? "end" : "start"); lab.setAttribute("y", y);
      // the start label gives way when the marker or its label comes too close
      const crowded = pts[mi][0] < firstBox.x1 + 10 || (x0 < firstBox.x1 + 10 && Math.abs(y - firstBox.y) < 17);
      if (crowded) first.setAttribute("visibility", "hidden");
    }
    const hoverDot = svg("circle", { class: "dot dot--ink", r: 4.5, visibility: "hidden" }, root);
    f.startIndex = Math.max(0, mi);
    hoverLayer(f, years, (i, cx, cy) => {
      hoverDot.setAttribute("cx", pts[i][0]); hoverDot.setAttribute("cy", pts[i][1]); hoverDot.setAttribute("visibility", "visible");
      tip.show(cx, cy, opts.tooltip(i));
    }, () => hoverDot.setAttribute("visibility", "hidden"));
  }

  /* ---------------------------------------------------- scenario curve chart
   * opts: { years (annual), series: [{id, name, values, half, on}], markYear, tooltip(i), label }
   */
  function curveChart(container, opts) {
    const years = opts.years;
    const yTicks = [0, 0.25, 0.5, 0.75, 1].map(v => ({ v, label: Math.round(v * 100) + "%" }));
    // extra room above the plot for the flag that names the selected year
    const f = frame(container, { xDomain: [years[0], years[years.length - 1]], yMax: 1, yTicks, xTicks: opts.xTicks, label: opts.label, left: 44, right: 22, top: 32, height: opts.height });
    const { root, sx, sy, W, H, m, compact } = f;
    const width = (el, str) => { let w = 0; try { w = el.getComputedTextLength(); } catch (e) { w = 0; } return w > 0 ? w : str.length * 6.6; };
    // the assumed ceiling
    svg("line", { class: "capline", x1: m.l, x2: W - m.r, y1: sy(opts.cap), y2: sy(opts.cap) }, root);

    const path = vals => "M" + vals.map((v, i) => sx(years[i]).toFixed(1) + "," + sy(v).toFixed(1)).join("L");
    // draw the unselected lines first so that the selected one sits on top
    const order = opts.series.slice().sort((a, b) => (a.on ? 1 : 0) - (b.on ? 1 : 0));
    order.forEach(s => svg("path", { class: "ln ln--" + s.id + (s.on ? " is-on" : ""), d: path(s.values) }, root));
    // direct labels at each curve's 50% crossing, where the curves are furthest apart
    // (on narrow charts they would collide, so the legend above carries identity alone)
    if (!compact) opts.series.forEach(s => {
      if (s.half < years[0] + 3 || s.half > years[years.length - 1]) return;
      text(root, s.name, { class: "lbl halo" + (s.on ? "" : " lbl--soft"), x: sx(s.half) - 8, y: sy(0.5) - 7, "text-anchor": "end" });
    });
    // the selected year: a marker line with a flag at its top. The value is not
    // written beside the dot, because early on the three curves run too close together.
    const mi = years.indexOf(opts.markYear);
    const mx = mi >= 0 ? sx(years[mi]) : null;
    if (mi >= 0) {
      svg("line", { class: "marker", x1: mx, x2: mx, y1: 8, y2: H - m.b }, root);
      order.forEach(s => svg("circle", { class: "dot dot--" + s.id, cx: mx, cy: sy(s.values[mi]), r: s.on ? 5.5 : 4 }, root));
      const sel = opts.series.find(s => s.on);
      if (sel) {
        const str = sel.name + ": " + Math.round(sel.values[mi] * 100) + "% in " + years[mi];
        const flag = text(root, str, { class: "lbl", x: mx + 7, y: 19, "text-anchor": "start" });
        if (mx + 7 + width(flag, str) > W - 4) { flag.setAttribute("x", mx - 7); flag.setAttribute("text-anchor", "end"); }
      }
    }
    // the ceiling label moves to the right of the marker line when the line would cross it
    const capStr = compact ? "Ceiling assumed: 85%" : "Ceiling assumed in every path: 85%";
    const capLbl = text(root, capStr, { class: "lbl lbl--soft halo", x: m.l + 6, y: sy(opts.cap) - 6, "text-anchor": "start" });
    const capW = width(capLbl, capStr);
    if (mx !== null && mx > m.l + 1 && mx < m.l + 6 + capW + 8 && mx + 8 + capW <= W - m.r) capLbl.setAttribute("x", mx + 8);
    const dots = opts.series.map(s => svg("circle", { class: "dot dot--" + s.id, r: 4, visibility: "hidden" }, root));
    f.startIndex = Math.max(0, mi);
    hoverLayer(f, years, (i, cx, cy) => {
      opts.series.forEach((s, k) => { dots[k].setAttribute("cx", sx(years[i])); dots[k].setAttribute("cy", sy(s.values[i])); dots[k].setAttribute("visibility", "visible"); });
      tip.show(cx, cy, opts.tooltip(i));
    }, () => dots.forEach(d => d.setAttribute("visibility", "hidden")));
  }

  /* ------------------------------------------- two trends and the gap between them
   * Survey figures as dots, a fitted trend through them (solid while there are figures, dashed beyond),
   * and either the gap between the trends, read as time, or the path that would close it.
   * opts: { xs (decimal years, quarterly), measured (how many of xs have survey figures), yMax, yTicks,
   *         series: [{ id, name, survey, trend }], path: null | { values, meet }, lag: null | { y, i0, i1, label },
   *         label, tooltip(i) -> {title, rows, foot} }
   */
  function paceChart(container, opts) {
    const xs = opts.xs, n = opts.measured, end = xs.length - 1;
    const wide = Math.max(280, Math.round(container.clientWidth || 600)) >= 480;
    const first = Math.ceil(xs[0]), lastYear = Math.floor(xs[end]), xTicks = [];
    for (let y = first; y <= lastYear; y += wide ? 1 : 2) xTicks.push(y);
    const f = frame(container, { xDomain: [xs[0], xs[end]], yMax: opts.yMax, yTicks: opts.yTicks.map(v => ({ v, label: v + "%" })), xTicks, label: opts.label, left: 40, right: 14, top: 22 });
    const { root, sx, sy, W, m, compact } = f;
    const xi = i => sx(xs[0] + i / 4);   // a position between two quarters
    const seg = (vals, from, to) => { const pts = []; for (let i = from; i <= to; i++) if (vals[i] !== null && vals[i] !== undefined) pts.push(sx(xs[i]).toFixed(1) + "," + sy(vals[i]).toFixed(1)); return "M" + pts.join("L"); };
    opts.series.forEach(s => {
      svg("path", { class: "ln ln--" + s.id, d: seg(s.trend, 0, n - 1) }, root);
      svg("path", { class: "ln ln--" + s.id + " ln--dash", d: seg(s.trend, n - 1, end) }, root);
    });
    if (opts.lag) {
      // a dimension line: from where the leaders were to where the others reach the same level
      const y = sy(opts.lag.y), x0 = xi(opts.lag.i0), x1 = xi(opts.lag.i1);
      svg("line", { class: "lagline", x1: x0, x2: x1, y1: y, y2: y }, root);
      [x0, x1].forEach(x => svg("line", { class: "lagline", x1: x, x2: x, y1: y - 5, y2: y + 5 }, root));
      text(root, opts.lag.label, { class: "lbl halo halo--wide", x: (x0 + x1) / 2, y: y + 4, "text-anchor": "middle" });
    }
    opts.series.forEach(s => s.survey.forEach((v, i) => svg("circle", { class: "pt pt--" + s.id, cx: sx(xs[i]), cy: sy(v), r: compact ? 2.6 : 3.2 }, root)));
    if (opts.path) {
      svg("path", { class: "ln ln--need", d: seg(opts.path.values, n - 1, opts.path.meet) }, root);
      svg("circle", { class: "dot dot--here", cx: sx(xs[opts.path.meet]), cy: sy(opts.path.values[opts.path.meet]), r: 5.5 }, root);
    }
    // direct labels at the right-hand end of each trend; a narrow chart leaves identity to the legend
    if (!compact) opts.series.forEach((s, k) => text(root, s.name, { class: "lbl halo" + (k === 0 ? " lbl--soft" : ""), x: W - m.r - 2, y: sy(s.trend[end]) - 9, "text-anchor": "end" }));
    const dots = opts.series.map(s => svg("circle", { class: "dot dot--" + s.id, r: 4, visibility: "hidden" }, root));
    f.startIndex = n - 1;
    hoverLayer(f, xs, (i, cx, cy) => {
      opts.series.forEach((s, k) => { dots[k].setAttribute("cx", sx(xs[i])); dots[k].setAttribute("cy", sy(i < n ? s.survey[i] : s.trend[i])); dots[k].setAttribute("visibility", "visible"); });
      tip.show(cx, cy, opts.tooltip(i));
    }, () => dots.forEach(d => d.setAttribute("visibility", "hidden")));
  }

  /* -------------------------------------------------------------- route map
   * A schematic, not a data chart: three lines leave "today" together and
   * spread further apart at every stop. build() draws; update() moves the marker.
   */
  function routeMap(canvas, cfg) {
    const order = ["rapid", "steady", "gradual"]; // top to bottom
    let geo = null, here = null, paths = {}, stops = [], ends = {};

    function build(animate) {
      clear(canvas); paths = {}; stops = []; ends = {};
      const W = Math.max(300, Math.round(canvas.clientWidth));
      // the same breakpoint as the stylesheet, which hides the scenario names at the line ends
      const compact = W < 640 || !!(window.matchMedia && window.matchMedia("(max-width: 46rem)").matches);
      const padL = compact ? 26 : 40, padR = compact ? 24 : 112;
      const o0 = compact ? 6 : 9, step = compact ? 8.5 : 15, sw = compact ? 4.5 : 6.5;
      const topH = compact ? 34 : 44, botH = compact ? 40 : 50, capPad = compact ? 8 : 10;
      const n = cfg.stations.length; // origin + stops
      const off = i => o0 + i * step;
      const maxOff = off(n - 1);
      const H = topH + 2 * (maxOff + capPad) + botH;
      const yc = topH + capPad + maxOff;
      const gap = (W - padL - padR) / (n - 1);
      const X = i => padL + i * gap;
      const Y = (i, j) => yc + (j - 1) * off(i); // j: 0 rapid (top), 1 steady, 2 gradual
      geo = { W, H, X, Y, compact, sw };
      canvas.style.setProperty("--route-h", H + "px");
      canvas.style.setProperty("--stop-w", Math.min(gap, 96) + "px");

      const root = svg("svg", { viewBox: `0 0 ${W} ${H}`, "aria-hidden": "true", focusable: "false" }, canvas);
      const lead = compact ? 9 : 14, tail = compact ? 10 : 22;
      for (let i = 0; i < n; i++) svg("line", { class: "rguide", x1: X(i), x2: X(i), y1: topH - 6, y2: H - botH + 6 }, root);
      order.forEach((id, j) => {
        let d = `M${X(0)},${Y(0, j)}`;
        for (let i = 0; i < n - 1; i++) {
          const dy = Math.abs(Y(i + 1, j) - Y(i, j));
          if (dy > 0.01) d += `H${(X(i + 1) - lead - dy).toFixed(1)}L${(X(i + 1) - lead).toFixed(1)},${Y(i + 1, j).toFixed(1)}`;
          d += `H${X(i + 1).toFixed(1)}`;
        }
        d += `H${(X(n - 1) + tail).toFixed(1)}`;
        const p = svg("path", { class: "rline rline--" + id, d, "stroke-width": sw }, root);
        paths[id] = p;
        if (animate) { p.style.setProperty("--len", Math.ceil(p.getTotalLength()) + "px"); p.style.setProperty("--delay", j * 0.12 + "s"); }
      });
      // stops: the same year on all three lines, joined by a connector
      const dotR = compact ? 4.2 : 5.8;
      for (let i = 0; i < n; i++) {
        const g = svg("g", { class: "rstation" }, root);
        if (animate) g.style.setProperty("--pop", 0.35 + i * 0.12 + "s");
        if (i === 0) {
          const cw = compact ? 11 : 14, y0 = Y(0, 0) - capPad + 2, y1 = Y(0, 2) + capPad - 2;
          svg("rect", { class: "rcap", x: X(0) - cw / 2, y: y0, width: cw, height: y1 - y0, rx: cw / 2 }, g);
        } else {
          svg("line", { class: "rconn", x1: X(i), x2: X(i), y1: Y(i, 0), y2: Y(i, 2) }, g);
          for (let j = 0; j < 3; j++) svg("circle", { class: "rcap", cx: X(i), cy: Y(i, j), r: dotR }, g);
        }
      }
      here = svg("circle", { class: "rhere", r: compact ? 6.5 : 8.5, cx: 0, cy: 0 }, root);
      if (animate) here.style.setProperty("--pop", "1.3s");

      // HTML controls on top: stops (years) and line ends (scenarios)
      cfg.stations.forEach((st, i) => {
        const el = document.createElement(i === 0 ? "div" : "button");
        el.className = "rstop" + (i === 0 ? " rstop--origin" : "");
        el.style.left = X(i) + "px";
        const yr = document.createElement("span"); yr.className = "rstop__year"; yr.textContent = st.year; el.appendChild(yr);
        const meta = document.createElement("span"); meta.className = "rstop__meta";
        const plus = document.createElement("span"); plus.className = "rstop__plus"; plus.textContent = i === 0 ? "today" : "+" + st.plus + (compact ? "" : " years"); meta.appendChild(plus);
        const age = document.createElement("span"); age.className = "rstop__age"; meta.appendChild(age);
        el.appendChild(meta);
        if (i > 0) {
          el.type = "button"; el.setAttribute("role", "radio"); el.dataset.value = st.year;
          el.addEventListener("click", () => cfg.onYear(st.year));
          if (animate) el.style.setProperty("--pop", 0.35 + i * 0.12 + "s");
        }
        canvas.appendChild(el); stops.push({ el, age, year: st.year, i });
      });
      if (!compact) order.forEach((id, j) => {
        const sc = cfg.scenarios.find(s => s.id === id);
        const b = document.createElement("button");
        b.type = "button"; b.className = "rend"; b.textContent = sc.name; b.title = sc.line;
        b.setAttribute("aria-label", sc.name + " scenario: " + sc.line);
        b.setAttribute("aria-pressed", "false");
        b.style.top = Y(n - 1, j) + "px"; b.style.left = X(n - 1) + tail + 10 + "px"; b.style.right = "auto";
        b.addEventListener("click", () => cfg.onScen(id));
        if (animate) b.style.setProperty("--pop", "1.2s");
        canvas.appendChild(b); ends[id] = b;
      });
    }

    function update(state) {
      if (!geo) return;
      const i = cfg.stations.findIndex(s => s.year === state.year);
      const j = order.indexOf(state.scen);
      // first placement happens without the slide; later moves animate
      if (!here.dataset.placed) { here.style.transition = "none"; }
      here.setAttribute("cx", geo.X(i)); here.setAttribute("cy", geo.Y(i, j));
      here.style.cx = geo.X(i) + "px"; here.style.cy = geo.Y(i, j) + "px";
      if (!here.dataset.placed) { here.getBoundingClientRect(); here.style.transition = ""; here.dataset.placed = "1"; }
      order.forEach(id => {
        paths[id].classList.toggle("is-off", id !== state.scen);
        paths[id].setAttribute("stroke-width", id === state.scen ? geo.sw + (geo.compact ? 2 : 3) : geo.sw);
        if (ends[id]) ends[id].setAttribute("aria-pressed", id === state.scen ? "true" : "false");
      });
      stops.forEach(s => {
        if (s.i > 0) { s.el.setAttribute("aria-checked", s.year === state.year ? "true" : "false"); s.el.tabIndex = s.year === state.year ? 0 : -1; }
        const a = s.year - state.born;
        s.age.textContent = a >= 0 && a <= 110 ? (geo.compact ? "age " + a : "age " + a) : "";
        if (s.i > 0) s.el.setAttribute("aria-label", s.year + ", " + (s.year - cfg.stations[0].year) + " years from now" + (a >= 0 && a <= 110 ? ", age " + a : ""));
      });
    }
    return { build, update };
  }

  window.FJMCharts = { tip, spark, lineChart, curveChart, paceChart, routeMap, clear };
})();

#!/usr/bin/env node
/*
 * Checks the numbers quoted in the site's text against the data and the two
 * stylised models. Run from the repository root:  node tools/verify.mjs
 * Exits with a non-zero status if any check fails.
 */
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";
import path from "node:path";
import fs from "node:fs";

const require = createRequire(import.meta.url);
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
globalThis.window = globalThis;
for (const f of ["data-population.js", "data-content.js", "data-reference.js"]) require(path.join(root, "assets/js", f));
const D = globalThis.FJM, P = D.population, E = P.entities, Y = P.years;

const at = (id, k, y) => E[id][k][Y.indexOf(y)];
const work = (id, y) => at(id, "work", y);
const chg = (id, y) => work(id, y) / work(id, 2026) - 1;
const diff = (id, y) => (work(id, y) - work(id, 2026)) / 1e6;
const total = (id, y) => at(id, "old", y) + work(id, y) + at(id, "young", y);
// as in assets/js/app.js: the world's 65+ count is the UN headline total minus the two
// younger bands, so it includes people aged 100 and over; other places use the 65-99 band
const olds = (id, y) => (id === "WLD" && D.worldTotals[y] ? D.worldTotals[y] - work(id, y) - at(id, "young", y) : at(id, "old", y));
const dep = (id, y) => (100 * olds(id, y)) / work(id, y);
const oldShare = y => (100 * olds("WLD", y)) / D.worldTotals[y];
const restOfWorld = y => (work("WLD", y) - work("AFR", y) - (work("WLD", 2026) - work("AFR", 2026))) / 1e6;
const peak = id => Y[E[id].work.indexOf(Math.max(...E[id].work))];

// the two models, exactly as in assets/js/app.js
const BASE = 2026, CAP = 0.85, F0 = 0.06, RENEW = -Math.log(0.4) / 78;
function tasks(year, half) {
  const k = Math.log((CAP / F0 - 1) / (CAP / 0.5 - 1)) / (half - BASE);
  const t0 = half + Math.log(CAP / 0.5 - 1) / k;
  return CAP / (1 + Math.exp(-k * (year - t0)));
}
const newWork = (year, mult) => 1 - Math.exp(-RENEW * mult * (year - BASE));
const HOURS = Math.log(0.5) / 147; // hours halved between 1870 and 2017

let failed = 0, n = 0;
function check(label, got, want, tol) {
  n++;
  const ok = Math.abs(got - want) <= tol;
  if (!ok) failed++;
  console.log((ok ? "ok   " : "FAIL ") + label.padEnd(74) + String(+got.toFixed(3)).padStart(10) + "  (text says " + want + ")");
}
function truthy(label, cond) { n++; if (!cond) failed++; console.log((cond ? "ok   " : "FAIL ") + label); }

console.log("-- data integrity");
let worstGap = 0;
for (const k of ["old", "work", "young"]) Y.forEach((y, i) => {
  const s = ["AFR", "ASI", "EUR", "LAC", "NAM", "OCE"].reduce((a, r) => a + E[r][k][i], 0);
  worstGap = Math.max(worstGap, Math.abs(s - E.WLD[k][i]));
});
truthy(`six regions sum to the world total in every year and age band (largest gap: ${worstGap} people)`, worstGap <= 100);
truthy("every place has eleven values in each age band", Object.values(E).every(e => ["old", "work", "young"].every(k => Array.isArray(e[k]) && e[k].length === Y.length && e[k].every(v => Number.isFinite(v) && v > 0))));
truthy("every job family has six ratings between -2 and 2 for each scenario", D.families.every(f => D.scenarios.every(s => Array.isArray(f.r[s.id]) && f.r[s.id].length === D.horizons.length && f.r[s.id].every(v => Number.isInteger(v) && v >= -2 && v <= 2))));
truthy("scenario odds sum to 100%", Math.abs(D.scenarios.reduce((a, s) => a + s.odds, 0) - 100) < 0.11);
for (const y of Object.keys(D.worldTotals)) check("UN world total " + y + " within 0.1% of the three age bands", D.worldTotals[y] / total("WLD", +y) - 1, 0, 0.001);
truthy("every cited source id exists", (() => { const used = new Set(); const walk = o => { if (Array.isArray(o)) o.forEach(walk); else if (o && typeof o === "object") { if (Array.isArray(o.s)) o.s.forEach(x => used.add(x)); Object.values(o).forEach(walk); } }; [D.horizons, D.families, D.logic, D.signposts, D.alsoWatch, D.track, D.forecasters, D.actions, D.finance, D.services, D.rails, D.abundance].forEach(walk); return [...used].every(x => D.sources[x]); })());

{
  const fs = require("node:fs");
  const posts = Object.values(D.sources).filter(s => s.kind === "post");
  const notes = fs.readdirSync(path.join(root, "reference")).filter(f => f.endsWith(".md")).map(f => fs.readFileSync(path.join(root, "reference", f), "utf8")).join("\n");
  truthy("every post on X has a clean link, a topic and a note", posts.length > 0 && posts.every(s => /^https:\/\/x\.com\/\w+\/status\/\d+$/.test(s.url) && D.postTopics.some(t => t.id === s.topic) && s.note));
  truthy("every post on X shown on the site is also in the reference folder", posts.every(s => notes.includes(s.url)));
}

console.log("\n-- 2031");
check("world working-age population, change since 2026 (millions)", diff("WLD", 2031), 226, 1);
check("Africa (millions)", diff("AFR", 2031), 128, 1);
check("China (millions)", diff("CHN", 2031), -24, 1);
check("Europe (millions)", diff("EUR", 2031), -10, 1);
check("share of world population aged 65+ (%)", oldShare(2031), 12.0, 0.2);
console.log("\n-- 2036");
check("China (millions)", diff("CHN", 2036), -75, 1);
check("Japan (%)", 100 * chg("JPN", 2036), -9, 0.6);
check("South Korea (%)", 100 * chg("KOR", 2036), -13, 0.6);
check("Europe (%)", 100 * chg("EUR", 2036), -5, 0.6);
check("Africa (millions)", diff("AFR", 2036), 260, 1);
check("India (millions)", diff("IND", 2036), 85, 1);
check("Asia's working-age population peaks (five-year data)", peak("ASI"), 2036, 5);
console.log("\n-- 2046");
check("China (millions)", diff("CHN", 2046), -195, 1);
check("China (%)", 100 * chg("CHN", 2046), -20, 0.6);
check("Japan (%)", 100 * chg("JPN", 2046), -22, 0.6);
check("South Korea (%)", 100 * chg("KOR", 2046), -28, 0.6);
check("Europe (%)", 100 * chg("EUR", 2046), -12, 0.6);
check("India's working-age population peaks", peak("IND"), 2046, 5);
check("India's peak (billions)", Math.max(...E.IND.work) / 1e9, 1.13, 0.01);
check("Africa (%)", 100 * chg("AFR", 2046), 58, 0.6);
check("Africa's share of the world's working-age people (%)", (100 * work("AFR", 2046)) / work("WLD", 2046), 23.9, 0.1);
console.log("\n-- 2056");
check("world outside Africa (millions)", restOfWorld(2056), -55, 1);
check("Africa (millions)", diff("AFR", 2056), 804, 1);
check("China (%)", 100 * chg("CHN", 2056), -34, 0.6);
check("South Korea (%)", 100 * chg("KOR", 2056), -40, 0.6);
check("Japan (%)", 100 * chg("JPN", 2056), -28, 0.6);
truthy("Nigeria and Pakistan each have more working-age people than the US", work("NGA", 2056) > work("USA", 2056) && work("PAK", 2056) > work("USA", 2056));
console.log("\n-- 2066");
check("China (%)", 100 * chg("CHN", 2066), -43, 0.6);
check("South Korea (%)", 100 * chg("KOR", 2066), -52, 0.6);
check("Africa's share (%)", (100 * work("AFR", 2066)) / work("WLD", 2066), 31.5, 0.1);
check("Nigeria + Pakistan + Ethiopia + DR Congo (millions)", (work("NGA", 2066) + work("PAK", 2066) + work("ETH", 2066) + work("COD", 2066)) / 1e6, 950, 5);
check("world: people 65+ per 100 of working age", dep("WLD", 2066), 31, 0.5);
check("world: people aged 65+ (billions)", olds("WLD", 2066) / 1e9, 1.96, 0.01);
check("world working-age population (billions)", work("WLD", 2066) / 1e9, 6.3, 0.05);
console.log("\n-- 2076");
check("world outside Africa (millions)", restOfWorld(2076), -430, 5);
check("Africa (billions)", diff("AFR", 2076) / 1e3, 1.26, 0.01);
check("Africa's share (%)", (100 * work("AFR", 2076)) / work("WLD", 2076), 35, 0.2);
check("China (%)", 100 * chg("CHN", 2076), -54, 0.6);
truthy("China has fewer than half as many working-age people as India", work("CHN", 2076) < 0.5 * work("IND", 2076));
truthy("South Korea has more people over 65 than of working age", at("KOR", "old", 2076) > work("KOR", 2076));
truthy("Nigeria and Pakistan each exceed 300 million", work("NGA", 2076) > 3e8 && work("PAK", 2076) > 3e8);
check("United States (millions)", work("USA", 2076) / 1e6, 235, 1);
check("world: people 65+ per 100 of working age", dep("WLD", 2076), 35, 0.5);
check("world today: people 65+ per 100 of working age", dep("WLD", 2026), 16, 0.3);
check("China: people 65+ per 100 of working age", dep("CHN", 2076), 85, 0.6);
check("share of world population aged 65+ (%)", oldShare(2076), 21, 0.2);
for (const [y, want] of [[2031, 18], [2036, 21], [2046, 24], [2056, 29], [2066, 31], [2076, 35]]) check(`summary table: 65+ per 100 of working age, ${y}`, Math.round(dep("WLD", y)), want, 0);
check("world working-age population peaks", peak("WLD"), 2071, 0);
console.log("\n-- region notes");
check("Europe 2076 (%)", 100 * chg("EUR", 2076), -24, 0.6);
check("Europe 65+ per 100, 2026", dep("EUR", 2026), 33, 0.6);
check("Europe 65+ per 100, 2076", dep("EUR", 2076), 53, 0.6);
check("Latin America 2076 (%)", 100 * chg("LAC", 2076), -11, 0.6);
check("Latin America: over-65s, multiple of 2026", at("LAC", "old", 2076) / at("LAC", "old", 2026), 2.74, 0.05);
check("Northern America 2076 (%)", 100 * chg("NAM", 2076), 5, 0.6);
check("Northern America: over-65s (%)", 100 * (at("NAM", "old", 2076) / at("NAM", "old", 2026) - 1), 65, 1);
check("Oceania 2076 (%)", 100 * chg("OCE", 2076), 35, 0.6);
check("Pakistan 2076 (%)", 100 * chg("PAK", 2076), 99, 1);

console.log("\n-- US finance projections (BLS Table 1.2)");
check("all-occupations growth benchmark (%)", D.finance.official.benchmark, 3.5, 0);
// Published employment and annual openings in thousands. Employment is rounded.
for (const [name, start, end, openings] of [
  ["Financial and investment analysts", 377.2, 404.3, 24.7],
  ["Accountants and auditors", 1595.2, 1674.6, 115.3],
  ["Personal financial advisors", 299.4, 303.5, 17.1],
  ["Credit analysts", 64.7, 61.9, 3.1],
  ["Tellers", 339.2, 294.5, 26.8]
]) {
  const role = D.finance.official.roles.find(r => r.name === name);
  check(name + ", ten-year growth (%)", role?.growth ?? NaN, 100 * (end / start - 1), 0.1);
  check(name + ", average openings per year", role?.openings ?? NaN, 1000 * openings, 0);
}
truthy("every AI-native service example rates all four tests", D.services.examples.every(x => x.r.length === D.services.tests.length && x.why.length === D.services.tests.length && x.r.every(m => m in D.services.marks)));
console.log("\n-- the furthest view: robot arithmetic and the figures quoted beside it");
{
  const R = D.abundance.robots, steps = y => y - R.baseYear;
  const climb = (target, n) => { let lo = 1.0001, hi = 50; for (let i = 0; i < 80; i++) { const g = (lo + hi) / 2; if ((R.base * g * (Math.pow(g, n) - 1)) / (g - 1) < target) lo = g; else hi = g; } return (lo + hi) / 2; };
  const cars = R.ladder.find(x => x.id === "cars").v, top = R.ladder.find(x => x.id === "forecast").v;
  const avg = R.defaultTarget / steps(R.defaultYear), g = climb(R.defaultTarget, steps(R.defaultYear));
  check("2 billion robots by 2041: average a year (millions)", avg / 1e6, 125, 0.5);
  check("the same, as a multiple of world vehicle output", avg / cars, 1.3, 0.05);
  check("the same, as a multiple of the highest forecast for 2035", avg / top, 19, 0.5);
  check("yearly multiple needed on a steady climb", g, 2.0, 0.05);
  check("robots built in 2041 alone on that climb (billions)", (R.base * Math.pow(g, steps(R.defaultYear))) / 1e9, 1.0, 0.05);
  check("yearly multiple implied by the low forecast for 2035", Math.pow(R.forecast.low / R.base, 1 / (R.forecast.year - R.baseYear)), 1.7, 0.05);
  check("yearly multiple implied by the high forecast for 2035", Math.pow(R.forecast.high / R.base, 1 / (R.forecast.year - R.baseYear)), 1.9, 0.05);
  check("1 billion robots by 2050: yearly multiple needed", climb(1e9, steps(2050)), 1.5, 0.05);
  truthy("the highest 2035 forecast in the ladder matches the forecast range", top === R.forecast.high);
  truthy("the default choice is among the options", R.targets.includes(R.defaultTarget) && R.years.includes(R.defaultYear));
  check("United States: people 65+ per 100 of working age, 2026", dep("USA", 2026), 29, 0.5);
  check("United States: people 65+ per 100 of working age, 2076", dep("USA", 2076), 46, 0.5);
  const lf = D.forecasters.rows.find(r => r.measure.startsWith("Adults in the labour force"));
  truthy("economists' rapid-AI forecast for 2050 labour-force participation is 55.0%, from 62.6%", !!lf && lf.y2050[1] === "55.0%" && lf.latest.startsWith("62.6%"));
}

console.log("\n-- stylised models");
const S = Object.fromEntries(D.scenarios.map(s => [s.id, s]));
for (const [id, y, want] of [["steady", 2036, 22], ["steady", 2046, 53], ["steady", 2056, 75], ["steady", 2066, 83], ["gradual", 2036, 13], ["gradual", 2046, 25], ["gradual", 2056, 43], ["gradual", 2066, 60], ["gradual", 2076, 72], ["rapid", 2036, 56], ["rapid", 2046, 83]])
  check(`tasks done by machines, ${id}, ${y} (%)`, 100 * tasks(y, S[id].half), want, 1);
for (const s of D.scenarios) { check(`curve starts at 6% in 2026 (${s.id})`, 100 * tasks(2026, s.half), 6, 0.01); check(`curve passes 50% in ${s.half} (${s.id})`, 100 * tasks(s.half, s.half), 50, 0.01); }
for (const [id, y, want] of [["gradual", 2046, 21], ["gradual", 2056, 30], ["gradual", 2066, 37.5], ["gradual", 2076, 44], ["steady", 2046, 30], ["steady", 2056, 41], ["steady", 2066, 50.6], ["steady", 2076, 58.6]])
  check(`jobs in new kinds of work, ${id}, ${y} (%)`, 100 * newWork(y, S[id].churn), want, 0.7);
check("renewal rate implied by 60% new work over 1940-2018 (% a year)", 100 * RENEW, 1.2, 0.03);
check("working year after 30 more years of the 150-year trend (% change)", 100 * (Math.exp(HOURS * 30) - 1), -13, 0.5);
check("working year after 50 more years (% change)", 100 * (Math.exp(HOURS * 50) - 1), -21, 0.5);
check("income multiple after 50 years at 1.5% a year", Math.pow(1.015, 50), 2.1, 0.02);
check("job growth 2025-35 as a share of 2015-25 growth", 3.5 / 10.9, 0.33, 0.02);

console.log("\n-- new rails: the job figures quoted beside the essay's six stages");
{
  const R = D.rails, I = R.inputs, text = JSON.stringify(R);
  const says = (label, str) => truthy(label + ' ("' + str + '")', text.includes(str));
  truthy("six stages, each with who, an example and what happened to the work", R.stages.length === 6 && R.stages.every(x => x.when && x.name && x.who && x.example.t && x.work.t && x.work.view === true));
  truthy("three technologies, each with the essay's claim and a check", R.triad.length === 3 && R.triad.every(x => x.claim && x.check && x.s.length));
  check("travel agencies in 2025 as a share of the 1997 peak", I.travel2025 / I.travelPeak, 0.5, 0.05);
  says("the text gives the first count", I.travelFirst.toLocaleString("en-GB")); says("the text gives the peak", I.travelPeak.toLocaleString("en-GB")); says("the text gives the latest count", I.travel2025.toLocaleString("en-GB"));
  check("years from Sabre to the travel-agency peak", I.travelPeakYear - I.sabreYear, 33, 0);
  says("the text gives that lag", "33 years after Sabre");
  check("Uber: earners for each employee", I.uberEarners / I.uberStaff, 285, 1);
  says("the text gives that ratio", "roughly 285 earners");
  check("average agent payment (dollars)", I.agentValue / I.agentPayments, 0.31, 0.005);
  says("the text gives that average", "31 cents each");
  check("hours Visa takes to process as many transactions as agents made in nine months", I.agentPayments / (I.visaQuarter / (I.visaQuarterDays * 24)), 4, 0.5);
  says("the text gives that comparison", "about every four hours");
  const tellers = D.finance.official.roles.find(x => x.name === "Tellers").growth;
  check("tellers, projected change to 2035 (%), as quoted in the 1999 stage", -tellers, 13, 0.5);
  says("the text gives that projection", "13% fewer by 2035");
  const fin = D.families.find(f => f.id === "finance").r.steady;
  truthy("finance work is rated lower from 2036 in Steady, as the reading says", fin[0] === 0 && fin.slice(1).every(v => v < 0));
  const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
  truthy("the block is linked from the section menu and from the Jobs links", (html.match(/href="#rails"/g) || []).length === 2 && html.includes('id="rails"'));
  truthy("the essay is quoted once, in under 15 words", (text.match(/\u201c[^\u201d]+\u201d/g) || []).filter(q => !q.includes("New Triad")).every(q => q.split(/\s+/).length < 15) && (text.match(/\u201c[^\u201d]+\u201d/g) || []).filter(q => !q.includes("New Triad")).length === 1);
}

console.log("\n-- page structure: every link inside the page has somewhere to land");
{
  const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
  const ids = new Set([...html.matchAll(/\sid="([^"]+)"/g)].map(m => m[1]));
  D.actions.groups.forEach(g => ids.add(g.id));                // set by assets/js/app.js
  Object.keys(D.sources).forEach(id => ids.add("src-" + id));  // one per source and post
  const targets = [...new Set([...html.matchAll(/href="#([^"]+)"/g)].map(m => m[1]))];
  const missing = targets.filter(t => !ids.has(t));
  truthy(`all ${targets.length} in-page link targets exist` + (missing.length ? " (missing: " + missing.join(", ") + ")" : ""), missing.length === 0);
  truthy("every Solution group has an id for the in-section links", D.actions.groups.every(g => /^do-[a-z]+$/.test(g.id)) && new Set(D.actions.groups.map(g => g.id)).size === D.actions.groups.length);
  const dupes = [...html.matchAll(/\sid="([^"]+)"/g)].map(m => m[1]).filter((id, i, a) => a.indexOf(id) !== i);
  truthy("no id is used twice in index.html" + (dupes.length ? " (repeated: " + dupes.join(", ") + ")" : ""), dupes.length === 0);
  const robots = D.signposts.find(x => x.name.startsWith("Robots"));
  truthy("the robots signpost quotes the same 2025 humanoid count as the calculator", !!robots && robots.now.includes(D.abundance.robots.base.toLocaleString("en-GB")) && robots.s.includes("omdia"));
  const share = (html.match(/property="og:image" content="[^"]*\/(assets\/[^"]+)"/) || [])[1] || "og:image is missing";
  const files = [...new Set([...html.matchAll(/(?:href|src)="(assets\/[^"#?]+)"/g)].map(m => m[1]).concat(share))];
  const lost = files.filter(f => !fs.existsSync(path.join(root, f)));
  truthy(`all ${files.length} files the page loads or names exist` + (lost.length ? " (missing: " + lost.join(", ") + ")" : ""), lost.length === 0);
}

console.log(`\n${n} checks, ${failed} failed`);
process.exit(failed ? 1 : 0);

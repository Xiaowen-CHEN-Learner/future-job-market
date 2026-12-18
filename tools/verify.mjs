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
truthy("every cited source id exists", (() => { const used = new Set(); const walk = o => { if (Array.isArray(o)) o.forEach(walk); else if (o && typeof o === "object") { if (Array.isArray(o.s)) o.s.forEach(x => used.add(x)); Object.values(o).forEach(walk); } }; [D.horizons, D.families, D.logic, D.signposts, D.alsoWatch, D.track, D.forecasters, D.actions, D.finance, D.services, D.rails, D.abundance, D.ventures, D.loop, D.restart, D.twoSpeeds].forEach(walk); return [...used].every(x => D.sources[x]); })());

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

console.log("\n-- working for yourself: the checks set beside the ten ideas of the shared post");
{
  const V = D.ventures, I = V.inputs, ideas = V.groups.flatMap(g => g.ideas), text = JSON.stringify(V);
  const says = (label, str) => truthy(label + ' ("' + str + '")', text.includes(str));
  const SCN = D.scenarios.map(s => s.id), FITS = Object.keys(V.fitLabels), fam = id => D.families.find(f => f.id === id).r;
  truthy("ten ideas in the post's four groups: nine businesses and one savings rule", ideas.length === 10 && V.groups.length === 4 && V.groups.map(g => g.ideas.length).join() === "3,3,3,1");
  truthy("every idea has a summary, a check, a verdict for each scenario and a note", ideas.every(o => o.name && o.what && o.check.t && SCN.every(k => FITS.includes(o.fit[k])) && (typeof o.note === "string" ? o.note.length > 0 : SCN.every(k => o.note[k]))));
  truthy("the nine businesses each carry a catch marked as interpretation; the savings rule is not assessed", ideas.slice(0, 9).every(o => o.catch && o.catch.t && o.catch.view === true && SCN.every(k => o.fit[k] !== "none")) && !ideas[9].catch && SCN.every(k => ideas[9].fit[k] === "none"));
  truthy("a note differs by scenario only where the verdict or the pace of AI does", ideas.every(o => typeof o.note === "object" || new Set(SCN.map(k => o.fit[k])).size === 1));
  const allWith = ideas.map((o, i) => (SCN.every(k => o.fit[k] === "with") ? i + 1 : 0)).filter(Boolean);
  truthy("three ideas have the force with them in every scenario (4, 8 and 9), as the reading says", allWith.join() === "4,8,9");
  const varies = ideas.map((o, i) => (new Set(SCN.map(k => o.fit[k])).size > 1 ? i + 1 : 0)).filter(Boolean);
  truthy("only ideas 1 and 3 change with the scenario, leaving seven businesses that do not", varies.join() === "1,3" && 9 - varies.length === 7 && text.includes("The other seven business ideas"));
  const count = k => FITS.map(f => ideas.filter(o => o.fit[k] === f).length).join();
  truthy("verdict counts: Gradual 4-5-0-1, Steady 5-4-0-1, Rapid 4-4-1-1", V.fitOrder.join() === FITS.join() && count("gradual") === "4,5,0,1" && count("steady") === "5,4,0,1" && count("rapid") === "4,4,1,1");
  check("China, people aged 65 and over in 2026 (millions)", at("CHN", "old", 2026) / 1e6, 214, 0.5);
  check("China, people aged 65 and over in 2036 (millions)", at("CHN", "old", 2036) / 1e6, 324, 0.5);
  check("China, gain in people aged 65 and over, 2026-36 (millions)", (at("CHN", "old", 2036) - at("CHN", "old", 2026)) / 1e6, 110, 1);
  check("China, fall in working-age population, 2026-36 (millions)", -diff("CHN", 2036), 75, 0.5);
  check("China, people over 65 per 100 of working age, 2026", dep("CHN", 2026), 22, 0.5);
  check("China, people over 65 per 100 of working age, 2036", dep("CHN", 2036), 35, 0.5);
  check("United States, the same ratio in 2036", dep("USA", 2036), 35, 0.5);
  check("Japan, the same ratio in 2036", dep("JPN", 2036), 58, 0.5);
  says("the text gives those ratios", "The United States reaches the same 35, and Japan 58");
  check("marriage registrations in 2013 (millions)", I.marriages2013 / 1e6, 13.5, 0.05);
  check("marriage registrations in 2024 (millions)", I.marriages2024 / 1e6, 6.1, 0.05);
  check("marriage registrations in 2025 (millions)", I.marriages2025 / 1e6, 6.8, 0.05);
  check("marriage registrations in 2025 as a share of 2013 (\"about half\")", I.marriages2025 / I.marriages2013, 0.5, 0.01);
  says("the text gives both pensions", I.pensionUrban.toLocaleString("en-GB") + " yuan"); says("and", I.pensionResidents + " yuan");
  check("people on the residents' pension scheme (millions)", I.pensionResidentsPeople / 1e6, 180, 0.5);
  check("urban employees' average pension as a multiple of the residents' pension", I.pensionUrban / I.pensionResidents, 15.5, 0.1);
  check("US establishments opened in March 2013 that had closed within a year (\"about a fifth\")", (100 - I.survive1) / 100, 0.2, 0.01);
  check("... within five years (\"half\")", (100 - I.survive5) / 100, 0.5, 0.01);
  check("... within ten years (\"two-thirds\")", (100 - I.survive10) / 100, 0.667, 0.02);
  truthy("pet numbers grew by under 2% in 2025, and both listed firms' profits fell by more than a third", I.petGrowth.every(v => v > 0 && v < 2) && I.petProfitFalls.every(v => v < -100 / 3));
  says("the text gives the pet market", (I.petMarket2025 / 1e9).toFixed(1) + " billion yuan");
  says("the text gives the applicants per opening", "7 or 8 applications"); says("and", I.applicants.admin + " for each administrative");
  truthy("those figures match the inputs", I.applicants.services === 7 && I.applicants.delivery === 8);
  says("the text gives the printer figures", I.printerGrowth + "% higher"); says("and", (I.printerExportsH1 / 1e6).toFixed(1) + " million 3D printers");
  says("the text gives the parcels", (I.euParcels2025 / 1e9).toFixed(1) + " billion low-value items");
  const rapid = D.scenarios.find(s => s.id === "rapid").odds;
  check("economists' odds of AI progress at the Rapid pace (\"about one chance in seven\")", rapid / 100, 0.143, 0.005);
  truthy("skilled trades are rated above today's level in 2031 and 2036 in every scenario", SCN.every(k => fam("trades")[k][0] > 0 && fam("trades")[k][1] > 0));
  truthy("in Steady, trades fall below today's level from the 2060s, not before", fam("trades").steady.slice(0, 4).every(v => v >= 0) && fam("trades").steady.slice(4).every(v => v < 0) && D.horizons[4].year === 2066);
  truthy("in Rapid that happens a decade sooner than in Steady", D.horizons[fam("trades").rapid.findIndex(v => v < 0)].year + 10 === D.horizons[fam("trades").steady.findIndex(v => v < 0)].year);
  truthy("clinical health care and care work are rated above today's level to 2046 in every scenario", ["health", "care"].every(id => SCN.every(k => fam(id)[k].slice(0, 3).every(v => v > 0))) && D.horizons[2].year === 2046);
  truthy("creative work is rated \"less\" in 2031 and 2036 in Steady", fam("creative").steady[0] === -1 && fam("creative").steady[1] === -1 && D.ratingLabels["-1"] === "Less");
  truthy("the scenario notes for idea 1 match the scenario summaries (a generation, about a decade)", D.scenarios[0].summary.includes("takes a generation") && D.scenarios[1].summary.includes("about a decade"));
  truthy("Y Combinator's third test and its advice on on-site work are as the block quotes them", D.services.tests[2].p.includes("one prompt could solve") && D.services.exclude.includes("on-site labour"));
  const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
  truthy("the block is linked from the section menu and the source notes, and its cross-links have targets", (html.match(/href="#own-business"/g) || []).length === 2 && html.includes('id="own-business"') && ideas.filter(o => o.more).every(o => html.includes('id="' + o.more.href.slice(1) + '"')));
  const quotes = (text.match(/“[^”]+”/g) || []).filter(q => !q.includes("break out of their class") && q !== "“less”");   // not the title, not this site's own rating label
  truthy("the post is quoted once, in under 15 words", quotes.length === 1 && quotes[0].split(/\s+/).length < 15);
  truthy("the shared post has no link and is not listed as a post on X", D.sources["ten-businesses"].url === "" && !D.sources["ten-businesses"].kind);
  truthy("the block says it is not advice", V.via.includes("not translated here") && V.via.includes("investment advice"));
}

console.log("\n-- what not to do: the checks set beside the seven habits of the shared plan");
{
  const L = D.loop, I = L.inputs, text = JSON.stringify(L), SCN = D.scenarios.map(s => s.id);
  const says = (label, str) => truthy(label + ' ("' + str + '")', text.includes(str));
  truthy("seven habits, each with a summary, a sourced check and a question to ask instead", L.stops.length === 7 && L.stops.every(o => o.name && o.habit && o.check.t && o.check.s.length > 0 && o.ask.endsWith("?")));
  truthy("the one habit that no study tests says so and is marked as interpretation", L.stops.filter(o => o.check.t.startsWith("No study tests this habit")).length === 1 && L.stops[5].check.view === true);
  truthy("two scoreboards of six items, and a note on the lead in tools for every scenario", L.boards.counts.items.length === 6 && L.boards.questions.items.length === 6 && SCN.every(k => L.lead[k]) && Object.keys(L.lead).length === SCN.length);
  says("the developer trial", I.developers + " experienced developers expected AI tools to make them " + I.expected + "% faster, were measured " + (-I.measured) + "% slower");
  says("and what they believed afterwards", "still believed they had been " + I.believed + "% faster");
  check("gap between what those developers believed and what was measured (points)", I.believed - I.measured, 39, 0.5);
  says("the customer-support study", I.agents.toLocaleString("en-GB") + " customer-support agents");
  says("and its comparison by time in the job", "two months in the job and an AI assistant did as well as those with more than six months");
  truthy("those months match the inputs", I.tenureWithAI === 2 && I.tenureWithout === 6);
  says("and its average gain", "by " + I.averageGain + "% on average");
  says("the consultants experiment", I.consultants + " consultants"); says("and its result beyond the model's ability", I.wrongMore + " percentage points less likely");
  says("the engineers trial", I.engineers + " mostly junior engineers"); says("and the score with an assistant", "scored " + I.quizWithAI + "% on a test"); says("and by hand", "against " + I.quizByHand + "%");
  check("gap in test scores between working by hand and with an assistant (points)", I.quizByHand - I.quizWithAI, 17, 0.5);
  says("and how the assistant was used", "scored " + I.explainers + "% or more"); says("and", "scored under " + I.delegators + "%");
  says("the workplace study", "eight months"); says("and the size of the firm", "about " + I.firmStaff + " people"); truthy("the months match the input", I.studyMonths === 8);
  check("average wage premium for AI skills in 2025 (%)", I.premium, 62, 0.5); says("the text gives it", "reached 62% in 2025");
  truthy("that premium rose from the year before", I.premium > I.premiumBefore);
  check("pace of change in skills, most against least AI-exposed jobs (\"about twice\")", I.skillsPace, 2, 0.25); says("the text gives it", "about twice as fast");
  truthy("job advertisements analysed: more than a billion", I.jobAds >= 1e9 && text.includes("more than a billion job advertisements"));
  const act = D.actions.groups[0].items, sign = JSON.stringify(D.signposts), logic = JSON.stringify(D.logic);
  truthy("figures repeated from elsewhere on the site are worded the same there", text.includes("About 39% of employed Americans") && act[0].why.includes("About 39% of employed Americans")
    && text.includes("6.3% of US work hours") && sign.includes("6.3% of US work hours") && text.includes("19% behind their peers") && act[1].why.includes("19% behind their peers")
    && text.includes("from 10% to 80% electric power") && logic.includes("from 10% to 80% electric power"));
  truthy("the first action in the Solution section is the one the reading names", act[0].t === "Learn to direct and check AI inside your own field" && text.includes("learn to direct and check AI inside your own field"));
  says("the plan's own counts", "from " + I.planTools[0] + " to " + I.planTools[2]); says("and", "from " + I.planFollowers[0].toLocaleString("en-GB") + " to " + I.planFollowers[2].toLocaleString("en-GB"));
  const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
  truthy("the block is linked from the section menu and the source notes, and comes before the ten ideas", (html.match(/href="#what-not-to-do"/g) || []).length === 2 && html.includes('id="what-not-to-do"') && html.indexOf('id="what-not-to-do"') < html.indexOf('id="own-business"'));
  truthy("the ring in the page has one arrowhead between each pair of stops", (html.split('class="loop__dir"')[1].split("</g>")[0].match(/<path /g) || []).length === L.stops.length);
  const quotes = (text.match(/“[^”]+”/g) || []).filter(q => q !== "“prompt engineer”");   // a job title, not a quotation
  truthy("one short quotation from a published source, and none from the shared plan", quotes.length === 1 && quotes[0].split(/\s+/).length < 15 && D.loop.reading[0].p.includes(quotes[0]) && D.loop.reading[0].s.includes("prompt-task"));
  truthy("the shared screenshots have no link and are not listed as a post on X", D.sources["left-behind-plan"].url === "" && !D.sources["left-behind-plan"].kind);
  truthy("the block says it is a summary and not advice", L.via.includes("not translated here") && L.via.includes("advice for any one person"));
}

console.log("\n-- the nearest view: an essay's two speeds, measured");
{
  const T = D.twoSpeeds, G = T.gap, I = T.inputs, text = JSON.stringify(T), sign = JSON.stringify(D.signposts);
  const says = (label, str) => truthy(label + ' ("' + str + '")', text.includes(str));
  truthy("four claims from the essay, four readings, five things to mark", T.claims.length === 4 && T.reading.length === 4 && T.marks.length === 5 && T.reading.every(o => o.h && o.t && o.s.length > 0)
    && T.marks.every(k => k.name && k.now.t && k.now.s.length > 0 && k.test));
  truthy("the claims are attributed to the essay alone, and no reading or mark cites it as evidence", T.s.join() === "gil-2027" && T.reading.every(o => !o.s.includes("gil-2027")) && T.marks.every(k => !k.now.s.includes("gil-2027")));
  // the two survey series and the trends fitted to them (least squares on the logarithms, as assets/js/app.js does)
  const fit = v => { const n = v.length, ys = v.map(Math.log), mx = (n - 1) / 2, my = ys.reduce((a, b) => a + b, 0) / n;
    const b = ys.reduce((a, y, i) => a + (i - mx) * (y - my), 0) / ys.reduce((a, y, i) => a + (i - mx) * (i - mx), 0);
    return { a: my - b * mx, b, at: t => Math.exp(my + b * (t - mx)), yearly: Math.exp(4 * b) }; };
  const A = fit(G.all), L = fit(G.lead), last = G.all.length - 1;
  truthy("eight quarters in each series, from the fourth quarter of 2024 to the third of 2026", G.all.length === 8 && G.lead.length === 8 && G.quarters.length === 8 && G.quarters[0] === "Q4 2024" && G.quarters[7] === "Q3 2026"
    && G.quarters.every((q, i) => q === "Q" + (((i + 3) % 4) + 1) + " " + (2024 + Math.floor((i + 3) / 4))) && G.start === 2024.875 && Math.round((G.until - G.start) * 4) === 27);
  check("trend for all workers, yearly multiple (\"about a fifth a year\")", A.yearly, I.yearly, 0.03);
  check("trend for computer occupations, yearly multiple", L.yearly, I.yearly, 0.03);
  says("the text gives the pace", "rise about a fifth a year");
  check("computer occupations against all workers, first quarter (\"about two to one\")", G.lead[0] / G.all[0], I.ratio, 0.3);
  check("the same ratio in the latest quarter", G.lead[last] / G.all[last], I.ratio, 0.3);
  truthy("the ratio stays between 1.7 and 2.5 in every quarter", G.all.every((v, i) => G.lead[i] / v > 1.7 && G.lead[i] / v < 2.5));
  says("the text gives the ratio", "held at about two to one since late 2024");
  const lag = (Math.log(L.at(0)) - A.a) / A.b / 4;
  check("years until all workers reach where computer occupations began (\"about four years\")", lag, I.lagYears, 0.3); says("the text gives it", "by about four years in hours of AI use");
  const ratio = L.at(last) / A.at(last), need = T => L.yearly * Math.pow(ratio, 1 / T);
  check("one group in five years: yearly multiple needed for all workers", need(5), I.fiveYears.multiple, 0.01);
  check("where the lines then meet in 2031 (% of hours)", L.at(last + 20), I.fiveYears.meet, 0.5); says("the reading gives it", "reaching " + I.fiveYears.meet + "% in 2031");
  check("first check on that path, third quarter of 2027 (% of hours)", A.at(last) * need(5), I.fiveYears.check2027, 0.1); says("the table gives it", "more than " + I.fiveYears.check2027 + "% in the third quarter of 2027");
  check("one group in two years: yearly multiple needed", need(2), I.twoYears.multiple, 0.01);
  check("where the lines then meet in 2028 (% of hours)", L.at(last + 8), I.twoYears.meet, 0.5);
  check("first check on that path, third quarter of 2027 (% of hours)", A.at(last) * need(2), I.twoYears.check2027, 0.1);
  check("the measured pace, third quarter of 2027 (% of hours)", A.at(last) * A.yearly, I.pace.check2027, 0.1); says("the table gives it", "The measured pace gives " + I.pace.check2027 + "%");
  check("the measured pace in 2031 (\"about 15%\")", A.at(last + 20), I.pace.in2031, 0.6); says("the reading gives it", "The measured pace gives about " + I.pace.in2031 + "%");
  const hours = D.signposts.find(x => x.name.startsWith("How deeply"));
  truthy("those two levels are this site's signposts for 2031", hours.slow === "Still under " + I.signposts.slow + "% of hours in 2031." && hours.fast === "Above " + I.signposts.fast + "% of hours by 2031."
    && I.signposts.slow === I.pace.in2031 && I.signposts.fast === I.fiveYears.meet);
  check("latest survey figure for all workers (% of hours)", G.all[last], I.latest, 0.05); check("and the quarter before", G.all[last - 1], I.previous, 0.05);
  says("the note gives the fall", "from " + I.previous + "% to " + I.latest + "%");
  check("trend level in the latest quarter (\"about 6%\")", A.at(last), I.trendNow, 0.3); says("the table gives it", I.latest + "% of US work hours in the third quarter of 2026, and about " + I.trendNow + "% on trend");
  truthy("the signpost above carries the same newer readings", hours.now.includes("The next survey gave " + I.latest + "%") && hours.now.includes("about " + I.trendNow + "%, rising a fifth a year") && hours.now.includes("6.3% of US work hours (Q2 2026)")
    && hours.now.includes("About a quarter of firms") && hours.s.includes("rps-hours") && hours.s.includes("btos-autumn"));
  // the frontier
  check("tasks AI can finish alone: growth in a year at a doubling time of 3.6 months (\"about tenfold\")", Math.pow(2, 12 / I.doublingMonths), I.tenfold, 0.2);
  says("the text gives it", "doubles every " + I.doublingMonths + " months. That is about tenfold a year"); says("the table words it as the signposts do", "about " + I.taskHours + " hours of expert work at a 50% success rate, doubling every " + I.doublingMonths + " months");
  truthy("the signposts give the same task length and doubling time", sign.includes(I.taskHours + " hours of expert work at a 50% success rate") && sign.includes("doubling every " + I.doublingMonths + " months"));
  says("the trend's next mark", "The " + I.trendHours + "-hour mark, which the trend reaches in " + I.trendMonth);
  truthy("which is later than 27 hours would reach at tenfold a year, so it is a mark and not a certainty", I.taskHours * I.tenfold > I.trendHours);
  // firms
  check("share of firms using AI, rise in a year (\"about two fifths\")", I.firmsAfter / I.firmsBefore - 1, I.firmsRose, 0.02); says("the text gives it", "rose about two fifths in the past year");
  truthy("about a quarter of firms in autumn 2026, up from 18%", Math.round(I.firmsAfter) === 25 && Math.round(I.firmsBefore) === 18 && text.includes("About a quarter of US firms used AI in autumn 2026, up from 18% a year earlier"));
  says("how narrowly firms use it", I.fewTasks + "% limit it to three tasks or fewer");
  // the events of 2026
  says("the Navier–Stokes proof", "about " + I.agents.toLocaleString("en-GB") + " software agents in " + I.agentHours + " hours");
  says("the July incident", "about " + I.attackers + " software agents"); says("and the flaws used", "two flaws nobody had reported"); truthy("which matches the input", I.zeroDays === 2);
  says("information-security jobs", "growing " + I.infosec + "% in ten years, against " + I.allJobs + "% for all jobs"); says("the test built on it", "raises that " + I.infosec + "%");
  check("economists' odds on the Rapid scenario, as one chance in", 100 / D.scenarios.find(s => s.id === "rapid").odds, I.rapidOneIn, 0.5); says("the text gives it", "about one chance in seven");
  truthy("the Steady scenario is described as the site describes it", D.scenarios.find(s => s.id === "steady").summary.includes("adoption lags capability by about a decade") && text.includes("adoption trails capability by about a decade"));
  // the options offered beside the chart
  truthy("three paths are offered: the measured pace, five years and two", G.options.map(o => o.id + (o.years || "")).join() === "pace,five5,two2");
  const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
  truthy("the block sits between the signposts and the faster path, and is linked from the section list and the menu", (html.match(/href="#two-speeds"/g) || []).length === 2
    && html.indexOf('id="signposts"') < html.indexOf('id="two-speeds"') && html.indexOf('id="two-speeds"') < html.indexOf('id="faster-path"'));
  truthy("nothing is quoted from the essay: the only quotation marks are round its title", (text.match(/“[^”]+”/g) || []).join("|") === "“AI 10X acceleration in 2027”");
  truthy("the essay is listed with its link, and not as a post on X", D.sources["gil-2027"].url.startsWith("https://x.com/eladgil/status/") && !D.sources["gil-2027"].kind);
  truthy("the block says it is a summary and not advice", T.via.includes("in this site’s words") && T.via.includes("investment, medical or career advice"));
  const notes = fs.readFileSync(path.join(root, "reference", "ai-capability.md"), "utf8");
  truthy("the essay has a note in the reference folder", notes.includes("AI 10X acceleration in 2027") && notes.includes(D.sources["gil-2027"].url) && fs.readFileSync(path.join(root, "reference", "README.md"), "utf8").includes("AI 10X acceleration in 2027"));
}

console.log("\n-- starting over: the checks set beside an essay's four kinds of protection");
{
  const R = D.restart, I = R.inputs, text = JSON.stringify(R), SCN = D.scenarios.map(s => s.id);
  const says = (label, str) => truthy(label + ' ("' + str + '")', text.includes(str));
  truthy("four kinds of protection, each with the essay's case, a sourced check and a verdict", R.kinds.length === 4 && R.kinds.every(k => k.name && k.covers && k.claim && k.check.t && k.check.s.length > 0 && k.verdict.label && k.verdict.t)
    && new Set(R.kinds.map(k => k.verdict.mark)).size === 4);
  truthy("every case is attributed to the essay, and every check to other sources", R.s.join() === "last-moat" && R.kinds.every(k => !k.check.s.includes("last-moat")));
  // the line diagram: positions are percentages of the two years shown
  const W = R.ways, by = Object.fromEntries(W.options.map(o => [o.id, o])), pays = o => o.next.find(x => x.kind === "pay"), learns = o => o.next.filter(x => x.kind === "learn");
  const division = 24 / 4;
  truthy("three ways to start over, each with a caption and stretches that stay inside the period shown, in order", W.options.length === 3 && W.options.every(o => o.name && o.caption
    && o.next.every((x, i) => x.from >= 0 && x.to <= 100 && x.from < x.to && (i === 0 || x.from >= o.next[i - 1].to))));
  check("one division of the diagram, in months (the essay's time for becoming decent)", division, I.learningMonths, 0);
  truthy("start early: six months of learning end on the day the old work stops, and nothing is left unpaid", learns(by.early).length === 1 && learns(by.early)[0].to - learns(by.early)[0].from === 25 && pays(by.early).from === W.stop && by.early.gap === null);
  truthy("start late: the same six months begin on that day, and nothing pays until they end", learns(by.late)[0].from === W.stop && learns(by.late)[0].to - learns(by.late)[0].from === 25 && pays(by.late).from === by.late.gap[1] && by.late.gap[0] === W.stop);
  truthy("again and again: every start but the last is dropped, none pays, and nothing pays from that day on", !pays(by.again) && by.again.next.filter(x => x.dropped).length === by.again.next.length - 1
    && by.again.next.every(x => x.to - x.from < 25) && by.again.gap.join() === W.stop + ",100");
  truthy("the stop it names on the loop above is the one about switching", by.again.caption.includes("stop 6 of the loop above") && D.loop.stops[5].name === "Switching at the hard part");
  says("the diagram is labelled as a sketch", "A sketch, not a forecast");
  truthy("five habits from the essay's routine, three with a note from this site", R.routine.items.length === 5 && R.routine.items.filter(o => o.check).length === 3 && R.routine.p.includes("five habits") && R.routine.p.includes("Three carry a note"));
  truthy("three readings, and a judgment of the essay's clock for every scenario", R.reading.length === 3 && SCN.every(k => R.clock[k]) && Object.keys(R.clock).length === SCN.length);
  // the figures
  says("freelance job posts", "fell " + I.freelancePosts + "% against posts for manual work"); says("within", "Within eight months of ChatGPT"); truthy("the months match the input", I.freelanceMonths === 8);
  says("freelance contracts and earnings", "about " + I.contracts + "% fewer contracts and earned about " + I.earnings + "% less");
  says("the customer-support study", I.agents.toLocaleString("en-GB") + " customer-support agents"); says("and its comparison", "two months into the job level with colleagues who had more than six");
  truthy("those months match the inputs, and the study is worded as elsewhere on the site", I.tenureWithAI === 2 && I.tenureWithout === 6 && JSON.stringify(D.loop).includes(I.agents.toLocaleString("en-GB") + " customer-support agents"));
  says("the longest task AI can finish alone", "about " + I.taskHours + " hours of expert work at a 50% success rate"); says("and its doubling time", "doubling every " + I.doublingMonths + " months");
  const sign = JSON.stringify(D.signposts);
  truthy("both are worded as in the signposts", sign.includes(I.taskHours + " hours of expert work at a 50% success rate") && sign.includes("doubling every " + I.doublingMonths + " months"));
  says("Vine's leading accounts", "over half of Vine’s " + I.vineAccounts.toLocaleString("en-GB") + " leading accounts"); says("the closure", "announced the closure of Vine in October 2016 and shut the app in January 2017");
  says("the LinkedIn experiments", "five years of experiments on " + I.linkedinMembers / 1e6 + " million LinkedIn members"); truthy("the years match the input", I.linkedinYears === 5);
  says("a taxi medallion in 2014", "about $" + I.medallion2014 / 1e6 + " million in 2014"); says("and in 2017", "$" + I.medallion2017.toLocaleString("en-GB") + " in March 2017"); says("Uber's fare cut", "by " + I.fareCut + "%");
  check("fall in the price of a New York taxi medallion, 2014 to March 2017 (%)", (1 - I.medallion2017 / I.medallion2014) * 100, I.medallionFall, 0.5); says("the text gives it", "for " + I.medallionFall + "% less");
  truthy("the 2014 price is above the $1 million the reading gives", I.medallion2014 > 1e6 && text.includes("for more than $1 million in 2014"));
  const months = (Date.parse(I.chatgptDate) - Date.parse(I.cheggPeakDate)) / 864e5 / (365.25 / 12);
  check("whole months from Chegg's peak to the launch of ChatGPT", Math.floor(months), I.cheggMonths, 0); says("the text gives it", "peak " + I.cheggMonths + " months before ChatGPT appeared, at $" + I.cheggPeak + " in February 2021");
  truthy("which is the essay's less than two years", months < 24);
  const before = I.cheggClose / (1 - I.cheggDrop / 100);
  check("Chegg's shares before the one-day fall, below the peak (%)", (1 - before / I.cheggPeak) * 100, I.cheggBelowPeak, 1); says("the text gives it", "about " + I.cheggBelowPeak + "% lower"); says("and the fall", "another " + I.cheggDrop + "% the next day");
  check("economists' odds on the Rapid scenario, as one chance in", 100 / D.scenarios.find(s => s.id === "rapid").odds, I.rapidOneIn, 0.5); says("the text gives it", "about one chance in seven");
  truthy("share of US work hours that AI assists: about 6%, as in the signposts", sign.includes("6.3% of US work hours") && Math.round(6.3) === I.hoursShare && text.includes("about " + I.hoursShare + "% of US work hours"));
  truthy("the occupation mix is worded as in the signposts", sign.toLowerCase().includes("no clear ai-related shift in the mix of us occupations as of autumn 2026") && text.includes("no clear AI-related shift in the mix of US occupations as of autumn 2026"));
  // what the block says about this site's own ratings
  const yr = D.horizons.map(h => h.year), fam = id => D.families.find(f => f.id === id).r;
  truthy("clinical health work is rated above today's level in every scenario at every horizon to " + I.clinicalTo, SCN.every(k => fam("health")[k].every((v, i) => yr[i] > I.clinicalTo || v > 0)) && text.includes("at every horizon to " + I.clinicalTo));
  truthy("Rapid ratings for 2031: office support far below today's level, law and software at it", yr[0] === 2031 && fam("clerical").rapid[0] === -2 && fam("law").rapid[0] === 0 && fam("software").rapid[0] === 0 && R.clock.rapid.includes("Rapid ratings for 2031"));
  truthy("Y Combinator's four tests include regulation, as the check says", D.services.tests.length === 4 && D.services.tests.some(t => t.t === "Regulated") && text.includes("lists it among its four tests"));
  // the essay's own figures, as summarised
  says("the essay's clock", "within eighteen months"); truthy("which matches the input", I.essayMonths === 18);
  says("its review of each project", "after six weeks"); says("and its time to become decent", "six months to become decent"); truthy("which match the inputs", I.reviewWeeks === 6 && I.learningMonths === 6);
  says("its savings target and the fallback", "six months of expenses in reserve, or one month to begin with"); truthy("which match the inputs", I.savingsMonths.join() === "6,1");
  const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
  truthy("the block sits between what not to do and the ten ideas, and is linked from the section menu and the source notes", (html.match(/href="#starting-over"/g) || []).length === 2
    && html.indexOf('id="what-not-to-do"') < html.indexOf('id="starting-over"') && html.indexOf('id="starting-over"') < html.indexOf('id="own-business"'));
  const ticks = [...html.matchAll(/class="restart__tick([^"]*)" data-at="(\d+)"/g)].map(m => [m[1].trim(), +m[2]]);
  truthy("the diagram's scale has a mark every six months, and the day the work stops is the one at the stop", ticks.map(t => t[1]).join() === "0,25,50,75,100" && ticks.find(t => t[1] === W.stop)[0] === "restart__tick--stop");
  truthy("the key in the page explains the four marks", (html.split('class="restart__key"')[1].split("</ul>")[0].match(/<li>/g) || []).length === 4);
  const quotes = text.match(/“[^”]+”/g) || [];
  truthy("nothing is quoted from the essay: the only quotation marks are round its title and a block's name", quotes.sort().join("|") === ["“The Last Moat Is Knowing How To Start Over”", "“What not to do”"].sort().join("|"));
  truthy("the essay has no link and is not listed as a post on X", D.sources["last-moat"].url === "" && !D.sources["last-moat"].kind);
  truthy("the block says it is a summary and not advice", R.via.includes("not reproduced") && R.via.includes("advice for any one person"));
  const notes = fs.readFileSync(path.join(root, "reference", "work-and-careers.md"), "utf8");
  truthy("the essay has a note in the reference folder", notes.includes("The Last Moat Is Knowing How To Start Over") && fs.readFileSync(path.join(root, "reference", "README.md"), "utf8").includes("The Last Moat Is Knowing How To Start Over"));
}

console.log("\n-- page structure: every link inside the page has somewhere to land");
{
  truthy("every part of the Solution section has a short name for the list at its head", D.actions.groups.every(g => g.short && g.short.length <= 16 && g.id && g.who));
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

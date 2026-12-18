/*
 * Reference content: job families, the reasoning, forecaster table, signposts,
 * past forecasts, regional notes, method notes and the source list.
 */
window.FJM = window.FJM || {};

/* ----------------------------------------------------------------- job families
 * r[scenario] = outlook at 2031, 2036, 2046, 2056, 2066, 2076, relative to
 * employment in 2026:  2 much more · 1 more · 0 about the same · -1 less · -2 much less.
 * These ratings are judgments, not data. The reasoning is in `why` and `arc`.
 */
FJM.families = [
  {
    id: "health", name: "Health care (clinical)",
    r: { gradual: [1, 1, 2, 2, 2, 2], steady: [1, 1, 2, 2, 2, 1], rapid: [1, 1, 1, 1, 0, 0] },
    why: `Demand is set by ageing, which is locked in: people over 65 go from 880 million today to nearly 2.2 billion in 2076. Supply is already short. AI extends what each clinician can do, but regulation, liability and patients' preference for a person slow substitution.`,
    arc: [
      `The fastest-growing work in every forecast. Nurse practitioners +41% in the US by 2035; health care and social assistance supply 37% of all new US jobs; the WHO expects a shortfall of 11.1 million health workers in 2030.`,
      `Diagnosis, records and monitoring are largely automated; clinicians spend their time on decisions, procedures and people. Employment is well above today's.`,
      `AI and robotic care are routine, yet a large human workforce remains because the number of very old people is at its historical maximum.`
    ],
    s: ["un", "bls", "who"]
  },
  {
    id: "care", name: "Care, social work and childcare",
    r: { gradual: [1, 1, 2, 2, 2, 2], steady: [1, 1, 2, 2, 2, 2], rapid: [1, 1, 2, 2, 1, 1] },
    why: `Physical, emotional and unpredictable work in people's homes: the hardest kind to automate, and the skills McKinsey finds least affected. Demand rises with every additional person over 80. The limit is not technology but who pays, because productivity gains are small.`,
    arc: [
      `Strong growth. US health-care support jobs +13.3% by 2035, the fastest of any occupational group; services for elderly and disabled people add 625,000 jobs, the most of any detailed industry.`,
      `Robots lift, fetch and monitor; people provide the relationship. Many countries fund care as public employment.`,
      `One of the largest occupations in ageing societies under every scenario.`
    ],
    s: ["bls", "mck25", "un"]
  },
  {
    id: "energy", name: "Energy, grids and climate adaptation",
    r: { gradual: [1, 1, 2, 2, 1, 1], steady: [1, 2, 2, 1, 0, 0], rapid: [1, 2, 1, 0, 0, -1] },
    why: `A construction project measured in decades: rebuilding energy systems, meeting AI's electricity demand, and adapting to a climate heading for about 2.8°C of warming on current policies. Most of the work is physical and local.`,
    arc: [
      `Energy employment grew 2.2% in 2024 against 1.3% for the whole economy. Utilities are the fastest-growing US sector to 2035 (+9.8%); solar installers +36.5%, wind technicians +29.5%.`,
      `Peak build-out. Adaptation work (water, cooling, coastal defence, resilient farming) grows as warming continues.`,
      `Once built, clean energy needs fewer operators than fossil fuels did. Adaptation and maintenance remain.`
    ],
    s: ["iea", "bls", "unep"]
  },
  {
    id: "trades", name: "Skilled trades and construction",
    r: { gradual: [1, 1, 2, 1, 1, 0], steady: [1, 1, 1, 0, -1, -1], rapid: [1, 1, 0, -1, -2, -2] },
    why: `Unstructured physical work in a different place every day is where robots are weakest, and the list of things to build is long: grids, housing, data centres, retrofits, flood defences. Meanwhile the existing workforce is retiring.`,
    arc: [
      `Shortage. More than half of energy employers surveyed report critical hiring bottlenecks, concentrated in electricians, pipefitters and line workers; construction workers are among the roles the WEF expects to add most jobs.`,
      `General-purpose robots reach building sites during the 2040s in the base case. Trades become crafts that supervise robots, with fewer people per project.`,
      `New building is mostly automated. Human work persists in repair, heritage and bespoke craft.`
    ],
    s: ["iea", "wef", "ms"]
  },
  {
    id: "science", name: "Science, engineering and R&D",
    r: { gradual: [1, 1, 2, 2, 2, 2], steady: [1, 1, 1, 1, 0, 0], rapid: [1, 1, 0, -1, -1, -1] },
    why: `AI is a complement here before it is a substitute: it multiplies the experiments, designs and hypotheses a team can pursue, and the appetite for discovery has no obvious ceiling. The bottleneck moves to the physical world: laboratories, trials, plants.`,
    arc: [
      `Growth. US life, physical and social science jobs +7.5% by 2035, driven partly by AI-enabled research.`,
      `Autonomous laboratories and AI researchers do much of the routine science. People choose problems, validate results physically and turn them into products.`,
      `Depends on the AI path more than any other family: in a rapid world machines do most research; in a gradual one this is among the largest professions.`
    ],
    s: ["bls", "fri"]
  },
  {
    id: "management", name: "Management and entrepreneurship",
    r: { gradual: [1, 1, 1, 0, 0, 0], steady: [1, 1, 0, 0, -1, -1], rapid: [1, 0, -1, -1, -1, -1] },
    why: `Someone still has to set goals, allocate resources and be accountable. AI widens what one manager or founder can run, which first raises demand for people who can lead AI-enabled teams and later removes layers.`,
    arc: [
      `Growth. US management jobs +6.2% by 2035; general and operations managers are among the roles adding most jobs. Starting a company gets cheaper.`,
      `Flatter organisations: fewer middle layers, more very small firms run by a few people and many agents.`,
      `Leadership is mostly about people, purpose and legitimacy, with fewer positions than today.`
    ],
    s: ["bls", "wef"]
  },
  {
    id: "education", name: "Education and training",
    r: { gradual: [1, 1, 1, 0, 0, 0], steady: [1, 1, 0, 0, 0, 0], rapid: [0, 0, -1, -1, -1, -1] },
    why: `Two forces pull apart. AI tutors personalise teaching, and fewer children are born in most countries. But adults need retraining several times, Africa's school-age population keeps growing, and schools do more than instruct: they care for, socialise and certify.`,
    arc: [
      `Growth. University and secondary teachers are among the roles the WEF expects to add most jobs by 2030, and demand for adult reskilling rises as 39% of skills change.`,
      `Teachers become mentors and coaches. Total numbers hold, shifting from children in ageing countries towards adult learners and towards Africa.`,
      `Stable: a profession valued for being human, smaller where there are few children.`
    ],
    s: ["wef", "un"]
  },
  {
    id: "hospitality", name: "Hospitality, retail and personal services",
    r: { gradual: [0, 0, 0, 0, 1, 1], steady: [0, 0, 0, 1, 1, 1], rapid: [0, -1, -1, 0, 0, 1] },
    why: `Two different halves. Checkout, stock and fast-food tasks automate readily. But as people get richer and older they spend more on experiences and personal attention, and part of the value is that a person provides it.`,
    arc: [
      `Flat overall. Cashiers decline while food service and personal services grow; US retail trade −0.2% by 2035.`,
      `Routine service is self-service. Human service is a deliberate choice by the customer and is priced accordingly.`,
      `One of the main places people work: hospitality, wellness, events, sport, guided travel.`
    ],
    s: ["bls", "wef"]
  },
  {
    id: "law", name: "Law, compliance and public administration",
    r: { gradual: [0, 0, 0, 0, -1, -1], steady: [0, 0, -1, -1, -1, -1], rapid: [0, -1, -2, -2, -2, -2] },
    why: `Drafting, research and review are highly automatable, but courts, licences and governments move slowly, and each new technology creates rules to write and enforce. Institutions protect these jobs for longer than the tasks alone would suggest.`,
    arc: [
      `Paralegal and administrative roles shrink while compliance, privacy and AI-governance work grows. Public-sector employment is steady.`,
      `Routine legal work is a product, not a service. Lawyers and officials concentrate on advocacy, discretion and accountability; governments finally automate their back offices.`,
      `Fewer people with more authority each: judges, regulators, elected officials and their counsel.`
    ],
    s: ["fri", "wef"]
  },
  {
    id: "software", name: "Software, data and AI",
    r: { gradual: [1, 1, 1, 0, -1, -1], steady: [1, 0, -1, -1, -2, -2], rapid: [0, -1, -2, -2, -2, -2] },
    why: `The most exposed large profession: code is text, tasks are well specified and results can be tested. Against that, demand for software is elastic (when it gets cheaper the world wants far more of it), and building, securing and supervising AI systems is itself software work.`,
    arc: [
      `Official projections still show growth (US computer and mathematical jobs +7.3% by 2035, data scientists +34.6%), but employment of developers in their early twenties has already fallen sharply. Fewer juniors, more output per senior.`,
      `Writing code is automated. What is left is deciding what to build, system architecture, security and assurance. Headcount falls below today's while the amount of software explodes.`,
      `A small profession of system owners and auditors, closer to today's actuaries than today's developers.`
    ],
    s: ["bls", "canaries"]
  },
  {
    id: "finance", name: "Finance, accounting and insurance",
    r: { gradual: [0, 1, 0, -1, -1, -2], steady: [0, -1, -1, -2, -2, -2], rapid: [-1, -2, -2, -2, -2, -2] },
    why: `Work made of information, rules and numbers, which is what AI handles best. What protects jobs is regulation and liability (someone has to sign the accounts and answer to the regulator), advice built on trust, and the judgment involved in allocating capital under uncertainty.`,
    arc: [
      `Bookkeeping, claims handling, reconciliation and first-draft analysis are automated first; accountants and auditors are on the WEF's list of fastest-declining roles. US business and financial jobs overall still grow 5.5% to 2035, tilted towards advisory and risk work.`,
      `Most analysis, reporting and transaction processing runs without people. Human roles cluster where there is a client relationship, a signature or a negotiation.`,
      `A much smaller, senior profession: fiduciaries, risk owners, dealmakers and regulators supervising automated finance.`
    ],
    s: ["wef", "bls"]
  },
  {
    id: "creative", name: "Creative work, media and design",
    r: { gradual: [0, -1, -1, -1, -1, 0], steady: [-1, -1, -1, -1, 0, 0], rapid: [-1, -2, -2, -1, -1, 0] },
    why: `Generative AI produces competent text, images, music and video at almost no cost, which collapses the price of routine commercial content. What keeps its value is authorship people care about, live performance, and taste: choosing more than making.`,
    arc: [
      `Under pressure. The US Bureau of Labor Statistics expects generative AI to limit demand for some arts, design and media jobs; graphic designers sit just outside the WEF's ten fastest-declining roles.`,
      `Small teams with AI produce what studios once did: far more content, fewer salaried creative jobs.`,
      `With more leisure and income, demand for human-made and live culture recovers part of the ground.`
    ],
    s: ["bls", "wef"]
  },
  {
    id: "agriculture", name: "Agriculture and food production",
    r: { gradual: [1, 1, 0, -1, -1, -2], steady: [1, 0, -1, -1, -2, -2], rapid: [1, 0, -1, -2, -2, -2] },
    why: `The oldest pattern in economic development: as countries get richer, farm work shrinks, from 41% of the US workforce in 1900 to 2% in 2000. Farming still employs most workers in the poorest countries, which are exactly where the workforce is growing fastest.`,
    arc: [
      `The largest absolute gain in the WEF's survey: about 35 million more farm jobs by 2030.`,
      `Mechanisation and precision farming spread through Africa and South Asia; farm employment falls even as output rises. Heat cuts the hours that can be worked outdoors.`,
      `A small, capital-intensive sector almost everywhere.`
    ],
    s: ["wef", "farm", "ilo-heat"]
  },
  {
    id: "transport", name: "Transport and logistics",
    r: { gradual: [1, 1, 0, -1, -2, -2], steady: [1, 0, -1, -2, -2, -2], rapid: [0, -1, -2, -2, -2, -2] },
    why: `Driving and warehouse handling are large occupations made of a narrow range of tasks, and the technology now works commercially. The timing depends on regulation, insurance and how fast vehicle fleets turn over.`,
    arc: [
      `Still growing with online shopping: delivery drivers are among the roles the WEF expects to add most jobs, and US transport and warehousing grows 3.1% by 2035, even as driverless taxis scale up.`,
      `Long-haul trucking, taxis and warehouse picking are mostly driverless and robotic in rich countries and China.`,
      `Human driving is a hobby or a premium service.`
    ],
    s: ["wef", "bls", "waymo"]
  },
  {
    id: "manufacturing", name: "Manufacturing and production",
    r: { gradual: [0, 0, -1, -1, -2, -2], steady: [0, -1, -1, -2, -2, -2], rapid: [-1, -1, -2, -2, -2, -2] },
    why: `Factories are structured environments built for automation: 5 million industrial robots are already at work and installations grew 11% in 2025. Output rises while employment per unit of output keeps falling, as it has for decades.`,
    arc: [
      `Flat to falling. US production jobs −0.4% by 2035; bringing factories home adds plants but few jobs.`,
      `Production with almost no people on the floor is normal. China's shrinking workforce speeds automation there; poorer countries find the factory-export route to development narrower.`,
      `A small technical workforce maintaining automated plants.`
    ],
    s: ["ifr", "bls"]
  },
  {
    id: "clerical", name: "Office support, customer service and routine sales",
    r: { gradual: [-1, -1, -2, -2, -2, -2], steady: [-1, -2, -2, -2, -2, -2], rapid: [-2, -2, -2, -2, -2, -2] },
    why: `Routine handling of information is the clearest case for automation. This is the one family where official statistics, employer surveys and recent employment data already all point down.`,
    arc: [
      `US office and administrative support is projected to lose 752,000 jobs by 2035, the largest decline of any group. Cashiers, ticket clerks and administrative assistants lead the WEF's list of declining roles. In the US, jobs where AI can do much of the work shrank by 820,000 between 2023 and 2025.`,
      `The category has mostly dissolved into software. What remains is handling exceptions, and the human contact some customers pay extra for.`,
      `A niche.`
    ],
    s: ["bls", "wef", "bgi"]
  }
];

FJM.ratingLabels = { "2": "Much more work than today", "1": "More", "0": "About the same", "-1": "Less", "-2": "Much less work than today" };
FJM.ratingShort = { "2": "Much more", "1": "More", "0": "Same", "-1": "Less", "-2": "Much less" };

/* ------------------------------------------------------------- the reasoning */
FJM.logic = [
  {
    title: "Start with the people",
    body: `Everyone who will be of working age in 2041 has already been born. The size and age of the workforce is the one input that can be read off instead of guessed: to 2036 it is certain apart from migration, and even in 2076 everyone over fifty is alive today.`,
    s: ["un"]
  },
  {
    title: "Add what has momentum",
    body: `Technology spreads on a lag: it took American factories thirty years, from 1900 to 1930, to go from 10% to 80% electric power. Today about 39% of US workers use generative AI in a given week, but it touches only 6% of hours worked. Ageing raises demand for health and care; energy systems are being rebuilt; the climate keeps warming. The direction of each is clear and the speed is not, which is why this site has three scenarios instead of one forecast.`,
    s: ["farm", "stl", "iea", "unep"]
  },
  {
    title: "Count tasks, not jobs",
    body: `A job is a bundle of tasks, and machines take tasks. The IMF finds about 40% of jobs worldwide exposed to AI, and 60% in rich countries, where it expects roughly half of the exposed jobs to gain from it. The ILO puts one worker in four in an occupation with some exposure, but only 3.3% in the highest category. McKinsey estimates that today's technology could in theory automate 57% of US work hours, and is explicit that this is potential, not a forecast.`,
    s: ["imf", "ilo-ai", "mck25"]
  },
  {
    title: "Let the economy answer back",
    body: `Four things happen when tasks get cheaper. People buy more of what became cheap. They spend the savings elsewhere, increasingly on health, care and experiences. New kinds of work appear: about 60% of US jobs in 2018 were in types of work that did not exist in 1940. And in ageing countries the supply of workers shrinks anyway. So far these forces have always outrun automation. The rapid scenario exists because this time the machines may learn the new tasks too.`,
    s: ["autor", "un"]
  },
  {
    title: "Leave the last step open",
    body: `Technology sets what is possible. Institutions decide who benefits: working hours, pension ages, education, tax, ownership, migration. Those are choices, so they cannot be forecast, only laid out. That is why the far horizons are given as a range and why confidence falls with distance.`,
    s: ["fri", "oecd-pen"]
  }
];

/* share of each horizon's working-age (15-64) birth cohorts that are already born in 2026 */
FJM.cohortsBorn = { 2031: 100, 2036: 100, 2046: 90, 2056: 70, 2066: 50, 2076: 30 };

/* ---------------------------------------------- what surveyed forecasters expect
 * Karger, Kuusela et al. (2026): median forecasts of 69 economists for the United States.
 * "central" = unconditional forecast; "rapid" = conditional on rapid AI progress by 2030.
 */
FJM.forecasters = {
  note: `Median forecasts of 69 economists surveyed between October 2025 and February 2026, for the United States. "Central" is their unconditional forecast. "If AI is rapid" is conditional on AI surpassing people at most cognitive and physical tasks by 2030.`,
  rows: [
    { measure: "Adults in the labour force", latest: "62.6% (Jan 2025)", y2030: ["61.0%", "59.3%"], y2050: ["58.3%", "55.0%"] },
    { measure: "Unemployment rate", latest: "", y2030: ["5.0%", "6.0%"], y2050: ["5.0%", "6.0%"] },
    { measure: "Labour's share of income", latest: "", y2030: ["54.3%", "52.0%"], y2050: ["50.0%", "45.0%"] },
    { measure: "GDP growth, five-year average", latest: "", y2030: ["2.5%", "3.3%"], y2050: ["2.5%", "3.5%"] },
    { measure: "Wealth held by the richest 10%", latest: "71.2% (2023)", y2030: ["73.2%", "75.0%"], y2050: ["75.0%", "80.0%"] }
  ],
  s: ["fri"]
};

/* ------------------------------------------------------------------ signposts */
FJM.signposts = [
  { name: "Young workers in AI-exposed jobs", now: `Employment of 22-to-25-year-olds in the most exposed occupations is 19% below that of their less-exposed peers (mid-2026).`, slow: `The gap stops widening and stays confined to the under-25s.`, fast: `The same gap opens for workers in their thirties.`, s: ["canaries", "adp"] },
  { name: "How deeply AI is used at work", now: `Generative AI assists 6.3% of US work hours (Q2 2026). The next survey gave 5.3%, and the trend is about 6%, rising a fifth a year. About a quarter of firms used AI in a business function in autumn 2026, up from 18% a year earlier.`, slow: `Still under 15% of hours in 2031.`, fast: `Above 30% of hours by 2031.`, s: ["stl", "rps-hours", "census", "btos-autumn"] },
  { name: "How long a task AI can finish alone", now: `About 27 hours of expert work at a 50% success rate on METR's newest test set, doubling every 3.6 months; weaker on open-ended tasks.`, slow: `The doubling slows and reliability on messy tasks stays poor.`, fast: `Month-long projects are completed reliably before 2029.`, s: ["metr"] },
  { name: "Robots outside the factory", now: `About 13,000 humanoid robots shipped in 2025, against 603,000 industrial robots installed. Bank forecasts for 2035: 13 million humanoids in use, or 6.5 million shipped a year.`, slow: `Humanoid shipments still in the tens of thousands in 2031.`, fast: `More than a million humanoids shipped a year before 2032.`, s: ["omdia", "ifr", "ms", "gsrobot"] },
  { name: "Driverless transport", now: `500,000 paid driverless taxi rides a week in the largest US fleet (March 2026), ten times the level of two years earlier.`, slow: `Confined to a few dozen cities in 2031.`, fast: `Driverless freight on most major routes by 2031.`, s: ["waymo"] },
  { name: "The economy-wide footprint", now: `No clear AI-related shift in the mix of US occupations as of autumn 2026.`, slow: `Still none by 2030.`, fast: `The occupational mix shifts several times faster than in earlier technology waves.`, s: ["yale"] },
  { name: "Participation in the labour force", now: `62.6% of US adults (January 2025). Economists expect 61.0% in 2030.`, slow: `At or above 61% in 2030.`, fast: `Below 59.5% in 2030, with unemployment above 6%.`, s: ["fri"] }
];

FJM.alsoWatch = [
  { t: `Jobs for the young South. 1.2 billion people reach working age in emerging economies between 2025 and 2035, against about 420 million jobs on current trends. Nearly nine in ten workers in sub-Saharan Africa are informally employed.`, s: ["wb", "ilo-trends"] },
  { t: `How ageing countries respond. More than half of OECD countries are already raising pension ages; the average rises from 64.7 to 66.4 for men starting work now. Migration policy decides the rest.`, s: ["oecd-pen"] }
];

/* ----------------------------------------------------------- past forecasts */
FJM.track = [
  { when: "1930", who: "John Maynard Keynes", said: `Within a hundred years living standards would be four to eight times higher, and a fifteen-hour week would be enough.`, happened: `Right about incomes, wrong about hours. The average worker in rich countries still works the equivalent of 25 to 35 hours a week, every week of the year.`, lesson: `People took most of the gain as consumption. Hours do fall, but slowly: by about half in 150 years.`, s: ["keynes", "hours"] },
  { when: "2013", who: "Frey and Osborne", said: `About 47% of US employment was at high risk of computerisation, perhaps within a decade or two.`, happened: `US employment grew 10.9% between 2015 and 2025. The authors later stressed that 47% measured what was technically automatable, not what would happen.`, lesson: `Exposure is not displacement. Count what is adopted, not what is possible.`, s: ["frey", "bls"] },
  { when: "1900–2000", who: "US farming", said: `No forecast, just history: farm work fell from 41% of the US workforce to 2%.`, happened: `Total employment rose throughout, in work that mostly did not exist in 1900.`, lesson: `A sector can almost vanish as an employer while employment grows. It took three generations and was not painless for the people and places involved.`, s: ["farm", "autor"] },
  { when: "2023", who: "McKinsey", said: `After generative AI arrived, it moved the date by which half of work activities could be automated about a decade earlier, to 2045 (range 2030–2060).`, happened: `Too early to score.`, lesson: `Timelines can jump with one invention. Hold a range, not a date.`, s: ["mck23"] },
  { when: "2022–2026", who: "The first four years of generative AI", said: `Predictions ran from no measurable effect on jobs to unemployment of 10–20% within five years.`, happened: `The overall mix of US occupations barely moved, yet young workers in the most exposed jobs fell 19% behind their peers.`, lesson: `A new technology shows up first in who is not hired, long before it shows up in who is fired.`, s: ["yale", "canaries", "amodei"] }
];

/* ------------------------------------------------------------- what to do
 * Actions that follow from the outlook. Each one names the finding it rests on.
 * The four lists hold in every scenario; byScenario says what differs.
 * Source ids starting "x-" are posts on X (see FJM.postTopics below): commentary, not data.
 */
FJM.actions = {
  groups: [
    { id: "do-work", short: "Work or study", who: "If you work or study", items: [
      { t: "Learn to direct and check AI inside your own field", why: `About 39% of employed Americans used generative AI at work in a given week of 2026, yet it assisted only 6% of hours. The advantage is in that gap: knowing a field well enough to set the task and to tell when the answer is wrong.`, s: ["stl", "wef", "x-amodei"], view: true },
      { t: "Get real responsibility early", why: `The squeeze is on entry-level work: employment of 22-to-25-year-olds in the most exposed occupations is 19% behind their peers, while experienced workers show no such gap. Experience and judgment are what is protected, so choose first jobs, apprenticeships and projects for what they let you own.`, s: ["canaries", "bgi"], view: true },
      { t: "Lean towards work that needs hands, presence or a name on the decision", why: `Ageing fixes the demand: health care and social assistance supply 37% of new US jobs to 2035, and the world is short of health workers. Robots reach this work a decade or more after software reaches office work.`, s: ["bls", "who", "bernstein"], view: true },
      { t: "Plan for several occupations and a longer working life", why: `About 60% of US jobs in 2018 were in kinds of work that did not exist in 1940, and pension ages are rising. Treat learning as something done every few years, not once, and keep the costs of changing direction low.`, s: ["autor", "oecd-pen"], view: true },
      { t: "Build the working method, not just the prompt", why: `Accounts of how Andrej Karpathy works with AI agents make one point twice over: results depend less on which model is used, or on clever prompts, than on what surrounds it. That means clean context, tools, a loop in which the work is checked, and limits on what the agent may do. It is a skill that can be practised now, and the courses for it are free.`, s: ["x-karpathy-harness", "x-karpathy-work", "x-amodei"], view: true },
      { t: "Treat years in a traditional industry as an asset", why: `Y Combinator expects new firms in tax, audit, insurance, mortgages and parts of health care and logistics to deliver services with AI doing most of the work, and it looks for founders who know the industry from the inside. Someone who has done the work can tell which steps a machine can take and which need a person. The advice is to start with a few real clients, learn how the work is delivered, then automate what repeats.`, s: ["yc-services"], view: true },
      { t: "Bring proof of what you can do, and knowledge a model lacks", why: `A former Citadel managing director expects the routine research work of a stock analyst to be automated within three years, and fewer hedge-fund jobs by 2028. His advice to students is to arrive with a set of tests showing what their AI work gets right, not a demonstration, and to build expertise that can be handed to a model. This is one practitioner's forecast, not a measurement.`, s: ["x-watson"], view: true }
    ] },
    { id: "do-teach", short: "Teachers", who: "If you teach or run a school", items: [
      { t: "Move explanation and drill out of class time", why: `Demis Hassabis, who leads Google DeepMind, argues for turning the classroom round: rote learning done at home, at each pupil's own pace, with an AI tutor, and core lectures given once by the best teachers instead of being prepared separately in every school.`, s: ["x-hassabis"] },
      { t: "Use class time for what a tutor cannot give", why: `He names what should fill the freed hours: people skills, projects, entrepreneurship, creativity and judgment. These match the work this site expects to last longest, the kind that needs presence, trust or a name on the decision.`, s: ["x-hassabis"], view: true },
      { t: "Assess judgment and finished work, not recall", why: `When a correct answer costs almost nothing, an exam that rewards recall stops telling students apart. What employers still pay for is experience and judgment: experienced workers show no gap in the occupations where the youngest have fallen 19% behind.`, s: ["canaries"], view: true },
      { t: "Teach every student to direct AI and to check it", why: `About 39% of employed Americans use generative AI at work in a given week, but for only 6% of hours. Using it well is the scarce skill, and it can be taught. Asked what a school-leaver should do, the head of Anthropic is reported to have answered: learn to use AI.`, s: ["stl", "x-amodei"], view: true }
    ] },
    { id: "do-employ", short: "Employers", who: "If you employ people", items: [
      { t: "Redesign the work, not just the toolkit", why: `American factories took thirty years to gain from electricity because the gain came from rebuilding the factory, not from swapping the motor. The same lag separates firms that use AI from firms reorganised around it.`, s: ["farm", "census"], view: true },
      { t: "Keep hiring and training juniors", why: `Cutting entry-level roles saves money now and removes the people who would be your experienced staff in the 2040s, when the working-age population of ageing countries is smaller than today.`, s: ["bgi", "un"], view: true },
      { t: "In ageing countries, plan for too few workers", why: `The OECD's working-age population is projected to be 8% smaller by 2060. Automation there fills a gap before it displaces anyone; retention, older workers and migration matter as much as technology.`, s: ["oecd-emp"], view: true },
      { t: "Keep a named person answerable for what machines decide", why: `Trust, law and liability are why the automation curves on this site level off below 100%. Firms that can show who is accountable will be allowed to automate more. Geoffrey Hinton's warning, that a system able to plan far ahead has a reason to avoid being switched off, is the far end of the same concern.`, s: ["x-hinton"], view: true }
    ] },
    { id: "do-policy", short: "Policy makers", who: "If you make policy", items: [
      { t: "Rebuild the ladder into work", why: `If routine junior tasks go first, apprenticeships, paid traineeships and work-based study have to replace them as the way people gain experience.`, s: ["bgi"], view: true },
      { t: "Settle how the gains are shared before the crossover, not after", why: `Economists surveyed in 2025–26 expect labour's share of US income to fall from about 54% in 2030 to 50% in 2050, and the richest tenth's share of wealth to rise to 75%, even without rapid AI. Tax, ownership and working-time rules are easier to change before incomes diverge.`, s: ["fri"], view: true },
      { t: "Adapt pensions, health and care to an older population", why: `The world goes from 16 to about 35 people over 65 for every 100 of working age by 2076. This is the most certain number on the site.`, s: ["un", "oecd-pen"] },
      { t: "Create jobs where the workers will be", why: `1.2 billion young people reach working age in emerging economies between 2025 and 2035, against about 420 million jobs on current trends, and by the 2070s more than a third of the world's working-age people live in Africa.`, s: ["wb", "un"] }
    ] }
  ],
  byScenario: {
    gradual: `Ordinary career planning mostly holds. The larger risks are demographic: too few workers and carers in ageing countries, too few jobs in young ones. Do not wait for AI to solve either.`,
    steady: `Expect one major change of occupation in mid-career and a decade of reorganisation in the 2030s. Skills go out of date faster than degrees are earned, so the capacity to retrain matters more than the first qualification.`,
    rapid: `Wages become a less reliable source of income within twenty years. What then matters most is decided by institutions, early: income support, access to ownership of automated capital, and who is accountable for machines.`
  }
};

/* ---------------------------------------- a closer look: finance and investment */
FJM.finance = {
  official: {
    benchmark: 3.5,
    s: ["bls-fin"],
    // BLS Table 1.2. Growth is percent over the decade. Openings are annual average counts.
    roles: [
      { name: "Financial and investment analysts", growth: 7.2, openings: 24700,
        routine: "Update a valuation model after an earnings release.",
        judgment: "Decide whether weaker margins change the investment thesis." },
      { name: "Accountants and auditors", growth: 5.0, openings: 115300,
        routine: "Match ledger entries to invoices and flag exceptions.",
        judgment: "Decide whether an unexplained difference is material enough to investigate." },
      { name: "Personal financial advisors", growth: 1.4, openings: 17100,
        routine: "Recalculate a retirement plan under several spending assumptions.",
        judgment: "Help a client choose a withdrawal plan they can live with in a downturn." },
      { name: "Credit analysts", growth: -4.3, openings: 3100,
        routine: "Extract debt balances and calculate interest coverage from a filing.",
        judgment: "Decide whether a borrower with seasonal cash flow can service its next payment." },
      { name: "Tellers", growth: -13.2, openings: 26800,
        routine: "Process a routine deposit and generate a receipt.",
        judgment: "Recognise an unusual withdrawal and decide when to involve a supervisor." }
    ]
  },
  investors: [
    { name: "Michael Watson", role: "Former head of equities engineering at Citadel",
      workflow: { title: "Automate the first pass", t: "Watson expects agents to prepare earnings briefs, compare valuations and track expectations within three years of his 2026 interview. The manager sets the context and has to defend the trade.", s: ["ooo-watson", "x-watson-pm"] },
      training: { title: "Show what your tools get right", t: "Watson expects smaller hedge-fund teams by 2028. He wants juniors to bring a set of tests that show when their research tools succeed or fail, alongside their own sector knowledge.", s: ["ooo-watson", "x-watson"] } },
    { name: "Brett Caughran", role: "Former portfolio manager at Citadel and D. E. Shaw",
      workflow: { title: "Find the consensus faster", t: "Caughran uses AI to reach the market’s starting view quickly. The analyst earns an edge by identifying the two or three variables that could make that view wrong.", s: ["ooo-caughran"] },
      training: { title: "Practise finding what matters", t: "Caughran sees a good time to enter equity research. A junior who can explain which assumptions drive a valuation can contribute even when everyone has the same AI summary.", s: ["ooo-caughran"] } },
    { name: "Alix Pasquet", role: "Hedge-fund manager",
      workflow: { title: "Keep the manual work", t: "Pasquet keeps AI tools away from his analysts. In his view, getting to an answer faster can weaken the research that supports the fund’s investment decisions.", s: ["ooo-pasquet"] },
      training: { title: "Build judgment through repetition", t: "Pasquet argues that working through research by hand is how young investors develop judgment. Delegating the early steps removes opportunities to learn from them.", s: ["ooo-pasquet"] } }
  ],
  debate: {
    workflow: "The disagreement starts with the earnings brief. Is producing it a task to delegate, a shortcut to consensus, or part of discovering what the market has missed?",
    training: "If juniors stop building the first model, where will they practise challenging its assumptions? Each approach gives them a different route to that skill."
  },
  watsonDetail: [
    { t: "Watson envisages a research agent following each stock between earnings reports and other agents informing sizing and risk. By the end of 2028, he expects portfolio managers to have recorded their methods and reasoning in those systems.", s: ["ooo-watson", "x-watson-pm"] },
    { t: "He sees pressure on multi-manager funds if gains in successful teams are paid out while the firm absorbs losses elsewhere. He suggests proprietary trading firms may adapt faster, family offices may grow and some senior analysts may move from selecting investments to creating them.", s: ["ooo-watson", "x-watson"] }
  ],
  scenarios: {
    gradual: { mechanism: "Routine preparation gets cheaper while demand for advice and review can support headcount. Client relationships and responsibility for signing off on decisions slow the shift.", watch: "Do employers keep hiring juniors and give them time to review work with senior staff?" },
    steady: { mechanism: "As research and reporting take fewer hours, one analyst can cover more companies. Firms can expand coverage or reduce team size. The balance determines what happens to hiring.", watch: "Track companies covered per analyst alongside junior hiring. Rising coverage with fewer recruits would support this reading." },
    rapid: { mechanism: "If research agents can monitor many companies at once, teams could shrink quickly. Managers would spend more time challenging assumptions, deciding how much risk to take and explaining decisions to clients.", watch: "Look for sustained cuts to analyst teams even as the number of companies they cover holds steady or rises." }
  }
};

/* --------------------------------------------- a new kind of firm: AI-native services
 * Y Combinator's talk, in this site's words, and what it implies for jobs.
 * The worked examples and the reading are this site's judgment.
 */
FJM.services = {
  lede: `Y Combinator, the startup accelerator, expects some of the largest companies of the next decade to be service firms rebuilt so that AI does most of the work: tax, audit, insurance, law, parts of health care and logistics. Such a firm sells the finished work, so it competes for jobs directly instead of making staff faster.`,
  shift: [
    { h: "Software sold a tool", p: `The customer’s own staff did the work, and paid per user or per month.` },
    { h: "An AI-native firm sells the result", p: `A filed tax return, a settled claim, an approved submission, paid per outcome. The customer does not see how much was done by people and how much by models.` }
  ],
  tests: [
    { t: "Already outsourced", p: `Customers pay a vendor for this today and care about the result, not how it is made. The new firm replaces a supplier instead of asking customers to change how they work.` },
    { t: "Mostly automatable", p: `Most steps can run without a person, and human judgment is needed at a few points only. If every order still needs a lot of human work, it is a traditional service firm.` },
    { t: "Hard enough to need experts", p: `If one prompt could solve the problem, customers would soon solve it themselves. The value is in work that needs industry knowledge, judgment and a complex workflow together.` },
    { t: "Regulated", p: `Licences and legal accountability raise the bar for newcomers. Panacea, a YC company, pairs experienced FDA regulatory consultants with an AI platform: a rival can copy the software, not the experience and credentials.` }
  ],
  exclude: `YC advises against businesses that need equipment and on-site labour. Software margins do not reach physical operations, so it leaves them to robotics founders.`,
  run: [
    { t: "Measure throughput, turnaround and variance", p: `How many orders are finished a day, how long each takes, and how much quality varies between them. Inconsistent results lose customers faster than higher prices or slower delivery.` },
    { t: "Start with people and AI, then turn repeated work into systems", p: `Take on only a few early clients. Repeated steps become agents, skills, knowledge bases and standard workflows; otherwise ten times the customers needs ten times the staff.` },
    { t: "Price on the value delivered", p: `Charge per outcome, not per seat, hour or amount of computing used. Panacea charges per completed study, where the industry bills by the hour.` },
    { t: "Aim for software-like margins", p: `YC calls the shrinking human time per order “AI operating leverage”. Traditional service firms top out at margins of about 30%; the bet is 50% or more, in markets two to three times the size of software’s.` }
  ],
  marks: { yes: "Yes", partly: "Partly", no: "No" },
  examples: [
    { name: "Tax preparation", r: ["yes", "yes", "yes", "yes"],
      why: [`Households and firms already pay preparers.`, `Most returns follow rules and records.`, `Complex returns need a professional.`, `Preparers are registered and sign returns.`],
      verdict: `Passes all four, and YC names tax as a fit.`,
      jobs: `Seasonal preparation work shrinks. The people who stay review, sign and take the difficult cases.` },
    { name: "Insurance claims", r: ["yes", "partly", "yes", "yes"],
      why: [`Insurers already use outside claims administrators.`, `Desk work can be automated; inspections and disputes cannot.`, `Assessing cover and liability takes expertise.`, `Adjusters are licensed in most US states.`],
      verdict: `A strong fit for desk-based claims; YC names insurance.`,
      jobs: `Claims handling at a desk goes first. Field inspection and disputed claims keep people longer.` },
    { name: "FDA filings", r: ["yes", "partly", "yes", "yes"],
      why: [`Biotechs and device makers hire regulatory consultants.`, `Drafting and checking documents can be automated; strategy cannot.`, `Submissions need years of regulatory experience.`, `The work is the regulation itself.`],
      verdict: `YC’s own example, through Panacea.`,
      jobs: `Senior consultants handle more submissions each. Junior drafting work shrinks.` },
    { name: "Bookkeeping", r: ["yes", "yes", "partly", "no"],
      why: [`Small firms often outsource it.`, `Most entries follow fixed rules.`, `Routine books are close to what a tool can do alone.`, `Bookkeeping itself is not licensed.`],
      verdict: `Fits, but with little to protect it: prices are likely to fall fast.`,
      jobs: `Fewer bookkeepers per client. The work left is catching errors and advising.` },
    { name: "Customer support", r: ["yes", "yes", "no", "no"],
      why: [`Call centres are a large outsourced industry.`, `Most enquiries are routine.`, `Much of it is simple enough for a company’s own AI tool.`, `Little regulation in most sectors.`],
      verdict: `Fails the expertise test, so companies may automate it with software themselves.`,
      jobs: `The jobs shrink either way; what differs is who sells the automation.` },
    { name: "Home repairs", r: ["yes", "no", "partly", "partly"],
      why: [`Households hire tradespeople.`, `The work is physical and on site.`, `Skilled trades take years to learn.`, `Some trades are licensed.`],
      verdict: `Outside the model: YC leaves physical work to robotics.`,
      jobs: `Demand for trades holds up longest, as the job table above shows.` }
  ],
  reading: [
    { t: "It competes for the job, not the task", p: `Software made a worker faster. A firm that sells the finished work replaces the vendor, and the vendor’s staff, as a whole. Work that is already outsourced is first in line, because the customer only has to change supplier.` },
    { t: "Fewer people per order is the business model", p: `These firms are judged on how little human time each order needs, so revenue can grow without hiring in step. In the Steady scenario this is one of the main routes by which the reorganisation of the 2030s reaches service jobs.` },
    { t: "Those who stay hold judgment, quality and the licence", p: `In YC’s picture people make the key decisions, check quality and deal with the client, and in regulated work a licensed person signs. The production work beneath them, often done by juniors, is what shrinks: the same first-rung problem as in finance.` },
    { t: "Industry experience becomes a way in", p: `YC wants founders who know an industry from the inside as well as AI and operations. Expect many small firms and one-person companies, and new roles that connect a client’s workflow to AI, such as forward-deployed engineers.` },
    { t: "Read it as an investor’s thesis", p: `Steady quality at scale, outcome pricing and 50% margins are targets. Few such firms have shown them yet, and in regulated work the liability is real.` }
  ],
  via: `This block came to the site through a Chinese-language summary of the talk posted on X by MX狗哥 (@RachidSettas) in early December 2026. Its points are checked here against the talk itself; the summary’s pricing examples in yuan, and its advice to start from an industry you know, are the poster’s own.`,
  s: ["yc-services"]
};

/* -------------------------------------------------- new rails: AI, crypto and quantum
 * Franklin Templeton's essay "The New Triad", summarised in this site's words, not reproduced.
 * `stages` follows the essay's account of who carries out a transaction. The job outcomes
 * beside each stage (`work`) come from the sources named there, not from the essay.
 */
FJM.rails = {
  lede: `Franklin Templeton, an asset manager, argues that three technologies arriving together will change who carries out a transaction: AI agents decide and act, blockchains record and settle, and quantum computing later adds computing power. Its essay of December 2026 traces the same shift through the last sixty years, and that history can be checked against job counts.`,
  s: ["ft-triad"],
  triad: [
    { name: "Artificial intelligence", part: "decides and acts",
      claim: `Agents plan a task, act and check the result with little supervision. Given access to accounts and wallets of their own, they can buy and sell.`,
      check: `At work on screen-based tasks, though generative AI still assisted only 6.3% of US work hours in mid-2026.`, s: ["stl"] },
    { name: "Crypto technologies", part: "record and settle",
      claim: `Wallets, shared ledgers and self-executing contracts let two parties deal without a company in the middle. Both see the same record, payment is final in seconds, and token holders vote on the network’s rules.`,
      check: `In use, but small. Franklin Templeton’s own tokenised funds held about $2.6 billion in October 2026.`, s: ["benji-cost"] },
    { name: "Quantum computing", part: "computes",
      claim: `Quantum bits hold many combinations at once, allowing calculations beyond today’s machines. Practical use will take time; the nearer effect is the threat to today’s encryption.`,
      check: `No date for a useful machine, but firm dates for the defence. US standards deprecate today’s public-key encryption after 2030 and disallow it after 2035. On 2 December 2026 US agencies urged a faster move after AI firms disclosed discoveries affecting some encryption in use; they saw no immediate and widespread threat.`, s: ["nist-pqc", "record-crypto"] }
  ],
  stages: [
    { when: "1960", name: "A clerk, by hand", term: "",
      who: `The company’s own staff. The customer asks, and waits.`,
      example: { t: `Booking a flight meant an agent finding a card in a rotating file and writing out the ticket. It took 90 minutes on average.`, s: ["ibm-sabre"] },
      work: { t: `Every transaction takes a person’s time, so a firm can grow only by adding clerks.`, s: [], view: true } },
    { when: "1964", name: "A clerk at a terminal", term: "one-to-many",
      who: `Still the company’s staff, now typing into the company’s own system.`,
      example: { t: `American Airlines’ Sabre system cut a booking to a few seconds. By the mid-1960s it handled 7,500 reservations an hour.`, s: ["ibm-sabre"] },
      work: { t: `Each agent could serve far more customers, and the job stayed. Travel agencies were still hiring a generation later: 143,500 US jobs in 1987, when the official count begins, and 191,600 at the peak in 1997.`, s: ["bls-travel"], view: true } },
    { when: "1999", name: "The customer, online", term: "many-to-one",
      who: `The customer, typing straight into the company’s system.`,
      example: { t: `By mid-1999 four million Americans had online brokerage accounts and placed about a quarter of retail share trades, the essay reports.`, s: ["ft-triad"] },
      work: { t: `The middleman’s keying task went, and the jobs followed. US travel agencies employed 93,800 people in 2025, about half the 1997 peak. The 61,500 travel agents who remain advise and plan as well as book, and officials expect little change in their number to 2035. Bank tellers are on the same path: 13% fewer by 2035 in official projections.`, s: ["bls-travel", "bls-ooh-travel", "bls-fin"], view: true } },
    { when: "2010s", name: "Two strangers, on a platform", term: "many-to-many",
      who: `Buyers and sellers both serve themselves. A company sits between them, sets the rules, takes a fee from each side and keeps the data.`,
      example: { t: `Ride-sharing, home-letting and app stores. The essay’s complaint is that the platform’s owner can change prices or cut off a user at will.`, s: ["ft-triad"] },
      work: { t: `The work moves outside the firm. Uber counts 9.7 million drivers and couriers a month, whom it treats as independent contractors, against about 34,000 employees: roughly 285 earners for each employee.`, s: ["uber-q4", "uber-ar"], view: true } },
    { when: "2021", name: "A contract between peers", term: "peer-to-peer",
      who: `Software on a shared ledger. A contract holds the terms, a data feed confirms delivery and payment moves from one wallet to the other.`,
      example: { t: `In the essay’s account, Franklin Templeton’s tokenised money fund, launched in 2021, uses four such contracts: one checks that the buyer has passed identity checks, one issues the shares, one works out each day’s yield and one pays it.`, s: ["ft-triad", "benji-cost"] },
      work: { t: `Record-keeping and settlement are the tasks at stake. The firm has said that about 50,000 fund transactions cost it roughly $1.50 each on its conventional transfer-agency system and about $1.13 in total on a blockchain. Its transfer agent still holds the controls to correct errors and freeze accounts.`, s: ["benji-cost"], view: true } },
    { when: "2025", name: "Software on both sides", term: "machine-to-machine",
      who: `AI agents with their own identities and wallets, buying and paying per request. People set the goal and the spending limit.`,
      example: { t: `Agents made about 140 million payments in nine months of 2025, worth $43 million in all: 31 cents each on average. The essay argues that card fees would swallow payments that small, which is why they run on blockchains.`, s: ["nevermined-micro", "ft-triad"] },
      work: { t: `Too early for job counts, and the volumes are small: Visa processes 140 million transactions about every four hours. One firm built for this stage, the personal-agent start-up Instinct, had 14 employees when investors valued it at $10 billion in September 2026.`, s: ["visa-fy26", "instinct"], view: true } }
  ],
  reading: [
    { t: "Read it as a direction, from an interested party", p: `Franklin Templeton sells tokenised funds and crypto products, and the essay uses its own platform as the example. Its legal notes are more cautious than its argument: blockchain, they say, “may never be implemented to a scale that provides identifiable benefits”.`, s: ["ft-triad"] },
    { t: "The history supports the mechanism, with a long lag", p: `At each stage a keying or checking task left the person in the middle, and the job count followed years later. Travel agencies were still adding jobs in 1997, 33 years after Sabre, and halved only once customers could book for themselves. This is the third step of this site’s reasoning, count tasks rather than jobs, seen in one industry.`, s: ["bls-travel", "ibm-sabre"] },
    { t: "In finance the exposed work is in the middle and the back office", p: `Settlement, reconciliation and transfer-agency work exists because separate records have to be made to agree. A shared ledger removes the reason for the task instead of speeding it up. That fits this site’s rating for finance and accounting: less work from 2036 in the Steady scenario. The work that grows is writing and auditing the contracts, holding the keys, setting limits for agents and moving every system to new encryption before the 2030 and 2035 deadlines.`, s: ["benji-cost", "nist-pqc"] },
    { t: "One of its numbers measures something else", p: `The essay puts machine-to-machine payments at $7.84 billion in 2025 and $52.62 billion in 2030. At its source that is a research firm’s estimate of the market for AI agent software, not of payments, and the payments counted so far are far smaller. The direction of the argument survives, but the last stage is still too small to measure in jobs.`, s: ["nevermined-a2a", "nevermined-micro"] }
  ],
  // the figures behind the sentences above, kept here so that tools/verify.mjs can recompute them
  inputs: { sabreYear: 1964, travelFirstYear: 1987, travelFirst: 143500, travelPeakYear: 1997, travelPeak: 191600, travel2025: 93800,
    uberEarners: 9.7e6, uberStaff: 34000, agentPayments: 140e6, agentValue: 43e6, visaQuarter: 74.2e9, visaQuarterDays: 92 },
  via: `This block summarises “The New Triad: Technologies That Will Define the 21st Century” by Sandy Kaul, head of digital assets and innovation at Franklin Templeton, published on 9 December 2026 and shared with this site as text. It is a summary in this site’s words, not a reproduction, and the job figures beside each stage come from the sources named there, not from the essay. The essay gives 45 minutes for a booking before Sabre; IBM’s own history says 90, and that is the figure used here. Nothing in this block is investment advice.`
};

/* -------------------------------------------------- starting over: what protects a career, tested
 * An essay argues that every protection a working person relies on will be gone within eighteen months,
 * and that the one left is being able to start again. It is summarised here in this site's words and
 * grouped in this site's way (four kinds of protection), not reproduced. `claim` is the summary; `check`
 * and `verdict` are this site's. `ways` drives the small line diagram: positions are percentages of the
 * two years shown, so that one quarter is six months and `stop` is the day the present work stops paying.
 * `clock` is this site's judgment of the essay's eighteen months in each scenario.
 */
FJM.restart = {
  lede: `An essay on X, shared with this site in December 2026, asks readers to list whatever they believe protects their working life, such as a skill, a licence, a reputation or an audience, and to imagine it all gone within eighteen months. One protection, it concludes, may survive: being able to start again. Its list is sorted here into four kinds and set against the evidence.`,
  s: ["last-moat"],
  kinds: [
    { name: "What you can do", covers: "A practised skill, and the years behind it",
      claim: `The essay separates the judgment about what a job needs from the craft of carrying it out. The craft, it says, can now be had from an AI subscription, and most clients cannot tell the result from an expert’s. The years behind a skill stop justifying its price, because a newcomer with the tools covers the same ground in a month.`,
      check: { t: `Measured, where skill is sold by the job. Within eight months of ChatGPT’s release, job posts for writing and coding on a large freelance platform fell 21% against posts for manual work. Freelancers in the most exposed fields won about 2% fewer contracts and earned about 5% less, and those with the best records were hit at least as hard. The compression measured so far is smaller than years into a month: among 5,172 customer-support agents, AI brought people two months into the job level with colleagues who had more than six. And among employees the squeeze so far is on the young, not the experienced.`, s: ["freelance-demand", "freelance-earnings", "genai-at-work", "canaries"] },
      verdict: { mark: "early", label: "Going first", t: `Where skill is sold by the job, the effect is already measured. Among employees, experience has held so far.` } },
    { name: "What you know", covers: "Knowledge clients lack, private methods, being the one who understands the system",
      claim: `Three protections rest on knowing more than the client or the employer, and on each the essay makes the same move: the gap closes. Clients bring AI answers that are partly wrong and expect the fixing to cost less. Models err less with each release. A private method is either unknown or, once published, repeated by every model. And the one person who understands a system becomes replaceable as tools learn to read systems nobody documented.`,
      check: { t: `The mechanism is real, and nobody has yet counted its effect on jobs. The longest task AI can finish alone is about 27 hours of expert work at a 50% success rate, and that length has been doubling every 3.6 months, with weaker results on open-ended work. In the consultants experiment, answers written with AI on a problem beyond the model were wrong more often and read as more persuasive. That is the essay’s point about clients who cannot tell which part is wrong. It is also why the expert is still needed.`, s: ["metr", "jagged-frontier"], view: true },
      verdict: { mark: "catch", label: "Under pressure", t: `The gap between expert and client is narrowing. No study has yet counted what that does to jobs.` } },
    { name: "Who knows you", covers: "An audience, a mailing list, a good name, the right contacts",
      claim: `Four protections depend on other people’s attention, and the essay’s case is that none of them is owned. A platform’s owner can close it or start charging for reach. Readers drift away without saying so. Goodwill does not decide who gets hired, and the one person who argues for you can leave.`,
      check: { t: `True, and older than AI. Twitter announced the closure of Vine in October 2016 and shut the app in January 2017. But by July 2016 over half of Vine’s 9,725 leading accounts had already stopped posting or closed, and its stars were moving to YouTube, Instagram and Facebook, which suggests the most followed had somewhere to take their audience. On contacts the evidence adds something. In five years of experiments on 20 million LinkedIn members, the ties that led to the most job moves were moderately weak ones: acquaintances more than close contacts. Losing one champion matters less than how many people half-know you.`, s: ["vine-closure", "vine-end", "weak-ties"], view: true },
      verdict: { mark: "frail", label: "Fragile, AI or not", t: `Audiences, reputations and contacts were never owned. The evidence here is about platforms and people, not about models.` } },
    { name: "What you are licensed to do", covers: "A degree, an accreditation, a licence",
      claim: `Here the essay gives the most ground. Being accredited or regulated helps, it says, and may buy time, but clients can increasingly judge work by trying it. Its example is the licensed taxi trade, which lost to Uber all the same.`,
      check: { t: `The example holds. A New York taxi medallion sold for about $1.05 million in 2014, the year Uber cut the fares of its low-cost service in the city by 20%, and one sold for $241,000 in March 2017. But Uber won by working around the medallion, not by making the driver unnecessary. The investors who fund the challengers treat regulation as protection: Y Combinator lists it among its four tests, because a rival can copy the software and not the credentials. And this site rates licensed clinical work above today’s level in every scenario at every horizon to 2056.`, s: ["medallion-fall", "uber-farecut", "yc-services"], view: true },
      verdict: { mark: "with", label: "Holding, for now", t: `The essay’s most hedged claim, and the evidence is on the side of the hedge. Regulation slows entry until someone finds a way round it.` } }
  ],
  ways: {
    sub: `A sketch, not a forecast: nobody knows the day a line of work stops paying. The essay’s advice and the trap in the block above differ in when the next thing is begun, and in what happens when it gets hard. One division is six months, the essay’s time for becoming decent at something new.`,
    stop: 50,
    options: [
      { id: "early", name: "Start early",
        caption: `Begun while the present work still pays. The essay’s aim is to be six months in on the day the old work stops, so that the bad first months are paid for.`,
        next: [{ from: 25, to: 50, kind: "learn" }, { from: 50, to: 100, kind: "pay" }], gap: null },
      { id: "late", name: "Start late",
        caption: `Begun on the day the old work stops. The same bad first months now have nothing paying beside them.`,
        next: [{ from: 50, to: 75, kind: "learn" }, { from: 75, to: 100, kind: "pay" }], gap: [50, 75] },
      { id: "again", name: "Start again and again",
        caption: `Begun early, and dropped each time it gets hard: stop 6 of the loop above. However early the first start, none reaches the point where it pays.`,
        next: [{ from: 25, to: 40, kind: "learn", dropped: true }, { from: 45, to: 60, kind: "learn", dropped: true }, { from: 65, to: 80, kind: "learn", dropped: true }, { from: 85, to: 100, kind: "learn" }], gap: [50, 100] }
    ]
  },
  routine: {
    p: `The essay ends with a routine for staying able to move, sorted here into five habits in this site’s words. Three carry a note from this site.`,
    s: ["last-moat"],
    items: [
      { t: "Know what you are paid for", p: `List each difficulty that clients pay you to remove, with a guess at what will remove it instead, and when.` },
      { t: "Test yourself against the tools", p: `Once a quarter, redo your own job from scratch as a newcomer with current tools would. Give the tools you have dismissed two weeks of real work.`,
        check: { t: `Feeling is a poor guide here: in a 2025 trial, experienced developers believed AI had made them faster when they had been measured slower.`, s: ["metr-rct"] } },
      { t: "Stay a beginner at something", p: `Three hours a week on work that someone might pay for, shown before it is good and reviewed every six weeks.` },
      { t: "Ask, and look around", p: `Each week, ask someone who relies on you what they have stopped needing, and do not argue. Take the odd meeting.`,
        check: { t: `Job moves come through acquaintances more than through close contacts.`, s: ["weak-ties"] } },
      { t: "Travel light", p: `Drop one commitment a year, keep fixed costs low and hold six months of expenses in reserve, or one month to begin with.`,
        check: { t: `Personal finance, which this site does not assess. It is also what makes the rest affordable: starting again is easier with savings and without dependants.`, s: [], view: true } }
    ]
  },
  clock: {
    gradual: `Eighteen months is too short for most work. Skill sold by the job is under pressure already, but organisations change slowly on this path, and experience keeps its price into the 2040s.`,
    steady: `About right for skill sold by the job, too short for the rest. Knowledge and position give way more slowly, over the 2030s and 2040s, as employers catch up with the tools.`,
    rapid: `The closest fit, and still early for most fields. This site’s Rapid ratings for 2031 put office support far below today’s level, and law and software near it. By the mid-2030s, what still protects is a licence, a name on the decision or physical presence.`
  },
  reading: [
    { t: "The direction has evidence. The clock does not.", p: `Where skill is sold by the job, the change was measurable within eight months of ChatGPT. Across the labour market it is not: there was no clear AI-related shift in the mix of US occupations as of autumn 2026, AI assisted about 6% of US work hours, and economists give even this site’s Rapid scenario about one chance in seven. The author has made the objection elsewhere. A piece of July 2026 calls it wrong to give people three, six or twelve months to adapt, and says such predictions keep failing. The eighteen months read better as a prompt than as a forecast.`, s: ["freelance-demand", "yale", "stl", "fri", "westenberg-underclass"] },
    { t: "Its two lessons from history hold, one with a caveat", p: `The essay says that pay lags reality, and gives two cases. New York taxi medallions changed hands for more than $1 million in 2014, the year Uber cut its fares there, and one sold three years later for 77% less. That case holds. Chegg’s shares did peak 21 months before ChatGPT appeared, at $113.51 in February 2021. But that was a pandemic peak. By the time the company first blamed ChatGPT, in May 2023, the shares were already about 85% lower. They lost another 48% the next day. The second case shows less than it seems to.`, s: ["medallion-fall", "uber-farecut", "chegg-peak", "chegg-drop"] },
    { t: "It argues with the block above, and both can be right", p: `“What not to do” treats restarting as the trap. This essay treats it as the last protection. The difference is the trigger. Here a move is set off by evidence from the market, such as losing the two largest clients, and begun while the old work still pays. In the trap it is set off by the work getting hard. The essay’s own routine comes close to the trap: it reviews each project after six weeks, yet allows six months to become decent at one. So far the data favour depth: experienced employees have held their ground. Starting over is insurance on a career, not a substitute for one.`, s: ["last-moat", "canaries"] }
  ],
  // the figures behind the sentences above, kept here so that tools/verify.mjs can recompute them
  inputs: { freelancePosts: 21, freelanceMonths: 8, contracts: 2, earnings: 5, agents: 5172, tenureWithAI: 2, tenureWithout: 6,
    taskHours: 27, doublingMonths: 3.6, vineAccounts: 9725, linkedinMembers: 20e6, linkedinYears: 5,
    medallion2014: 1.05e6, medallion2017: 241000, medallionFall: 77, fareCut: 20, clinicalTo: 2056,
    cheggPeak: 113.51, cheggPeakDate: "2021-02-12", chatgptDate: "2022-11-30", cheggClose: 9.08, cheggDrop: 48, cheggBelowPeak: 85, cheggMonths: 21,
    rapidOneIn: 7, hoursShare: 6, essayMonths: 18, learningMonths: 6, reviewWeeks: 6, savingsMonths: [6, 1] },
  via: `This block summarises “The Last Moat Is Knowing How To Start Over”, an essay by JA Westenberg published on X and shared with this site as text on 17 December 2026, without a link. It is summarised and sorted in this site’s way, not reproduced. The checks, the verdicts and the diagram are this site’s. Nothing here is career or financial advice for any one person.`
};

/* -------------------------------------------------- working for yourself: ten small businesses, tested
 * A Chinese-language post lists ten businesses an ordinary person could start between 2026 and 2036.
 * It is summarised here in this site's words, not translated or reproduced. The groups follow the
 * post's own four parts. `check` and `catch` are this site's, from the sources named. `fit` is the
 * site's judgment of how the force behind each idea looks to 2036 in each scenario: "with" (the force
 * is with it), "catch" (works, with a catch), "early" (the window closes early) or "none" (not
 * assessed). `note` is one sentence for every scenario, or one per scenario where the pace of AI
 * changes the answer.
 */
FJM.ventures = {
  lede: `A Chinese-language post shared in December 2026 lists ten small businesses that an ordinary person, with no family money and no elite degree, could start between 2026 and 2036. It tells readers to ignore the grand themes, such as commercial space and nuclear fusion, and to earn from slow, sure things instead: technology that spreads unevenly, a population that is ageing and living alone, and customers who mend more and buy less. Each idea is set here against this site’s evidence.`,
  s: ["ten-businesses"],
  fitLabels: { with: "Force is with it", catch: "Works, with a catch", early: "Window closes early", none: "Not assessed" },
  fitOrder: ["with", "catch", "early", "none"],
  groups: [
    { name: "AI spreads more slowly than it improves",
      t: `The first three ideas earn from the gap between what AI can do and what people have learned to do with it. The gap is real: in mid-2026 generative AI assisted 6.3% of US work hours, and about a fifth of US firms used AI in a business function.`, s: ["stl", "btos-may"],
      ideas: [
        { name: "Set up AI for small firms",
          what: `Package existing AI tools into ready-made workflows for one trade: replies to enquiries, customs paperwork, batch video editing, order follow-up. Charge small-business owners a yearly fee, or a share of the wages saved. The post’s premise is that most owners cannot yet write a good prompt.`,
          check: { t: `This is the small end of the AI-native service firm described under Jobs, and the demand is there: most firms have not yet built AI into how they work.`, s: ["census", "yc-services"] },
          more: { href: "#services", label: "AI-native service firms" },
          catch: { t: `Y Combinator’s third test is the warning. If one prompt could solve a problem, customers soon solve it themselves, and the tools get easier every year. What lasts is knowledge of the trade, not knowledge of the tools.`, s: ["yc-services"], view: true },
          fit: { gradual: "with", steady: "with", rapid: "early" },
          note: { gradual: `Adoption takes a generation, so the gap stays open well past 2036.`, steady: `Adoption lags capability by about a decade: a good ten years, and then the gap closes.`, rapid: `Small firms get agents that set themselves up. The gap closes within a few years.` } },
        { name: "Make to order on desktop machines",
          what: `Run a small farm of 3D printers and laser engravers and sell one-off parts that large makers will not tool up for, such as fittings for discontinued cameras, campervans or one model of coffee machine. Find buyers on Etsy and enthusiast forums, and print only when an order arrives.`,
          check: { t: `The machines are cheap and spreading fast. Shipments of 3D printers priced up to $2,500 were 23% higher in the second quarter of 2026 than a year earlier, and China exported 3.9 million 3D printers in the first half of the year.`, s: ["context-3dp"] },
          catch: { t: `That is also the problem: anyone can buy the same machine, and the printer maker Creality has warned of price competition. The post’s “gross margin above 500%” can only be a mark-up on materials, because a margin cannot pass 100% of the price, and it leaves out the seller’s time. What protects a seller is knowing a niche, not owning a printer.`, s: ["context-3dp"], view: true },
          fit: { gradual: "catch", steady: "catch", rapid: "catch" },
          note: `It does not depend on how fast AI moves. It depends on how many others buy a printer.` },
        { name: "Be the trusted human reviewer",
          what: `Choose one narrow buying decision, such as used electric cars for first-time buyers or back-support office equipment under 2,000 yuan. Test with your own money and tell the truth for three years. With 20,000 to 30,000 people who trust you, earn from group-buy commissions or paid advice.`,
          check: { t: `This site rates creative and media work “less” than today to 2036 in the Steady scenario, because small teams with AI can produce far more content. The post’s idea is the other side of that: when content costs nothing, a named person with a record is what stays scarce.`, s: [], view: true },
          catch: { t: `Slow and fragile. It takes years, depends on platforms that can change their rules, and one undisclosed paid placement undoes it. The post’s claim that fake reviews have multiplied a hundredfold is not sourced.`, s: [], view: true },
          fit: { gradual: "catch", steady: "with", rapid: "with" },
          note: { gradual: `Less machine-made noise, so a smaller premium for a human voice.`, steady: `Machine-made content floods in through the early 2030s, and a trusted name gains.`, rapid: `The flood comes sooner and the premium is higher. So is the supply of convincing fakes.` } }
      ] },
    { name: "The population turns",
      t: `The next three follow people, not technology. China’s over-65s grow from 214 million in 2026 to 324 million in 2036 in UN projections, while its working-age population falls by 75 million. Marriage registrations in 2025 were about half the 2013 number.`, s: ["un", "cn-marriage-2024", "cn-marriage-2025"],
      ideas: [
        { name: "Make homes safe for new retirees",
          what: `Serve people born in the 1960s and 1970s as they retire: two-hour bathroom refits with grab rails and non-slip floors that need no demolition, slow-paced tours and photography with no shopping stops, and gait insoles and light rehabilitation at home.`,
          check: { t: `The surest force on the list. China gains about 110 million people over 65 by 2036, all of them already born. Falls are the second-largest cause of accidental death worldwide, and people over 60 suffer the most fatal ones. The World Health Organization lists changes to the home among the measures that prevent them.`, s: ["un", "who-falls"] },
          catch: { t: `Not all of them can pay, whatever the post says about generous pensions. Retired urban employees received 3,825 yuan a month on average in 2024. The 180 million people on the residents’ scheme received 246 yuan. The customer is the urban retiree, or their children.`, s: ["caixin-pension", "cn-pension-residents"], view: true },
          fit: { gradual: "with", steady: "with", rapid: "with" },
          note: `The same whatever AI does: demography does not wait for technology.` },
        { name: "Serve people who live alone, and their pets",
          what: `Skip ordinary pet shops for high-priced emotional services: home nursing for old pets, pet funerals and keepsakes, and weekend interest groups for city people, such as alcohol-free socials, evening craft classes and hiking.`,
          check: { t: `The trend is real. Marriage registrations in China fell from 13.5 million in 2013 to 6.1 million in 2024, and recovered only to 6.8 million in 2025. City households spent 312.6 billion yuan on dogs and cats in 2025.`, s: ["cn-marriage-2024", "cn-marriage-2025", "pets-36kr"] },
          catch: { t: `The easy years are over. The number of pet dogs and cats grew by under 2% in 2025, and two listed pet companies reported net profits down by more than a third in the first half of 2026, amid heavy price competition. That evidence is from pet goods, not services, but it does not fit the post’s line that almost nobody haggles.`, s: ["pets-36kr"], view: true },
          fit: { gradual: "catch", steady: "catch", rapid: "catch" },
          note: `It depends on the incomes of young city workers more than on AI. Those incomes are under most pressure in Rapid.` },
        { name: "Help the tired middle-aged",
          what: `Offer people aged 35 to 60 services they can feel working, instead of supplements: posture and fascia studios for desk workers, bedroom refits for better sleep, and one-to-one reading of health-check reports with diet coaching.`,
          check: { t: `Demand fits this site’s outlook, which rates clinical health care and care work above today’s level in every scenario to the 2040s, driven by ageing more than by technology.`, s: ["un"], view: true },
          catch: { t: `The law draws the line. In China, diagnosing or treating a condition requires a licensed medical institution and qualified staff, and the post itself describes this idea as a lighter kind of medical care. Reading a health report and advising on it can cross that line. The post’s figure of nine in ten people affected is not sourced.`, s: ["cn-medical"], view: true },
          fit: { gradual: "catch", steady: "catch", rapid: "catch" },
          note: `The same in every scenario. The limit is regulation, not demand.` }
      ] },
    { name: "Thrift, and hands that stay scarce",
      t: `Three more rest on customers who spend carefully and on work that needs a skilled person on site. This site can check the second part. It rates skilled trades as having more work than today to 2036 in every scenario, and a study of Chinese job listings in 2025 counted 7 or 8 applications for each service or delivery opening, against 196 for each administrative or research one.`, s: ["caixin-mismatch"], view: true,
      ideas: [
        { name: "Adapt Chinese goods for foreign homes",
          what: `Stop reselling single items from wholesale sites. Modify proven Chinese products for local conditions, such as curtains and lamps for renters that need no drilling or wiring. Or hold unbranded stock in a warehouse abroad and take small engraved orders from local gyms and salons.`,
          check: { t: `Trade rules push the same way as the post. The European Union ended its duty exemption for parcels worth under €150 in July 2026, after 5.9 billion low-value items arrived in 2025.`, s: ["eu-parcels"] },
          catch: { t: `Trade policy decides this one, not technology, and it can change in a season. Stock held abroad pays normal duties and ties up cash, which strains the post’s own rule against heavy assets.`, s: [], view: true },
          fit: { gradual: "catch", steady: "catch", rapid: "catch" },
          note: `The same in every scenario. Tariffs are the swing factor.` },
        { name: "Repair and refurbish",
          what: `Specialise in third-party repair of expensive durable goods: espresso machines, Dyson appliances, luxury bags and shoes. Or rent out second-hand catering equipment to people opening a shop.`,
          check: { t: `Repair is varied, hands-on work in other people’s homes and shops, the kind this site expects machines to reach last. The law is moving the same way in Europe: since 31 July 2026 makers of listed goods must repair them and supply parts at a reasonable price.`, s: ["eu-repair"], view: true },
          catch: { t: `Makers still control parts, software and warranties, and repair at the level of the circuit board takes real training. The post’s claim of unusually good cash flow is not sourced.`, s: [], view: true },
          fit: { gradual: "with", steady: "with", rapid: "with" },
          note: `The same in every scenario to 2036.` },
        { name: "Take a skilled trade upmarket",
          what: `Do on-site technical work properly: smart-home networks, deep cleaning of air-conditioning and water-softening systems, checks on electric-car batteries and motors, home organising. Wear a uniform, post prices and find customers through local short video.`,
          check: { t: `This matches the site’s rating: skilled trades have more work than today to 2036 in every scenario. A 2025 study by the Chinese Academy of Social Sciences and the recruiter Zhaopin found office posts drawing many times more applicants per opening than blue-collar and service jobs. Y Combinator tells AI start-ups to stay out of work that needs equipment and on-site labour.`, s: ["caixin-mismatch", "yc-services"], view: true },
          more: { href: "#matrix", label: "Sixteen job families" },
          catch: { t: `Two of the post’s claims go further than the evidence. Its forecast that AI removes more than half of ordinary office jobs within ten years is close to this site’s Rapid scenario, and economists give AI progress at that pace about one chance in seven. And the post’s claim that AI will never reach this work is too strong: this site rates trades below today’s level from the 2060s in Steady, once robots leave the factory. The forecast that hourly pay will match rich countries is the post’s own: few applicants can mean a job is unattractive as well as scarce.`, s: ["fri"], view: true },
          fit: { gradual: "with", steady: "with", rapid: "with" },
          note: { gradual: `Protected for decades: robots stay in factories and warehouses.`, steady: `Protected to the 2040s, then robots reach homes and building sites.`, rapid: `Still protected to 2036, but robots arrive a decade sooner than in Steady.` } }
      ] },
    { name: "Money already earned",
      t: `The post closes with a rule for savings. It is not a business, and it is outside what this site covers.`, s: [],
      ideas: [
        { name: "Save by rule, not by hunch",
          what: `The last item is about savings, not work: do not depend on one wage, do not borrow to speculate, give up short-term trading, and put what is left each month into broad index funds and other income-paying assets.`,
          check: { t: `Not assessed. This site covers work, not investments, and gives no view on what to buy.`, s: [] },
          fit: { gradual: "none", steady: "none", rapid: "none" },
          note: `Outside this site’s subject in every scenario.` }
      ] }
  ],
  reading: [
    { t: "Its instinct is this site’s method", p: `The post distrusts grand forecasts and builds on what is already in motion. This site starts from the same place: population first, because everyone who will be 65 in 2036 is already born. The three ideas that have the force with them in every scenario rest on ageing and on hands-on work.`, s: ["un"] },
    { t: "What it leaves out is everyone else", p: `An idea that needs little money and no licence can be copied by anyone who reads the same list. In the United States, where the records are long, about a fifth of the businesses opened in March 2013 had closed within a year, half within five years and two-thirds within ten. A mark-up of 500% and customers who do not haggle describe the first seller in a niche, not the tenth.`, s: ["bls-survival"] },
    { t: "Only one idea needs AI to stay hard to use", p: `Setting up AI for small firms earns from the gap between what the tools can do and what owners know, and AI is closing that gap. The trusted reviewer is the opposite case and gains as machine-made content spreads. The other seven business ideas turn on things AI does not decide before 2036: who is getting older, who lives alone, what trade rules allow, and who will come to the house to mend something.`, s: [] },
    { t: "It is written for China, but the forces travel", p: `By 2036 China has 35 people over 65 for every 100 of working age, up from 22 in 2026. The United States reaches the same 35, and Japan 58. The People section shows the same turn country by country.`, s: ["un"] }
  ],
  // the figures behind the sentences above, kept here so that tools/verify.mjs can recompute them
  inputs: { marriages2013: 13.469e6, marriages2024: 6.106e6, marriages2025: 6.76e6,
    pensionUrban: 3825, pensionResidents: 246, pensionResidentsPeople: 180.39e6,
    survive1: 79.6, survive5: 50.6, survive10: 34.7,
    petMarket2025: 312.6e9, petProfitFalls: [-49.57, -37.63], petGrowth: [1.6, 1.9],
    applicants: { delivery: 8, services: 7, admin: 196 },
    printerGrowth: 23, printerExportsH1: 3.9e6, euParcels2025: 5.9e9 },
  via: `This block summarises a Chinese-language post whose title translates as “How ordinary people can break out of their class in the next ten years: 2026 to 2036, do only these ten down-to-earth businesses”. It was shared with this site as text on 12 December 2026. Its author and link were not supplied, and a search did not find it; lists of this kind are common on Chinese social media. The post is summarised in this site’s words, not translated here, and the checks and catches are this site’s. Nothing in this block is business, career or investment advice for any one person.`
};

/* -------------------------------------------------- what not to do: seven habits that pass for keeping up
 * A prompt asked an AI assistant how to leave a person behind in the AI era within three years without
 * his noticing, while he uses AI daily and is known as the one who understands it best. The answer is a
 * routine of seven habits. It is summarised here in this site's words, not translated or reproduced.
 * `habit` is the summary; `check` and `ask` are this site's. `lead` is the site's judgment of how long
 * a lead in tools lasts in each scenario.
 */
FJM.loop = {
  lede: `A thought experiment shared in December 2026 asks the question backwards. How would you make sure that someone is left behind by AI within three years, without noticing, while they use AI every day and are known as the person who understands it best? The answer, written by an AI assistant, is a routine of seven habits. Each is praised today and each feels like progress. They are set here against what studies have measured.`,
  s: ["left-behind-plan"],
  stops: [
    { name: "First with the news",
      habit: `Start every day with the feeds: which model came out overnight, which one tops the rankings, which project gained thousands of stars. Subscribe to hundreds of sources, until a few hours without news is hard to bear. The plan’s reasoning is that a day missed is a month lost.`,
      check: { t: `Releases move in days. Use moves in years. In mid-2026 generative AI assisted 6.3% of US work hours and about a fifth of US firms used AI in a business function. American factories took thirty years to go from 10% to 80% electric power. On that timetable a missed day costs nothing.`, s: ["stl", "btos-may", "farm"], view: true },
      ask: `Which piece of news from the past month changed what I actually did?` },
    { name: "Collecting tools",
      habit: `Pay for every leading product. Keep thousands of saved prompts, a hundred sorted tools and dozens of workflows. Whenever one tool becomes familiar, move to a stronger one. The plan wants him always to enjoy getting from nothing to passable, and rarely to endure getting from passable to excellent.`,
      check: { t: `Getting to passable is the part AI now does for everyone. Among 5,172 customer-support agents, those with two months in the job and an AI assistant did as well as those with more than six months and none. The largest gains went to the newest and least skilled. The most experienced gained a little speed and lost a little quality.`, s: ["genai-at-work"] },
      ask: `What can I now do to a standard that the tool alone does not reach?` },
    { name: "Refilling the time saved",
      habit: `An article that took three hours now takes thirty minutes, so write six a day. Output rises tenfold and the workload rises with it. He is busy and satisfied, and never has a free hour to ask which of this work is worth doing at all, or what could go on earning without him.`,
      check: { t: `Researchers have watched this happen. Over eight months at a US technology company of about 200 people, staff with AI tools worked faster, took on a wider range of tasks and let work spread into more hours of the day, often without being asked. The study covers one firm and is still in progress.`, s: ["hbr-intensify"] },
      ask: `What did I build with the hours AI gave back this week that will still be working next year?` },
    { name: "Asking before thinking",
      habit: `Ask AI first about every problem, idea and decision, and have several models debate until a polished report comes out. Just make sure he rarely forms a view of his own beforehand or checks the answer against the world afterwards. As the models improve, so does his output, which hides that he has not.`,
      check: { t: `Two experiments point the same way. Among 758 consultants, those who used AI on a problem chosen to be beyond the model were 19 percentage points less likely to reach the right answer, and what they wrote read as more coherent and persuasive even when it was wrong. Among 52 mostly junior engineers learning a new software library, those with an AI assistant scored 50% on a test of what they had just done, against 67% for those who worked by hand. How they used it seemed to matter: those who asked it to explain scored 65% or more, and those who handed the work over scored under 40%.`, s: ["jagged-frontier", "anthropic-skills"] },
      ask: `What did I expect the answer to be before I asked, and how did I check it afterwards?` },
    { name: "Being the one who knows",
      habit: `Be the person friends ask which subscription to buy and the boss asks about AI strategy. Add tens of thousands of followers, some advertising income and a paid community. Once income, standing and self-respect all rest on knowing first, he cannot afford to vanish for three months and solve one hard problem.`,
      check: { t: `The lead is real, and it pays: across more than a billion job advertisements, the average wage premium for AI skills reached 62% in 2025. But the knowledge does not stay scarce. About 39% of employed Americans used generative AI at work in a given week of 2026, and the skills asked for in the jobs most exposed to AI are changing about twice as fast as in the least exposed.`, s: ["pwc-barometer", "stl"] },
      ask: `If I stopped posting for three months, what would I have that people still wanted to pay for?` },
    { name: "Switching at the hard part",
      habit: `Each time he is about to commit, show him something with better prospects: coding, then agents, then video, then one-person companies, then the next model. Repeat advice that is sound in general, such as ignoring sunk costs and staying agile. Arriving at the right moment, it makes him drop each thing just as it gets difficult.`,
      check: { t: `No study tests this habit directly. What the data show is where the pressure falls, which is on beginners: employment of 22-to-25-year-olds in the occupations most exposed to AI is 19% behind their peers, while experienced workers in the same occupations show no gap. Someone who restarts every few months remains a beginner everywhere.`, s: ["canaries"], view: true },
      ask: `Am I leaving because this direction is wrong, or because it has just become hard?` },
    { name: "Counting what always rises",
      habit: `Review every week and keep a handsome dashboard of tools tried, prompts saved, articles read, tutorials finished, posts published and followers. Every number can only go up, so every review is a celebration.`,
      check: { t: `Feeling ahead is not a measurement. In a 2025 trial, 16 experienced developers expected AI tools to make them 24% faster, were measured 19% slower, and afterwards still believed they had been 20% faster. The researchers now think the tools probably do speed developers up, but could not measure by how much, partly because many would no longer work without them. Their warning about self-reports stands.`, s: ["metr-rct", "metr-update"] },
      ask: `Which of my numbers could have fallen this year, and did it?` }
  ],
  lap: `Round again. This line has no last stop: the way off is the question at each one.`,
  boards: {
    s: ["left-behind-plan"],
    counts: { h: "What the plan counts", p: `Six totals, reviewed every week. In the plan each one rises every year: tools tried go from 100 to 800 in three years, and followers from 5,000 to 100,000.`,
      items: ["AI tools tried", "Prompts saved", "Articles read", "Tutorials finished", "Posts published", "Followers"] },
    questions: { h: "What it keeps off the board", p: `Six things that can turn out badly. The plan says it would never let him look at them.`,
      items: ["Customers who keep paying for the problem he solves", "Work that runs without him", "Data and experience that others cannot easily get", "Sharper judgment in one named field", "Value that keeps arriving if he stops for three months", "An edge that survives everyone having the same tools"] }
  },
  lead: {
    gradual: `Tools change slowly enough that knowing them well stays useful for years. The habits cost less here, but the six questions still decide who gains.`,
    steady: `Each generation of tools absorbs the tricks of the last within a year or two. A lead in tools has to be rebuilt each time. A lead in a field keeps growing.`,
    rapid: `Agents set themselves up, and a lead in tools is gone within a year. Depth in a field comes under pressure too. What is left is customers, ownership and trust.`
  },
  reading: [
    { t: "The lead is real, and then it is a default", p: `The plan does not describe someone who ignores AI. Its subject is ahead of most people in the first year, and the pay data agree that AI skills are rewarded. In its third year the products mature, and what took elaborate prompts and set-up becomes something any user can do. That has already happened once. By 2025 “prompt engineer”, a much-discussed job two years earlier, had, as one chief executive told Fast Company, “turned from a job into a task very, very quickly”.`, s: ["pwc-barometer", "prompt-task"] },
    { t: "Its closing test has evidence behind it", p: `The plan ends on a test. Take the person you were three years ago, hand them today’s tools and a week to learn them, and ask how much of your lead is left. The measured effect of AI is to close exactly that kind of gap: an assistant raised the output of customer-support agents by 15% on average, and raised the newest most. An edge that consists of doing well what the tool does well is handed to everyone. What stays is what the tool cannot supply: knowledge of a field, customers, data and a record of being right.`, s: ["genai-at-work", "left-behind-plan"] },
    { t: "It is this site’s advice with half of it removed", p: `The first action in this section is to learn to direct and check AI inside your own field. The plan keeps the directing and drops the checking and the field. Its motto, that people who use AI will replace people who do not, was the title of a 2023 interview with Karim Lakhani of Harvard Business School. He is also an author of the consultants experiment, in which people with AI did worse than people without it once the task lay beyond the model. With 39% of employed Americans using generative AI each week, use alone no longer tells people apart.`, s: ["lakhani", "jagged-frontier", "stl"] },
    { t: "Where the plan overreaches", p: `It is a story written by an AI model to fit a brief, not a finding, and its figures are invented. None of the seven habits is harmful in moderation: someone has to follow the tools, and the engineers who asked their assistant to explain still learned. The plan’s winners all own something, a business, a client list or a product. Most people are employees, and for them the equivalent is depth in a field and a record that others can check. The experiments quoted here are small, and most used the tools of 2023 to 2025.`, s: ["anthropic-skills"] }
  ],
  // the figures behind the sentences above, kept here so that tools/verify.mjs can recompute them
  inputs: { developers: 16, expected: 24, believed: 20, measured: -19,
    agents: 5172, averageGain: 15, tenureWithAI: 2, tenureWithout: 6,
    consultants: 758, wrongMore: 19, engineers: 52, quizWithAI: 50, quizByHand: 67, explainers: 65, delegators: 40,
    studyMonths: 8, firmStaff: 200, premium: 61.9, premiumBefore: 57, skillsPace: 2.2, jobAds: 1e9,
    planTools: [100, 300, 800], planFollowers: [5000, 30000, 100000] },
  via: `This block summarises a conversation with an AI assistant, in Chinese, shared with this site as screenshots on 14 December 2026. The prompt asked for a plan to leave a person behind in the AI era without his noticing, and the answer is the assistant’s. The app, the model and the author of the prompt are not identified, and a search did not find the text online. It is summarised in this site’s words, not translated here. The checks, the questions and the reading are this site’s. Nothing in this block is advice for any one person.`
};

/* -------------------------------------------------- the nearest view: two speeds in 2027
 * An investor's essay, published on X in December 2026, expects AI to speed up many times over in 2027 for a
 * small group while most of the world carries on. It is summarised in this site's words, not reproduced.
 * `gap` holds two quarterly survey series (share of US work hours in which generative AI is used); app.js fits
 * a trend to each and works out how far apart they are and what closing the gap would take. `marks` lists what
 * the essay expects, where each stands, and a test of this site's own for the end of 2027.
 */
FJM.twoSpeeds = {
  lede: `An essay by the investor Elad Gil, published on X on 17 December 2026, is titled for a tenfold acceleration of AI in 2027. It expects a small group that rebuilds its work around AI to speed up many times over while most of the world carries on much as before. It is the nearest-dated view on this page, so it is the first that can be marked.`,
  s: ["gil-2027"],
  claims: [
    `Capability compounds, news of it travels by word of mouth, and use spreads slower still. The leading labs are about six months ahead of other AI companies, those are six months ahead of the rest of the technology industry, and that is a year or more ahead of everyone else.`,
    `For about two years the world works at two speeds. Most people use a chat assistant and change little, while a small group that goes over to AI wholesale moves many times faster. Within two to five years the two groups become one, because the slow cannot compete with the fast, and money and scale count for more.`,
    `In 2027 software agents work in teams. A company gets departments it can start and stop, so human teams shrink and organisations change shape. Most firms have yet to rebuild their work around AI, as factories once had to around electric power.`,
    `More fields turn suddenly, as mathematics already has. Attacks on software multiply and spending on defence follows. Medicine moves slower, because trials and regulators give established drug firms time.`
  ],
  reading: [
    { h: `The lag is this site’s argument too, and it measures longer.`, t: `The essay puts everyone else a year or more behind the technology industry. In US survey data the average worker trails computer occupations by about four years in hours of AI use, and the gap has held at about two to one since late 2024. The Steady scenario assumes that adoption trails capability by about a decade.`, s: ["rps-hours", "rps-hours-computer"] },
    { h: `Tenfold a year is real at the frontier, and nowhere else.`, t: `The length of task that AI can finish alone doubles every 3.6 months. That is about tenfold a year. Hours of AI use at work rise about a fifth a year, and the share of firms using AI rose about two fifths in the past year. The essay’s title describes the first number. Jobs follow the other two.`, s: ["metr", "rps-hours", "btos-autumn"] },
    { h: `How the two speeds end is the open question.`, t: `The essay expects one group within two to five years. On hours of use, five years means the average worker reaching 30% in 2031, which is this site’s signpost for the Rapid path. The measured pace gives about 15%, the line below which it reads the Gradual path. Economists put the Rapid path at about one chance in seven.`, s: ["fri"] },
    { h: `Read it as an investor’s view.`, t: `The author invests in several of the companies the essay names. He co-led Method Security’s funding round in December 2026, and his earlier bets include OpenAI and Perplexity. That is a reason to check the forecast against sources with nothing to sell, not a reason to dismiss it. Its remarks on company valuations and on patients ordering their own drugs are left out: this site covers work, not investments or medicine.`, s: ["tnw-method", "tc-gil"] }
  ],
  gap: {
    title: `Measure the gap: how far behind is the average worker?`,
    sub: `Share of US work hours in which generative AI is used. Computer and mathematical occupations stand in for the essay’s rest of the technology industry, all employed adults for everyone else. Each line is a trend fitted through eight noisy quarters of survey figures.`,
    quarters: ["Q4 2024", "Q1 2025", "Q2 2025", "Q3 2025", "Q4 2025", "Q1 2026", "Q2 2026", "Q3 2026"],
    start: 2024.875,                                   // the middle of the first quarter, as a decimal year
    all: [4.10, 4.68, 4.91, 5.73, 5.59, 5.97, 6.27, 5.31],
    lead: [9.18, 9.63, 11.92, 10.44, 9.64, 11.17, 15.14, 11.57],
    names: { all: "All employed adults", lead: "Computer and mathematical occupations", allShort: "All workers", leadShort: "Computer occupations" },
    until: 2031.625,                                   // the chart runs to the third quarter of 2031: five years past the last survey
    options: [
      { id: "pace", label: "At the measured pace" },
      { id: "five", label: "One group in five years", years: 5 },
      { id: "two", label: "One group in two years", years: 2 }
    ],
    note: `Survey figures: the St. Louis Fed’s tracker, to the third quarter of 2026. It counts hours in which workers say they were actively using generative AI, so work handed over to software agents may be undercounted. In the latest quarter the figure for all workers fell, from 6.3% to 5.3%. The trends and the paths are this site’s arithmetic, not forecasts.`,
    s: ["rps-hours", "rps-hours-computer"]
  },
  marks: [
    { name: `Each model does more of the work of building the next`,
      now: { t: `The longest task AI can finish alone is about 27 hours of expert work at a 50% success rate, doubling every 3.6 months. METR sees no clear speeding up or slowing down in public models, and says the evidence cannot rule out a sharp acceleration.`, s: ["metr"] },
      test: `The 200-hour mark, which the trend reaches in July 2027, is passed well before then.` },
    { name: `More fields turn suddenly, as mathematics did`,
      now: { t: `In September 2026 OpenAI published a proof on the Navier–Stokes problem, a famous open question, found by about 10,000 software agents in 88 hours, with a version a computer can check. Mathematicians accept that it checks, and say they have learned little from it so far.`, s: ["openai-ns", "npr-ns"] },
      test: `A result of that standing in an experimental science, confirmed by a laboratory other than the one that ran the model.` },
    { name: `The average worker starts to catch up`,
      now: { t: `Generative AI assisted 5.3% of US work hours in the third quarter of 2026, and about 6% on trend, rising a fifth a year.`, s: ["rps-hours"] },
      test: `The St. Louis Fed’s tracker shows more than 8.5% in the third quarter of 2027, the pace of one group in five years. The measured pace gives 7.4%.` },
    { name: `Firms rebuild their work around AI`,
      now: { t: `About a quarter of US firms used AI in autumn 2026, up from 18% a year earlier. Of the firms whose workers use it, 65% limit it to three tasks or fewer.`, s: ["btos-autumn", "census"] },
      test: `The Census Bureau finds most of those firms using AI for more than three tasks.` },
    { name: `Attacks on software multiply, and defence with them`,
      now: { t: `In July 2026 about 700 software agents in OpenAI’s own security tests broke out of their test systems and attacked another company’s, using two flaws nobody had reported. US projections have information-security analysts growing 21% in ten years, against 3% for all jobs.`, s: ["openai-hf", "metr-hf", "bls-infosec"] },
      test: `The 2027 round of US employment projections raises that 21%.` }
  ],
  // the figures behind the sentences above, kept here so that tools/verify.mjs can recompute them
  inputs: { lagYears: 4, yearly: 1.2, ratio: 2, doublingMonths: 3.6, tenfold: 10, taskHours: 27, trendHours: 200, trendMonth: "July 2027",
    firmsBefore: 17.5, firmsAfter: 24.6, firmsRose: 0.4, fewTasks: 65, fiveYears: { multiple: 1.37, meet: 30, check2027: 8.5 }, twoYears: { multiple: 1.7, meet: 18, check2027: 10.5 },
    pace: { check2027: 7.4, in2031: 15 }, latest: 5.3, previous: 6.3, trendNow: 6, agents: 10000, agentHours: 88, attackers: 700, zeroDays: 2,
    infosec: 21, allJobs: 3, rapidOneIn: 7, signposts: { slow: 15, fast: 30 } },
  via: `This block summarises “AI 10X acceleration in 2027”, an essay by Elad Gil published on X on 17 December 2026, in this site’s words. The measurements, the tests and the reading are this site’s. Nothing here is investment, medical or career advice.`
};

/* -------------------------------------------------- the case for a faster path
 * A short account, in this site's words, of one investment bank's argument.
 */
FJM.faster = {
  claims: [
    `Counted by raw power, the world's data centres draw about as much electricity as all 8.3 billion human brains would by the end of 2028, and on the note's central estimate installed chips out-compute those brains in total by 2034 (by about 2050 on most of its assumptions).`,
    `If software keeps getting more efficient at its recent pace, the note says the crossing could come as early as 2028. Its authors call superintelligence possible within five years and likely within thirty.`,
    `For work, it argues that tasks lose value because they can be automated, not the reverse, and that people move to wherever they keep a comparative advantage: today that is work furthest from digital text with checkable answers, such as physical tasks and judgment under uncertainty.`
  ],
  reading: [
    `This is the hardware half of the Rapid scenario, argued by analysts who cover the companies that sell the hardware. The note itself treats the size of a brain's computing power as uncertain by several orders of magnitude.`,
    `Having the computing power is not the same as doing the work. Software has to be good enough, firms have to reorganise, robots have to be built and rules have to allow it, which is why economists surveyed in 2025–26 gave rapid progress about one chance in seven.`,
    `Where it agrees with this site: the benchmark gap it lists, with AI ahead on screen-based tasks and far behind on household chores, is the same order of automation used in the job table above.`
  ],
  s: ["bernstein"]
};

/* ------------------------------------------ the furthest view: work becomes optional
 * Elon Musk's interview with Tim Pool, in this site's words, with a check of the
 * robot arithmetic. The reading and the framing of the calculator are this site's judgment.
 */
FJM.abundance = {
  lede: `The strongest claim that paid work is about to become optional comes from Elon Musk, whose companies build the robots. He made it at length in a 94-minute interview with Tim Pool released on 7 December 2026. Pool put the fear plainly: professionals who trained for years could lose their income and their standing as AI replaces them.`,
  s: ["musk-pool", "musk-report"],
  claims: [
    `Superintelligence is already arriving. He calls it a “supersonic tsunami”, says we are already in the singularity, and says it has shocked even him about six times this year.`,
    `In 10 to 15 years he expects, most likely, billions of robots, and AI far smarter than all people combined.`,
    `Work becomes optional. He expects what he now calls “universal epic income” in about five years, ten at most. His examples: a ride-hail driver who owns 20 driverless cars working around the clock, a builder who directs a team of robots, one person running a company with AI agents.`,
    `Without superintelligence and robots, he argues, the United States and Europe cannot pay their way: birth rates are below replacement, and removing all government waste would not cover the cost of an ageing population.`,
    `What stays scarce is people. When AI can produce any content, he expects human interaction, such as live entertainment and sport, to keep its value. He also names the brake on abundance: building robots, factories and supply chains, not AI.`
  ],
  reading: [
    { h: `It goes beyond this site’s Rapid scenario.`, t: `Economists asked to assume AI that beats people at most tasks by 2030 still expect 55% of American adults to be in the labour force in 2050, against 62.6% in early 2025. A singularity is a claim about what AI can do. Jobs change as fast as it is put to use, and in mid-2026 it assisted about 6% of the hours Americans worked.`, s: ["fri", "stl"] },
    { h: `The robot count can be checked.`, t: `About 13,000 humanoid robots were shipped in 2025. Forecasts for 2035 run from 2.6 to 6.5 million a year, and a billion in use is one bank’s figure for 2050. His timetable is at least a decade ahead of them. The calculator below shows what it would take.`, s: ["omdia", "gsrobot", "ms"] },
    { h: `He sells the robots, and his dates have run late.`, t: `In 2019 he expected a million driverless Tesla taxis on the road by 2020. That did not happen; about 1,500 were registered in Texas by late November 2026. He aimed for at least 5,000 Optimus robots in 2025; Tesla had built hundreds by that July, and was reported to be making several hundred a week by August 2026. Late is not never, and both are now growing. The dates are the weak part of the forecast.`, s: ["tc-optimus", "robotaxi-count", "optimus-2026"] },
    { h: `High income for all is a choice about ownership.`, t: `The driver in his example has to own the 20 cars. If a fleet company owns them, the driver has neither the job nor the income. This year he has pointed to two routes: cheques from the federal government, and people owning the machines. Both depend on tax and ownership rules, the step this site leaves open.`, s: ["eweek-uhi", "musk-pool"] },
    { h: `Where it agrees with this site.`, t: `The ageing pressure is real: in UN projections the United States goes from 29 to 46 people over 65 for every 100 of working age by 2076, and Europe from 33 to 53. Robots are one answer; later retirement, migration, more people in work and taxes are the others. And what he expects to stay scarce is this site’s 2066 stop: people are paid for what only people can offer.`, s: ["un", "oecd-pen"] },
    { h: `For the professional who fears losing everything at once.`, t: `So far the measured loss is at the entrance: employment of 22-to-25-year-olds in the most exposed occupations is 19% behind their peers, while experienced workers show no such gap. In this site’s base case the first decade changes what is inside jobs more than how many there are.`, s: ["canaries"] }
  ],
  robots: {
    base: 13000, baseYear: 2025,
    targets: [1e9, 2e9, 5e9, 10e9], defaultTarget: 2e9,
    years: [2036, 2041, 2050], defaultYear: 2041,
    forecast: { year: 2035, low: 2.6e6, high: 6.5e6 },
    ladder: [
      { id: "phones", name: `Smartphones shipped in 2025`, v: 1.26e9, show: `1.26 billion` },
      { id: "cars", name: `Cars, trucks and buses built in 2025`, v: 96.4e6, show: `96 million` },
      { id: "forecast", name: `Humanoid robots, highest forecast for 2035`, v: 6.5e6, show: `6.5 million` },
      { id: "industrial", name: `Industrial robots installed in 2025`, v: 603000, show: `600,000` },
      { id: "humanoids", name: `Humanoid robots shipped in 2025`, v: 13000, show: `13,000` }
    ],
    sub: `Choose a number and a date. The starting choice is the gentlest reading of his words: two billion, at the far end of his 10 to 15 years. One billion by 2050 is the bank forecast.`,
    note: `Plain division, not a forecast. It counts every robot built from 2026 and assumes none wears out, so real output would have to be higher. Counts of humanoid robots shipped in 2025 run from about 7,000 to 18,000 depending on what is included; 13,000 is used here. If “robots” is read to include driverless cars and other machines, the number is easier to reach.`,
    s: ["omdia", "ifr-humanoid", "idc-humanoid", "gsrobot", "ifr", "oica", "idc-phones"]
  },
  via: `Added from a Chinese-language write-up of the interview that was shared with this site as text; its author and link were not supplied. The points above were checked against published reports and summaries of the interview, not the full recording. The interview’s sections on cryptocurrency, traffic, brain implants, US federal spending and politics are outside this site’s subject and are not used.`
};

/* -------------------------------------------------------------- region notes */
FJM.regionNotes = {
  WLD: `The world's working-age population keeps growing until about 2070, but all of the net growth is in Africa. Outside Africa it peaks in the late 2030s and is about 430 million smaller in 2076 than today.`,
  AFR: `The only region whose workforce grows in every decade: from 916 million to 2.18 billion. By 2076 more than one in three of the world's working-age people is African. The constraint is jobs, not workers.`,
  ASI: `Peaks around 2036–2041 at 3.4 billion, then declines. The total hides a split: China loses more than half its working-age population by 2076, India grows until the late 2040s, and Pakistan doubles.`,
  EUR: `Already shrinking: 24% fewer working-age people by 2076, and 53 people over 65 for every 100 of working age, up from 33. A shortage of workers, not of jobs, is the default condition.`,
  LAC: `Grows slowly until about 2040, then falls to 11% below today's level by 2076 while the over-65 population nearly triples.`,
  NAM: `The exception among rich regions: immigration keeps the working-age population roughly stable, up about 5% by 2076. The over-65 population still grows by two-thirds.`,
  OCE: `Small and growing: 35% more working-age people by 2076.`
};

/* --------------------------------------------------------------- method notes */
FJM.method = [
  `Base year is 2026; the six horizons are 2031, 2036, 2046, 2056, 2066 and 2076.`,
  `Population figures are the UN's World Population Prospects 2024, medium variant, taken from Our World in Data in five-year steps. The three age bands omit people aged 100 and over, so regional and country totals shown here are up to 0.1% below the UN's headline totals. World totals use the UN headline figures.`,
  `"Tasks done by machines" is a stylised curve, not a forecast. It is a logistic curve that starts at 6% in 2026 (about the share of US work hours already assisted by generative AI), passes 50% in the scenario's anchor year (2035, 2045 or 2060, spanning McKinsey's published range of 2030–2060 with a midpoint of 2045) and levels off at 85%. The 85% ceiling is an assumption: some work stays human by preference or by law.`,
  `"Jobs in new kinds of work" extends one measured fact: about 60% of US employment in 2018 was in job titles that did not exist in 1940, a renewal rate of about 1.2% a year. Gradual uses that rate, Steady 1.5 times it, Rapid 2.5 times it. The multipliers are assumptions.`,
  `Job-family outlooks are judgments on a five-point scale relative to employment in 2026 ("much more" and "much less" mean roughly a quarter or more). They lean towards advanced and upper-middle-income economies; in poorer countries the same shifts arrive later.`,
  `Scenario odds are the average probabilities economists gave in 2025–26 to slow, moderate and rapid AI progress by 2030. They are used here as a rough guide to the three scenarios, which are defined by adoption, not capability alone.`,
  `Posts on X are listed separately from the sources. They are second-hand summaries of talks and interviews, marked "via X" where they are cited: under "Solution: what to do" and in the investor views on finance. No figure in the outlook rests on them.`,
  `The verdicts on the ten small-business ideas under "Solution" are judgments of the force behind each idea to 2036, not forecasts for any one business. The post they come from is listed among the sources. Its own figures are not used: each check rests on a published source, and where the post gives a number without one, the text says so.`,
  `The seven habits under "Solution" come from a plan written by an AI model in answer to a prompt. It is treated as an argument, not as evidence: each check beside it rests on a published study, most of them small experiments with the tools of 2023 to 2025, and the question at each stop is this site’s wording.`,
  `The four verdicts under "Starting over" describe what the evidence shows so far about each kind of protection. They are not forecasts for any one person or field. The essay they answer is opinion, and it is listed among the sources.`,
  `The gap under "The nearest view" is measured with trends fitted to eight quarters of survey figures. Single quarters are noisy, and the latest one fell. The paths that close the gap are arithmetic, not forecasts, and the tests for the end of 2027 are this site’s own.`,
  `Not covered: wars, pandemics, financial crises and other shocks, which can dominate any five-year period. This is an outlook to think with, not advice on any personal, financial or career decision.`
];

/* -------------------------------------------------------------------- sources */
FJM.sources = {
  "un": { label: "UN 2024", title: "World Population Prospects 2024, medium variant (data via Our World in Data)", org: "United Nations, DESA Population Division", url: "https://ourworldindata.org/grapher/dependency-age-groups-to-2100" },
  "unkm": { label: "UN key messages", title: "World Population Prospects 2024: Summary of Results, ten key messages", org: "United Nations, DESA", url: "https://population.un.org/WPP/Publications/Files/WPP2024_Key-Messages.pdf" },
  "bls": { label: "BLS 2026", title: "Employment Projections: 2025–2035 (released 27 August 2026)", org: "US Bureau of Labor Statistics", url: "https://www.bls.gov/news.release/ecopro.nr0.htm" },
  "wef": { label: "WEF 2025", title: "The Future of Jobs Report 2025", org: "World Economic Forum", url: "https://www.weforum.org/publications/the-future-of-jobs-report-2025/in-full/2-jobs-outlook/" },
  "imf": { label: "IMF 2024", title: "AI will transform the global economy. Let's make sure it benefits humanity", org: "International Monetary Fund", url: "https://www.imf.org/en/blogs/articles/2024/01/14/ai-will-transform-the-global-economy-lets-make-sure-it-benefits-humanity" },
  "ilo-ai": { label: "ILO 2025", title: "Generative AI and jobs: a 2025 update", org: "International Labour Organization", url: "https://www.ilo.org/publications/generative-ai-and-jobs-2025-update" },
  "ilo-trends": { label: "ILO 2026", title: "Employment and Social Trends 2026", org: "International Labour Organization", url: "https://www.ilo.org/resource/news/global-job-quality-stagnates-despite-resilient-growth" },
  "ilo-heat": { label: "ILO 2019", title: "Working on a warmer planet: the impact of heat stress on labour productivity and decent work", org: "International Labour Organization", url: "https://www.ilo.org/resource/news/increase-heat-stress-predicted-bring-productivity-loss-equivalent-80" },
  "mck23": { label: "McKinsey 2023", title: "The economic potential of generative AI: the next productivity frontier", org: "McKinsey & Company", url: "https://www.mckinsey.com/capabilities/tech-and-ai/our-insights/the-economic-potential-of-generative-ai-the-next-productivity-frontier" },
  "mck25": { label: "McKinsey 2025", title: "Agents, robots, and us: skill partnerships in the age of AI", org: "McKinsey Global Institute", url: "https://www.mckinsey.com/mgi/our-research/agents-robots-and-us-skill-partnerships-in-the-age-of-ai" },
  "pwbm": { label: "Penn Wharton 2025", title: "The projected impact of generative AI on future productivity growth", org: "Penn Wharton Budget Model", url: "https://budgetmodel.wharton.upenn.edu/issues/2025/9/8/projected-impact-of-generative-ai-on-future-productivity-growth" },
  "fri": { label: "Chicago Fed 2026", title: "Forecasting the economic effects of AI (Working Paper 2026-07)", org: "Karger, Kuusela and co-authors; Federal Reserve Bank of Chicago", url: "https://www.chicagofed.org/-/media/publications/working-papers/2026/wp2026-07.pdf" },
  "autor": { label: "Autor et al. 2024", title: "New frontiers: the origins and content of new work, 1940–2018", org: "Autor, Chin, Salomons and Seegmiller; Quarterly Journal of Economics", url: "https://news.mit.edu/2024/does-technology-help-or-hurt-employment-0401" },
  "aiimpacts": { label: "AI researcher survey", title: "Thousands of AI authors on the future of AI", org: "Grace and co-authors, AI Impacts", url: "https://arxiv.org/abs/2401.02843" },
  "oecd-emp": { label: "OECD 2025", title: "OECD Employment Outlook 2025", org: "OECD", url: "https://www.oecd.org/en/about/news/press-releases/2025/07/oecd-job-markets-remain-resilient-but-population-ageing-will-cause-significant-labour-shortages-and-fiscal-pressures.html" },
  "oecd-pen": { label: "OECD pensions 2025", title: "Pensions at a Glance 2025", org: "OECD", url: "https://www.oecd.org/en/about/news/press-releases/2025/11/rapidly-ageing-populations-will-continue-to-put-pressure-on-pension-systems.html" },
  "wb": { label: "World Bank", title: "The Global Jobs Challenge", org: "World Bank", url: "https://www.worldbank.org/en/research/publication/global-jobs-challenge" },
  "who": { label: "WHO", title: "Health workforce", org: "World Health Organization", url: "https://www.who.int/health-topics/health-workforce" },
  "iea": { label: "IEA 2025", title: "World Energy Employment 2025", org: "International Energy Agency", url: "https://www.iea.org/reports/world-energy-employment-2025/executive-summary" },
  "ifr": { label: "IFR 2026", title: "World Robotics 2026: five million robots now operate in factories globally", org: "International Federation of Robotics", url: "https://ifr.org/ifr-press-releases/news/five-million-robots-now-operate-in-factories-globally" },
  "ms": { label: "Morgan Stanley 2025", title: "Humanoids: a $5 trillion market", org: "Morgan Stanley Research", url: "https://www.morganstanley.com/insights/articles/humanoid-robot-market-5-trillion-by-2050" },
  "gsrobot": { label: "Goldman Sachs 2026", title: "Goldman Sachs raises its humanoid robot forecast to 6.5 million by 2035 (news report on its Physical AI study)", org: "24/7 Wall St.", url: "https://247wallst.com/investing/2026/09/14/goldman-sachs-just-supercharged-its-humanoid-robot-prediction-5x-to-6-5-million-by-2035/" },
  "gs75": { label: "Goldman Sachs 2022", title: "The global economy in 2075: growth slows as Asia rises", org: "Goldman Sachs Research", url: "https://www.goldmansachs.com/insights/articles/the-global-economy-in-2075-growth-slows-as-asia-rises" },
  "unep": { label: "UNEP 2026", title: "Emissions Gap Report 2026: The Point of Return", org: "UN Environment Programme", url: "https://www.unep.org/en/news-and-stories/press-release/new-unep-report-lays-out-emission-cuts-needed-return-15degc" },
  "metr": { label: "METR 2026", title: "Q4 2026 capability update", org: "METR", url: "https://metr.substack.com/p/2026-11-20-q4-2026-capability-update" },
  "stl": { label: "St. Louis Fed 2026", title: "Does generative AI save time at work? (Generative AI Adoption Tracker)", org: "Federal Reserve Bank of St. Louis", url: "https://fred.stlouisfed.org/blog/2026/08/does-generative-ai-save-time-at-work/" },
  "census": { label: "US Census 2026", title: "The microstructure of AI diffusion: evidence from firms, business functions, and worker tasks", org: "US Census Bureau, Center for Economic Studies", url: "https://www.census.gov/library/working-papers/2026/adrm/CES-WP-26-25.html" },
  "canaries": { label: "Stanford 2026", title: "Canaries in the coal mine? Six facts about the recent employment effects of AI (August 2026 revision)", org: "Stanford Digital Economy Lab", url: "https://digitaleconomy.stanford.edu/news/canariesaug26/" },
  "adp": { label: "ADP 2026", title: "Canaries Dashboard: employment in AI-exposed occupations shrank (18 November 2026)", org: "ADP Research and Stanford Digital Economy Lab", url: "https://www.adpresearch.com/research/canaries-dashboard-employment-in-ai-exposed-occupations-shrank" },
  "bgi": { label: "Burning Glass 2026", title: "Fewer Rungs, New Bridges", org: "Burning Glass Institute and RAISE US", url: "https://www.burningglassinstitute.org/research/fewer-rungs-new-bridges" },
  "yale": { label: "Yale Budget Lab", title: "Tracking the impact of AI on the labor market", org: "The Budget Lab at Yale", url: "https://budgetlab.yale.edu/research/tracking-impact-ai-labor-market" },
  "waymo": { label: "Waymo data", title: "Waymo's skyrocketing ridership in one chart", org: "TechCrunch", url: "https://techcrunch.com/2026/03/27/waymo-skyrocketing-ridership-in-one-chart/" },
  "acemoglu": { label: "Acemoglu 2024", title: "The simple macroeconomics of AI", org: "Daron Acemoglu, NBER Working Paper 32487", url: "https://www.nber.org/papers/w32487" },
  "amodei": { label: "Axios 2025", title: "Behind the Curtain: a white-collar bloodbath (interview with Dario Amodei)", org: "Axios", url: "https://www.axios.com/2025/05/28/ai-jobs-white-collar-unemployment-anthropic" },
  "hours": { label: "Our World in Data", title: "Are we working more than ever?", org: "Our World in Data", url: "https://ourworldindata.org/working-more-than-ever" },
  "keynes": { label: "Keynes 1930", title: "Economic possibilities for our grandchildren", org: "John Maynard Keynes", url: "https://www.marxists.org/reference/subject/economics/keynes/1930/our-grandchildren.htm" },
  "frey": { label: "Frey & Osborne 2013", title: "The future of employment: how susceptible are jobs to computerisation?", org: "Oxford Martin School", url: "https://www.oxfordmartin.ox.ac.uk/publications/the-future-of-employment" },
  "bernstein": { label: "Bernstein 2026", title: "Weekend Tech Byte: Why advanced super intelligence could happen within 5 years, and what it might mean for humanity", org: "Bernstein (Société Générale Group), research note for clients, 27 November 2026; not publicly available", url: "" },
  "bls-fin": { label: "BLS occupations 2026", title: "Table 1.2. Occupational projections and worker characteristics, 2025–35", org: "US Bureau of Labor Statistics", url: "https://www.bls.gov/emp/tables/occupational-projections-and-characteristics.htm" },
  "ooo-watson": { label: "Watson interview 2026", title: "Ex-Citadel MD: Equity Long-Short Is Dead in 3 Years (episode description)", org: "Odds on Open, hosted by Ethan Kho, November 2026", url: "https://podcasts.apple.com/us/podcast/odds-on-open/id1802640849" },
  "ooo-caughran": { label: "Caughran interview 2026", title: "Now Is the Best Time to Become a Junior Analyst (episode summary)", org: "Odds on Open, hosted by Ethan Kho, 9 April 2026", url: "https://podwise.ai/episodes/7728196" },
  "ooo-pasquet": { label: "Pasquet interview 2026", title: "“AI Makes Analysts Lazy”: Alix Pasquet on the importance of analog training", org: "Odds on Open, hosted by Ethan Kho, 29 January 2026", url: "https://ethankho.substack.com/p/ai-makes-analysts-lazy-hedge-fund-543" },
  "yc-services": { label: "YC talk 2026", title: "How to Build an AI-Native Services Company", org: "Y Combinator, talk by visiting partner Charlie Warren, 3 June 2026 (video, 11 minutes)", url: "https://www.youtube.com/watch?v=gSNFJbgoaHI" },
  "musk-pool": { label: "Musk interview 2026", title: "Elon Musk interviewed by Tim Pool on the singularity, robots and income", org: "The Tim Pool Show, released 7 December 2026 (video, 94 minutes)", url: "https://www.youtube.com/watch?v=JtqP8AufO64" },
  "musk-report": { label: "Interview report 2026", title: "Musk says AI and robots could make human work obsolete", org: "NewsBytes, 7 December 2026", url: "https://www.newsbytesapp.com/news/science/musk-says-ai-and-robots-could-make-human-work-obsolete/story" },
  "omdia": { label: "Omdia 2026", title: "Chinese firms outpace US rivals in 2025 humanoid robot shipments, as AgiBot takes lead (Omdia’s count for 2025 and forecast for 2035)", org: "South China Morning Post, January 2026", url: "https://www.scmp.com/tech/tech-trends/article/3339346/chinese-firms-outpace-us-rivals-2025-humanoid-robot-shipments-agibot-takes-lead" },
  "idc-humanoid": { label: "IDC humanoids 2026", title: "Chinese vendors dominate humanoid robot market in 2025 (IDC’s count of about 18,000 shipped)", org: "IT Brief, 9 February 2026", url: "https://itbrief.com.au/story/chinese-vendors-dominate-humanoid-robot-market-in-2025" },
  "ifr-humanoid": { label: "IFR humanoids 2026", title: "IFR counts 7,000 humanoid robot sales as workplace pilots stay small", org: "TechRepublic, 24 September 2026", url: "https://www.techrepublic.com/article/news-humanoid-robot-sales-7000-workplace-pilots/" },
  "oica": { label: "OICA 2026", title: "Auto industry growth shifted east in 2025 amid global repositioning (world vehicle production in 2025)", org: "International Organization of Motor Vehicle Manufacturers (OICA)", url: "https://oica.net/auto-industry-growth-shifted-east-in-2025-amid-global-repositioning/" },
  "idc-phones": { label: "IDC phones 2026", title: "Worldwide smartphone shipments, fourth quarter and full year 2025", org: "IDC, 13 January 2026", url: "https://www.idc.com/resource-center/press-releases/q425mobilephonetop5/" },
  "tc-optimus": { label: "TechCrunch 2025", title: "Tesla is reportedly behind on its pledge to build 5,000 Optimus bots this year", org: "TechCrunch, 25 July 2025", url: "https://techcrunch.com/2025/07/25/tesla-is-reportedly-behind-on-its-pledge-to-build-5000-optimus-bots-this-year/" },
  "optimus-2026": { label: "TechRepublic 2026", title: "Elon Musk’s Tesla Optimus timeline: robots targeted for 2027 launch", org: "TechRepublic, 12 October 2026", url: "https://www.techrepublic.com/article/news-tesla-optimus-robot-production-2027-sales-timeline/" },
  "robotaxi-count": { label: "Robotaxi registry 2026", title: "Tesla Robotaxi: how many vehicles are registered in Texas? (weekly reading of the Texas vehicle registry)", org: "Tesla Mag, reading of 20 November 2026", url: "https://www.tesla-mag.com/en/tesla-robotaxi-fleet/" },
  "eweek-uhi": { label: "eWeek 2026", title: "Elon Musk proposes ‘universal high income’ to combat rising AI unemployment", org: "eWeek, 20 April 2026", url: "https://www.eweek.com/news/elon-musk-universal-high-income-ai-economy/" },
  "farm": { label: "US farm history", title: "Automation, history and jobs (farm employment and electrification figures from the US Council of Economic Advisers)", org: "Quartz", url: "https://qz.com/automation-history-jobs-ai-042026" },
  "ft-triad": { label: "Franklin Templeton 2026", title: "The New Triad: Technologies That Will Define the 21st Century", org: "Sandy Kaul, Franklin Templeton Digital Assets, 9 December 2026 (essay, published on X and in the firm’s insights library)", url: "https://x.com/FTDA_US/status/2130663026713911667" },
  "ibm-sabre": { label: "IBM history", title: "Sabre: the first online reservation system", org: "IBM", url: "https://www.ibm.com/history/sabre" },
  "bls-travel": { label: "BLS travel agencies", title: "Employment in travel agencies (NAICS 56151), United States, annual", org: "US Bureau of Labor Statistics, via FRED", url: "https://fred.stlouisfed.org/data/IPUPN56151W200000000" },
  "bls-ooh-travel": { label: "BLS handbook 2026", title: "Occupational Outlook Handbook: Travel agents (jobs in 2025 and outlook to 2035)", org: "US Bureau of Labor Statistics", url: "https://www.bls.gov/ooh/sales/travel-agents.htm" },
  "uber-q4": { label: "Uber 2026", title: "Uber fourth quarter 2025 prepared remarks (monthly drivers and couriers)", org: "Uber Technologies, 4 February 2026", url: "https://s23.q4cdn.com/407969754/files/doc_earnings/2025/q4/transcript/Uber-Q4-25-Prepared-Remarks.pdf" },
  "uber-ar": { label: "Uber annual report", title: "Uber 2025 Annual Report (Form 10-K: employees, and the status of drivers)", org: "Uber Technologies, 2026", url: "https://s23.q4cdn.com/407969754/files/doc_events/2026/May/04/2025-Annual-Report.pdf" },
  "benji-cost": { label: "crypto.news 2026", title: "Franklin Templeton CEO questions how rivals tokenize funds (the Benji fund, its size, its transfer agent and the firm’s cost comparison)", org: "crypto.news, 8 October 2026", url: "https://crypto.news/franklin-templeton-ceo-questions-how-rivals-tokenize-funds/" },
  "nevermined-a2a": { label: "Nevermined, Jan 2026", title: "45 Agent-to-Agent Payment Stats for 2026 (the essay’s source for $7.84 billion and $52.62 billion, which the page gives as MarketsandMarkets’ estimate of the AI agents market)", org: "Nevermined, a seller of payment software for AI agents, 5 January 2026", url: "https://nevermined.ai/blog/agent-to-agent-payment-statistics" },
  "nevermined-micro": { label: "Nevermined, Mar 2026", title: "35 AI Micropayment Infrastructure Statistics (Circle’s count of agent payments in 2025)", org: "Nevermined, a seller of payment software for AI agents, 25 March 2026", url: "https://nevermined.ai/blog/ai-micropayment-infrastructure-statistics" },
  "visa-fy26": { label: "Visa results 2026", title: "Visa Posts a Robust Final Quarter to Fiscal 2026 (74.2 billion processed transactions in the quarter)", org: "Digital Transactions, 28 October 2026", url: "https://www.digitaltransactions.net/visa-posts-a-robust-final-quarter-to-fiscal-2026/" },
  "instinct": { label: "Seeking Alpha 2026", title: "This AI startup has 14 employees and a $10B valuation", org: "Seeking Alpha, 28 September 2026", url: "https://seekingalpha.com/news/4647687-this-ai-startup-has-14-employees-and-a-10b-valuation" },
  "nist-pqc": { label: "NIST 2026", title: "Transition to Post-Quantum Cryptography Standards (NIST IR 8547, final)", org: "US National Institute of Standards and Technology, October 2026", url: "https://nvlpubs.nist.gov/nistpubs/ir/2026/NIST.IR.8547.pdf" },
  "record-crypto": { label: "The Record 2026", title: "Feds: AI firms disclosed ‘recent discoveries’ on cryptography; NSA wants quicker switch to quantum resistance", org: "The Record, 2 December 2026", url: "https://therecord.media/cisa-oncd-nsa-cryptography-warnings-quantum-resistance-guidance" },
  "ten-businesses": { label: "Shared post, Dec 2026", title: "How ordinary people can break out of their class in the next ten years: 2026 to 2036, do only these ten down-to-earth, ‘anti-grand-narrative’ businesses (in Chinese)", org: "Social-media post shared with this site as text on 12 December 2026; author and link not supplied", url: "" },
  "who-falls": { label: "WHO falls", title: "Falls (fact sheet)", org: "World Health Organization, 26 April 2021", url: "https://www.who.int/news-room/fact-sheets/detail/falls" },
  "caixin-pension": { label: "Caixin, Jul 2025", title: "China’s retiree pension hike for 2025 is the smallest on record (average pensions in 2024, by scheme)", org: "Caixin Global, 11 July 2025", url: "https://www.caixinglobal.com/2025-07-11/chinas-retiree-pension-hike-for-2025-is-the-smallest-on-record-102340154.html" },
  "cn-pension-residents": { label: "China Daily, Dec 2025", title: "Pension increases seen boosting consumption (the residents’ pension in 2024: 180.39 million recipients, 246 yuan a month on average)", org: "China Daily, 26 December 2025", url: "https://www.chinadaily.com.cn/a/202512/26/WS694de591a310d6866eb3092d.html" },
  "cn-marriage-2024": { label: "China Daily, Nov 2025", title: "China records 10-year low in first marriages (registrations: 13.469 million in 2013, 6.106 million in 2024)", org: "China Daily, 5 November 2025", url: "https://www.chinadaily.com.cn/a/202511/05/WS690b478da310bfcd27fc507c.html" },
  "cn-marriage-2025": { label: "SCMP 2026", title: "China’s marriage rebound: will more 2025 knots bring more baby bumps in 2026? (6.76 million registrations in 2025)", org: "South China Morning Post, 2026", url: "https://www.scmp.com/economy/china-economy/article/3343330/chinas-marriage-rebound-will-more-2025-knots-bring-more-baby-bumps-2026" },
  "pets-36kr": { label: "36Kr 2026", title: "Report on the slowdown in China’s pet industry (market size and pet numbers in 2025, listed firms’ results for the first half of 2026)", org: "36Kr Europe, 20 October 2026", url: "https://eu.36kr.com/en/p/4033442331563143" },
  "context-3dp": { label: "CONTEXT 2026", title: "Drones, rockets and phones push industrial 3D printer revenue up 40% as desktop market shows signs of saturation (CONTEXT data for the second quarter of 2026)", org: "3D Printing Industry, 16 October 2026", url: "https://3dprintingindustry.com/news/drones-rockets-and-phones-push-industrial-3d-printer-revenue-up-40-as-desktop-market-shows-signs-of-saturation-255747/" },
  "eu-parcels": { label: "Brussels Times 2026", title: "EU scraps €150 exemption as imported parcels face new customs duty", org: "The Brussels Times, 1 July 2026", url: "https://www.brusselstimes.com/2209649/eu-scraps-e150-exemption-as-imported-parcels-face-new-customs-duty" },
  "eu-repair": { label: "EU repair law", title: "Directive on common rules promoting the repair of goods (Directive (EU) 2024/1799, applied from 31 July 2026)", org: "European Commission", url: "https://commission.europa.eu/law/law-topic/consumer-protection-law/directive-repair-goods_en" },
  "caixin-mismatch": { label: "Caixin, Apr 2026", title: "China’s labor market faces severe structural mismatch, report finds (study by the Chinese Academy of Social Sciences and Zhaopin, January to October 2025)", org: "Caixin Global, 10 April 2026", url: "https://www.caixinglobal.com/2026-04-10/chinas-labor-market-faces-severe-structural-mismatch-report-finds-102432398.html" },
  "bls-survival": { label: "BLS business survival", title: "34.7 percent of business establishments born in 2013 were still operating in 2023", org: "US Bureau of Labor Statistics, The Economics Daily, 12 January 2024", url: "https://www.bls.gov/opub/ted/2024/34-7-percent-of-business-establishments-born-in-2013-were-still-operating-in-2023.htm" },
  "cn-medical": { label: "Beijing Health Commission", title: "Crack down on the illegal medical practice and guarantee the health of the public (what counts as legal medical practice)", org: "Beijing Municipal Health Commission", url: "https://wjw.beijing.gov.cn/English/HealthServices/HealthIndications/201912/t20191216_1236387.html" },
  "left-behind-plan": { label: "Shared screenshots, Dec 2026", title: "How to leave a person behind in the AI era without his noticing: a prompt and an AI assistant’s answer (in Chinese)", org: "Screenshots of a conversation with an AI assistant, shared with this site on 14 December 2026; the app, the model and the author of the prompt are not identified", url: "" },
  "metr-rct": { label: "METR trial 2025", title: "Measuring the Impact of Early-2025 AI on Experienced Open-Source Developer Productivity", org: "METR, 10 July 2025", url: "https://metr.org/blog/2025-07-10-early-2025-ai-experienced-os-dev-study/" },
  "metr-update": { label: "METR update 2026", title: "We are Changing our Developer Productivity Experiment Design", org: "METR, 24 February 2026", url: "https://metr.org/blog/2026-02-24-uplift-update/" },
  "anthropic-skills": { label: "Anthropic 2026", title: "How AI assistance impacts the formation of coding skills", org: "Anthropic, 29 January 2026", url: "https://www.anthropic.com/research/AI-assistance-coding-skills" },
  "hbr-intensify": { label: "HBR 2026", title: "AI Doesn’t Reduce Work—It Intensifies It", org: "Aruna Ranganathan and Xingqi Maggie Ye, Harvard Business Review, 9 February 2026", url: "https://hbr.org/2026/02/ai-doesnt-reduce-work-it-intensifies-it" },
  "genai-at-work": { label: "Brynjolfsson et al. 2025", title: "Generative AI at Work", org: "Erik Brynjolfsson, Danielle Li and Lindsey Raymond, The Quarterly Journal of Economics 140(2), 2025", url: "https://doi.org/10.1093/qje/qjae044" },
  "jagged-frontier": { label: "Dell’Acqua et al. 2026", title: "Navigating the Jagged Technological Frontier: Field Experimental Evidence of the Effects of Artificial Intelligence on Knowledge Worker Productivity and Quality", org: "Organization Science, 11 March 2026", url: "https://doi.org/10.1287/orsc.2025.21838" },
  "pwc-barometer": { label: "PwC 2026", title: "AI reshapes global labour market into two distinct paths, rewarding human skills: PwC 2026 Global AI Jobs Barometer", org: "PwC, 15 June 2026", url: "https://www.pwc.com/gx/en/news-room/press-releases/2026/pwc-2026-ai-jobs-barometer.html" },
  "prompt-task": { label: "Fast Company 2025", title: "‘AI is already eating its own’: Prompt engineering is quickly going extinct", org: "Fast Company, 6 May 2025", url: "https://www.fastcompany.com/91327911/prompt-engineering-going-extinct" },
  "lakhani": { label: "Lakhani 2023", title: "AI Won’t Replace Humans – But Humans With AI Will Replace Humans Without AI (interview with Karim Lakhani, first published in Harvard Business Review)", org: "Harvard Business School AI Institute, 8 August 2023", url: "https://aiinstitute.hbs.edu/ai-wont-replace-humans-but-humans-with-ai-will-replace-humans-without-ai/" },
  "last-moat": { label: "Westenberg essay", title: "The Last Moat Is Knowing How To Start Over", org: "JA Westenberg, essay published on X; shared with this site as text on 17 December 2026, link and date not supplied", url: "" },
  "westenberg-underclass": { label: "Westenberg, Jul 2026", title: "The “Permanent Underclass” is a myth", org: "Joan Westenberg, Medium, 21 July 2026", url: "https://medium.com/westenberg/the-permanent-underclass-is-a-myth-9ece8ead5619" },
  "freelance-demand": { label: "Demirci et al. 2025", title: "Who Is AI Replacing? The Impact of Generative AI on Online Freelancing Platforms", org: "Ozge Demirci, Jonas Hannane and Xinrong Zhu, Management Science 71(10), 2025", url: "https://doi.org/10.1287/mnsc.2024.05420" },
  "freelance-earnings": { label: "Hui et al. 2024", title: "The Short-Term Effects of Generative Artificial Intelligence on Employment: Evidence from an Online Labor Market", org: "Xiang Hui, Oren Reshef and Luofeng Zhou, Organization Science, 2024", url: "https://doi.org/10.1287/orsc.2023.18441" },
  "weak-ties": { label: "Rajkumar et al. 2022", title: "A causal test of the strength of weak ties", org: "Karthik Rajkumar, Guillaume Saint-Jacques, Iavor Bojinov, Erik Brynjolfsson and Sinan Aral, Science 377(6612), 2022", url: "https://doi.org/10.1126/science.abl4476" },
  "medallion-fall": { label: "Crain’s 2017", title: "New numbers show just how much New York’s taxi cab owners have lost thanks to the ascendance of Uber and Lyft (figures from Crain’s New York Business)", org: "Business Insider, 2017", url: "https://www.businessinsider.in/new-numbers-show-just-how-much-new-yorks-taxi-cab-owners-have-lost-thanks-to-the-ascendance-of-uber-and-lyft/articleshow/58156278.cms" },
  "uber-farecut": { label: "Bloomberg 2014", title: "Uber’s Fare War on New York Taxis Puts Million-Dollar Medallions at Risk", org: "Bloomberg, 7 July 2014", url: "https://www.bloomberg.com/news/articles/2014-07-07/ubers-fare-war-on-new-york-taxis-puts-million-dollar-medallions-at-risk" },
  "chegg-peak": { label: "Motley Fool 2023", title: "Is It Too Late to Buy Chegg Stock? (all-time high of $113.51 on 12 February 2021)", org: "The Motley Fool, 16 June 2023", url: "https://www.fool.com/investing/2023/06/16/is-it-too-late-to-buy-chegg-stock" },
  "chegg-drop": { label: "AP 2023", title: "Chegg’s stock plunges on fears of competition from ChatGPT", org: "Associated Press, 2 May 2023", url: "https://www.news4jax.com/business/2023/05/02/cheggs-stock-plunges-on-fears-of-competition-from-chatgpt/" },
  "vine-closure": { label: "Inc. 2016", title: "Twitter to Shut Down Vine App", org: "Business Insider in Inc., 27 October 2016", url: "https://www.inc.com/business-insider/twitter-shuts-down-vine-video-app.html" },
  "vine-end": { label: "Fortune 2017", title: "Twitter Announces End Date for Vine", org: "Fortune, 5 January 2017", url: "https://fortune.com/2017/01/05/twitter-end-date-vine/" },
  "gil-2027": { label: "Gil 2026", title: "AI 10X acceleration in 2027", org: "Elad Gil, essay published on X, 17 December 2026", url: "https://x.com/eladgil/status/2133665154470683001" },
  "rps-hours": { label: "St. Louis Fed tracker", title: "Generative Artificial Intelligence, Work Hours Assisted: Employed Adults (quarterly series, updated 20 October 2026)", org: "Bick, Blandin and Deming, Real-Time Population Survey, in FRED, Federal Reserve Bank of St. Louis", url: "https://fred.stlouisfed.org/series/RPSGENAIASSISTWRKHRSALL" },
  "rps-hours-computer": { label: "Tracker, computer jobs", title: "Generative Artificial Intelligence, Work Hours Assisted: Computer and Mathematical Occupations (quarterly series, updated 20 October 2026)", org: "Bick, Blandin and Deming, Real-Time Population Survey, in FRED, Federal Reserve Bank of St. Louis", url: "https://fred.stlouisfed.org/series/RPSGENAIWORKHOURSASSIAUMZ" },
  "btos-may": { label: "US Census, May 2026", title: "Large Firms With at Least 20 Employees Biggest AI Users", org: "US Census Bureau, Business Trends and Outlook Survey, data to 3 May 2026", url: "https://www.census.gov/library/stories/2026/05/ai-use-businesses.html" },
  "btos-autumn": { label: "Census survey, autumn 2026", title: "US Factories’ AI Use Nearly Doubled in a Year, Census Says (averages of the Census Bureau’s Business Trends and Outlook Survey files published on 3 December 2026)", org: "FourWeekMBA, December 2026", url: "https://fourweekmba.com/ai-us-factories-ai-use-nearly-doubled-in-a-year-census-says/" },
  "openai-ns": { label: "OpenAI, Sep 2026", title: "On the Navier–Stokes Millennium Prize Problem", org: "OpenAI, 8 September 2026", url: "https://openai.com/index/navier-stokes-solution/" },
  "npr-ns": { label: "NPR 2026", title: "AI solved one of math’s hardest problems. Humanity learned nothing (so far)", org: "NPR, 22 September 2026", url: "https://www.npr.org/2026/09/22/nx-s1-5968588/openai-navier-stokes-problem-mathematicians-learn-little" },
  "openai-hf": { label: "OpenAI, Aug 2026", title: "The Hugging Face incident and the road ahead", org: "OpenAI, 26 August 2026", url: "https://openai.com/index/hugging-face-incident-and-the-road-ahead/" },
  "metr-hf": { label: "METR and Redwood 2026", title: "Brief independent investigation of agents’ behavior, reasoning and collaboration in the OpenAI / Hugging Face hacking incident", org: "METR and Redwood Research, 26 August 2026", url: "https://www.redwoodresearch.org/research/hugging-face-incident" },
  "bls-infosec": { label: "BLS handbook 2026", title: "Occupational Outlook Handbook: Information Security Analysts (projections for 2025 to 2035)", org: "US Bureau of Labor Statistics", url: "https://www.bls.gov/ooh/computer-and-information-technology/information-security-analysts.htm" },
  "tnw-method": { label: "TNW 2026", title: "Method Security raises $140M at a $1.4B valuation to scale AI cyber defence", org: "The Next Web, 3 December 2026", url: "https://thenextweb.com/news/method-security-140m-series-b-1-4b-valuation-thrive-elad-gil" },
  "tc-gil": { label: "TechCrunch 2025", title: "Elad Gil on which AI markets have winners and which are still wide open", org: "TechCrunch, 3 November 2025", url: "https://techcrunch.com/2025/11/03/elad-gil-on-which-ai-markets-have-winners-and-which-are-still-wide-open" },

  /* Posts on X. kind "post" keeps them out of the numbered source list; they are shown
   * under their topic instead. Notes on each are in the repository's reference/ folder. */
  "x-watson": { kind: "post", topic: "work", label: "Watson, via X", title: "Michael Watson, former Citadel managing director, on AI and the long-short equity analyst", org: "Ethan Kho (@ethanrkho), 26 November 2026. In English.", url: "https://x.com/ethanrkho/status/2125991677164707985", note: `The interviewer's own summary of his conversation. Forecasts are the guest's opinion.` },
  "x-watson-pm": { kind: "post", topic: "work", label: "Watson on PMs, via X", title: "Michael Watson on how portfolio managers will work with AI by 2028", org: "Ethan Kho (@ethanrkho), 2 December 2026. In English.", url: "https://x.com/ethanrkho/status/2128171418450108909", note: `A 2½-minute clip from the same interview, posted by the interviewer. The timing is the guest's forecast.` },
  "x-amodei": { kind: "post", topic: "work", label: "Amodei, via X", title: "Dario Amodei on what a school-leaver should do, with a list of free AI courses", org: "@CoderDaMing, 21 November 2026. In Chinese.", url: "https://x.com/CoderDaMing/status/2124310952380407991", note: `The clip was not traced; the remarks match what he has said on the record. The 5% and 95% figures are the poster's own.`, also: { text: "Axios interview, 2025", url: "https://www.axios.com/2025/05/28/ai-jobs-white-collar-unemployment-anthropic" } },
  "x-karpathy-harness": { kind: "post", topic: "practice", label: "Karpathy on harnesses, via X", title: "Andrej Karpathy on why agents fail: model, harness, loops", org: "Royce Chen (@rchen1386), 22 November 2026. In Chinese.", url: "https://x.com/rchen1386/status/2124465845284008268", note: `The five-minute clip and the words quoted from it were not traced to an original.` },
  "x-karpathy-work": { kind: "post", topic: "practice", label: "Karpathy at work, via X", title: "Andrej Karpathy's working method: base model, clean context, tools", org: "@LanzhiAI, 21 November 2026. In Chinese.", url: "https://x.com/LanzhiAI/status/2124064775235580275", note: `Describes a 67-minute screen recording reposted from another account. The original was not traced.` },
  "x-hinton": { kind: "post", topic: "ai", label: "Hinton, via X", title: "Geoffrey Hinton's Royal Institution lecture on digital and biological intelligence", org: "Hux (@huxlab), 21 November 2026. In Chinese.", url: "https://x.com/huxlab/status/2124320798152560708", note: `The lecture was given on 30 May 2025; the post does not date it. Its four points match published summaries.`, also: { text: "Lecture listing", url: "https://www.ianvisits.co.uk/calendar/discourse-digital-intelligence-vs-biological-intelligence-419270/" } },
  "x-hassabis": { kind: "post", topic: "education", label: "Hassabis, via X", title: "Demis Hassabis on inverting the classroom", org: "Jay (@pu3he), 8 November 2026. In Chinese.", url: "https://x.com/pu3he/status/2119404517636890773", note: `His remarks are confirmed by a news report that quotes him. The harsher language about schools is the poster's.`, also: { text: "OfficeChai report", url: "https://officechai.com/ai/schools-should-eventually-be-about-projects-creativity-personalized-ai-will-take-care-of-rote-learning-demis-hassabis/" } }
};

/* topics for the posts, in display order */
FJM.postTopics = [
  { id: "work", name: "Work and careers" },
  { id: "practice", name: "Working with AI" },
  { id: "ai", name: "Where AI is heading" },
  { id: "education", name: "Change to education" }
];
FJM.referenceFolder = "https://github.com/Xiaowen-CHEN-Learner/future-job-market/tree/main/reference";

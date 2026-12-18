/*
 * Narrative content: scenarios and the six horizons.
 * Every paragraph carries the ids of the sources it rests on (see data-reference.js).
 * Text marked as a "view" is the site's own judgment, built on those sources.
 */
window.FJM = window.FJM || {};

FJM.meta = {
  baseYear: 2026,
  compiled: "30 November 2026",
  updated: "18 December 2026",
  defaultBirthYear: 2004
};

/* UN headline totals for the world (these include people aged 100+, which the
   three age bands in data-population.js do not). */
FJM.worldTotals = { 2026: 8300678396, 2031: 8634119328, 2036: 8945686621, 2046: 9487889603, 2056: 9877680389, 2066: 10121317108, 2076: 10259351438 };

/* ------------------------------------------------------------------ scenarios */
FJM.scenarios = [
  {
    id: "gradual",
    name: "Gradual",
    line: "AI stays an assistant",
    half: 2060,
    churn: 1,
    odds: 38.6,
    summary: `AI keeps improving but mostly helps people do existing jobs faster. Rebuilding organisations around it takes a generation, and robots stay in factories and warehouses for most of two decades.`,
    anchor: `Half of today's work tasks are automated around 2060, the late end of McKinsey's published range. New kinds of work appear at the pace of 1940–2018.`
  },
  {
    id: "steady",
    name: "Steady",
    line: "AI becomes a colleague",
    half: 2045,
    churn: 1.5,
    odds: 47.4,
    base: true,
    summary: `AI can do most well-defined office tasks by the early 2030s, but adoption lags capability by about a decade. General-purpose robots follow in the 2040s. This is the base case used throughout the site.`,
    anchor: `Half of today's work tasks are automated around 2045, McKinsey's midpoint. New kinds of work appear half again faster than in 1940–2018.`
  },
  {
    id: "rapid",
    name: "Rapid",
    line: "AI outperforms people",
    half: 2035,
    churn: 2.5,
    odds: 14.0,
    summary: `By the early 2030s AI is better than people at most cognitive tasks and robots are catching up on physical ones. Firms adopt as fast as they can rebuild. The limit on automation becomes law, trust and preference, not capability.`,
    anchor: `Half of today's work tasks are automated around 2035, close to the early end of McKinsey's range. New kinds of work appear two and a half times faster than in 1940–2018.`
  }
];

/* ------------------------------------------------------------------- horizons */
FJM.horizons = [
  /* ============================== 2031 ============================== */
  {
    year: 2031, plus: 5,
    title: "AI is ordinary. The economy has not been rebuilt around it yet.",
    confidence: {
      people: { level: 5, note: "Everyone who will be of working age in 2031 is already alive. Only migration can move the numbers." },
      tech: { level: 3, note: "What AI can do is roughly foreseeable; how fast organisations change is not." },
      rules: { level: 3, note: "Most laws, pension ages and school systems of 2031 already exist." }
    },
    world: [
      { t: `There are about 8.6 billion people, one in eight of them 65 or older. The world has 226 million more people of working age than in 2026, but 128 million of those are in Africa. China already has 24 million fewer, Europe 10 million fewer.`, s: ["un"] },
      { t: `AI capability is no longer the limit for most office tasks. In late 2026 the best systems could already finish software projects that take a skilled person several days, about half the time, and the length of task they can handle has been doubling every few months, although they remain much weaker on open-ended work that needs judgment. The limit is adoption: in 2026 about 39% of employed Americans used generative AI at work in a given week, yet it assisted only 6% of all hours worked, and about a fifth of firms used AI in a business function at mid-year.`, s: ["metr", "stl", "btos-may"] },
      { t: `In the physical world change is slower. Factories ran 5 million industrial robots in 2025 and were adding more than 600,000 a year, so the stock is on course for 8 million or more. Driverless taxis, which passed 500,000 paid rides a week in one US fleet in 2026, are normal in dozens of large cities. Humanoid robots are still pilots. Warming is passing 1.5°C, and energy employment, which grew nearly twice as fast as employment overall in 2024, is still expanding.`, s: ["ifr", "waymo", "ms", "unep", "iea"], view: true }
    ],
    sure: [
      { t: `Office and administrative support is the one large job group that official projections, employer surveys and recent employment data all show shrinking.`, s: ["bls", "wef", "bgi"] },
      { t: `Health care and social assistance supply about 37% of all new US jobs between 2025 and 2035.`, s: ["bls"] },
      { t: `The world is short 11.1 million health workers in 2030, mostly in low- and lower-middle-income countries.`, s: ["who"] },
      { t: `1.2 billion young people in emerging economies reach working age between 2025 and 2035; on current trends those economies create about 420 million jobs.`, s: ["wb"] }
    ],
    open: [
      `The business cycle. Over five years a recession moves employment more than any technology does.`,
      `Whether AI systems become reliable enough to run long projects without supervision, or stall at "impressive but needs checking".`,
      `Whether employers rebuild entry-level jobs as training roles or simply stop hiring juniors.`
    ],
    scen: {
      steady: {
        headline: "More change inside jobs than in the number of jobs",
        market: [
          { t: `Total employment keeps growing slowly where the workforce is still growing and holds roughly flat where it is ageing. The US Bureau of Labor Statistics expects 3.5% more jobs in 2035 than in 2025, a third of the previous decade's growth. A survey of large employers points the same way for 2030: about 170 million jobs created and 92 million displaced worldwide, a turnover equal to 22% of today's formal jobs.`, s: ["bls", "wef"] },
          { t: `The squeeze is at the bottom of the white-collar ladder. By mid-2026, employment of 22-to-25-year-olds in the occupations most exposed to AI was 19% below where it would have been had it kept pace with their peers in less exposed jobs; experienced workers in the same occupations showed no such gap. Expect that pattern to spread from software and customer service into finance, law, consulting and media: fewer junior hires, more output per senior. At the same time shortages deepen in work that needs hands and presence.`, s: ["canaries", "bgi", "who", "iea"], view: true }
        ],
        worklife: { t: `A typical office job is one person directing several AI agents: setting the task, checking the result, taking responsibility for it. Being good with AI is assumed, not special. About two-fifths of the skills in an average job have changed since 2025.`, s: ["mck25", "wef"], view: true },
        emerging: ["People who direct and check teams of AI agents", "AI assurance: testing and auditing systems before they are trusted", "Electricians and technicians for data centres, grids and heat pumps"]
      },
      gradual: {
        headline: "A productivity tool, not a labour shock",
        market: [
          { t: `Use of AI stays wide but shallow: most workers have it, few jobs are redesigned around it. The labour market of 2031 looks like the official projections: slow overall growth, health care up, office support down. The dip in graduate hiring of the mid-2020s turns out to be partly a post-pandemic correction and eases as firms learn to use juniors with AI.`, s: ["stl", "bls", "yale"], view: true },
          { t: `Ageing matters more than AI. The loudest complaint from employers is not too many workers but too few: nurses, carers, electricians, builders.`, s: ["oecd-emp", "who", "iea"], view: true }
        ],
        worklife: { t: `Work feels like 2026 with better tools. The AI drafts, summarises and codes; the person still does the job.`, s: [], view: true },
        emerging: ["AI-skilled versions of existing jobs: analyst, nurse, teacher, engineer", "Care coordinators for people living longer at home", "Grid, retrofit and heat-pump technicians"]
      },
      rapid: {
        headline: "The first white-collar recession",
        market: [
          { t: `Systems that can run multi-week projects without help are deployed at scale before 2030. Firms cut hiring across the professions rather than fire, and graduate unemployment rises sharply. The most alarming forecast on record, from the head of an AI company in 2025, is that half of entry-level white-collar jobs could go and unemployment reach 10–20% within one to five years. Economists surveyed in 2025–26 expect much less even if AI moves fast: 6% unemployment in 2030, and 11% for people aged 20 to 24.`, s: ["amodei", "fri"], view: true },
          { t: `Physical work is barely touched, so the labour market splits in two: slack for junior office work, tight for trades and care.`, s: [], view: true }
        ],
        worklife: { t: `One experienced person supervises what used to be a department. For those already inside, pay and output rise. For those trying to get in, the first rung is missing.`, s: [], view: true },
        emerging: ["Managers of large fleets of AI agents", "Auditors and incident responders for autonomous systems", "Retraining coaches and transition advisers"]
      }
    }
  },

  /* ============================== 2036 ============================== */
  {
    year: 2036, plus: 10,
    title: "Organisations have been rebuilt around AI. Robots are leaving the factory.",
    confidence: {
      people: { level: 5, note: "Every member of the 2036 workforce is already born. Ageing is arithmetic." },
      tech: { level: 3, note: "Ten years is long enough for today's AI to spread; what the next generation can do is uncertain." },
      rules: { level: 2, note: "Two or three election cycles: tax, retirement and AI rules can all change." }
    },
    world: [
      { t: `About 8.9 billion people. People aged 80 and over now outnumber infants. China has 75 million fewer people of working age than in 2026, Japan 9% fewer, South Korea 13% fewer, Europe 5% fewer. Africa has 260 million more, India 85 million more. Asia's working-age population is at its peak.`, s: ["un", "unkm"] },
      { t: `Ten years is long enough for adoption to catch up with capability inside firms. Work is redesigned around AI agents instead of having them bolted on. On one careful estimate, generative AI has made the US economy about 1.5% larger than it would otherwise be: a real gain, not an explosion, with the boost to growth strongest in the early 2030s.`, s: ["mck25", "pwbm"] },
      { t: `Robots are moving out of fenced-off cells. Investment-bank forecasts put humanoid robots in use at around 13 million by 2035, or shipments at about 6.5 million a year, almost all in factories and warehouses. Driverless vehicles are routine on major routes. Electricity grids, storage and data centres are the decade's great building project.`, s: ["ms", "gsrobot", "bls"] }
    ],
    sure: [
      { t: `The US projects 5.9 million more jobs in 2035 than in 2025; nurse practitioners (+41%), solar installers (+36.5%) and data scientists (+34.6%) grow fastest, and office and administrative support loses 752,000.`, s: ["bls"] },
      { t: `The OECD's working-age population has started to fall and keeps falling to 2060.`, s: ["oecd-emp"] },
      { t: `AI researchers surveyed in 2023 put a 10% chance on every occupation being fully automatable by 2037.`, s: ["aiimpacts"] }
    ],
    open: [
      `How fast general-purpose robots become cheap and safe enough for building sites, hospitals and homes.`,
      `Whether governments tax, slow or subsidise automation, and what they do about retirement ages.`,
      `Whether the gains show up as higher wages, lower prices, shorter hours or higher profits.`
    ],
    scen: {
      steady: {
        headline: "The reorganisation decade",
        market: [
          { t: `The job losses that surveys predicted for 2030 are now visible in the statistics. Routine office, customer-service and bookkeeping work has shrunk decisively, and most professional work is done by small teams directing many AI agents. In the base case about a fifth of the tasks people were paid for in 2026 are done by machines.`, s: ["bls", "wef", "mck23"], view: true },
          { t: `Unemployment stays moderate in ageing countries because retirements remove workers nearly as fast as automation removes tasks. But the mix of jobs changes more in this decade than in the two before it. Demand moves to what is scarce: clinical and care work for an older population, skilled trades for the energy and housing build-out, and people who can answer for what AI systems produce.`, s: ["oecd-emp", "bls", "iea"], view: true }
        ],
        worklife: { t: `Most people in mid-career have retrained at least once. The first years of a career look like an apprenticeship again, because the routine work that used to train juniors has gone and employers have to teach judgment on purpose.`, s: ["bgi"], view: true },
        emerging: ["Workflow designers who rebuild organisations around AI", "Robot fleet technicians in warehouses and factories", "Apprenticeship leads who train juniors now that routine work is gone"]
      },
      gradual: {
        headline: "A ten-year-old labour market with better tools",
        market: [
          { t: `This is the world the official projections describe: 3.5% more US jobs than in 2025, growth concentrated in health, care and technical services, slow decline in office support, sales and production. AI adds a tenth or two of a percentage point to productivity growth each year, in line with the more cautious economic estimates.`, s: ["bls", "pwbm", "acemoglu"], view: true },
          { t: `About one task in eight from 2026 has been automated. Labour shortages in ageing economies are the dominant theme, and immigration and later retirement are the main policy fights.`, s: ["oecd-emp", "oecd-pen"], view: true }
        ],
        worklife: { t: `Careers still look familiar: one profession, several employers. AI skills are part of every job description and a formal part of school.`, s: [], view: true },
        emerging: ["Data and AI stewards inside every department", "Longevity and home-care specialists", "Climate-adaptation planners"]
      },
      rapid: {
        headline: "More than half of 2026's tasks, gone in ten years",
        market: [
          { t: `In the stylised rapid path machines do more than half of the tasks that made up paid work in 2026, and capable robots are starting on physical jobs. Employment in the professions is far below its peak. New work is being created fast, but not as fast as old work disappears, and not for the same people.`, s: ["mck23", "fri"], view: true },
          { t: `Economists expect participation to fall, not collapse: their rapid-case forecast for the US is 59% in 2030 against 62.6% in 2025. People who work in AI expect worse. Either way, the question that reaches the base case in the 2040s arrives now: how do people get an income when their labour is worth less?`, s: ["fri"], view: true }
        ],
        worklife: { t: `Work is increasingly about owning a result: commissioning machines, verifying what they did, carrying the legal responsibility. Hours fall for those in work.`, s: [], view: true },
        emerging: ["Trainers and maintainers of humanoid robots", "Accountability officers who sign for automated decisions", "Publicly funded community and care roles that absorb displaced workers"]
      }
    }
  },

  /* ============================== 2046 ============================== */
  {
    year: 2046, plus: 20,
    title: "The crossover: in the base case machines do half of today's work.",
    confidence: {
      people: { level: 4, note: "Nine in ten of the age cohorts that make up the 2046 workforce are already born. Migration is the swing factor." },
      tech: { level: 2, note: "Twenty years ago there were no smartphones in most pockets. Direction is clear, timing is not." },
      rules: { level: 2, note: "A generation of policy choices on tax, hours, pensions and ownership lies in between." }
    },
    world: [
      { t: `About 9.5 billion people, 15% of them 65 or older. The world's working-age population is still rising, but only because of Africa and South Asia. China has 195 million fewer people of working age than in 2026 (down 20%), Japan 22% fewer, South Korea 28% fewer, Europe 12% fewer. India's is at its peak of about 1.13 billion. Africa's has grown 58%, to 1.45 billion: nearly one in four of the world's potential workers.`, s: ["un"] },
      { t: `Across the OECD the number of people aged 65 and over for every 100 aged 20 to 64 is heading for 52 in 2050, from 33 in 2025. McKinsey's midpoint scenario has half of today's work activities automated by about 2045. AI researchers surveyed in 2023 gave even odds that machines could outperform people at every task by 2047. One investment bank's model reaches a billion humanoid robots by 2050, nine-tenths of them in industry and commerce.`, s: ["oecd-pen", "mck23", "aiimpacts", "ms"] },
      { t: `On the most ambitious climate path warming peaks at 1.7–1.8°C around now; on current policies it is heading for 2.8°C by 2100. Adapting to heat, water stress and storms is a permanent line of work. The largest economies are projected to be China, the United States, India, Indonesia and Germany.`, s: ["unep", "gs75"] }
    ],
    sure: [
      { t: `Every country that is ageing today is older; no plausible change in births alters the 2046 workforce.`, s: ["un"] },
      { t: `Economists' central forecast for the US in 2050: 58% of adults in the labour force (62.6% in 2025), unemployment about 5%, labour's share of income down to 50%.`, s: ["fri"] },
      { t: `At the 1940–2018 pace of renewal about one job in five is in a kind of work that did not exist in 2026.`, s: ["autor"] }
    ],
    open: [
      `Whether machines become better than people at nearly all new tasks too. If so, new work stops absorbing displaced workers the way it did in the twentieth century.`,
      `Whether poorer countries can still industrialise when robots are cheaper than low-wage labour.`,
      `Who owns the machines, and how much of what they earn reaches households.`
    ],
    scen: {
      steady: {
        headline: "Fewer workers, fewer tasks, different jobs",
        market: [
          { t: `This is where the two big forces meet. Machines do about half of the tasks that made up paid work in 2026: first the cognitive ones, now physical ones too as general-purpose robots mature. But East Asia and Europe also have far fewer workers than they had. Economists surveyed in 2025–26 expect US labour-force participation to drift from 62.6% to about 58% by 2050 with unemployment near 5%. The number that really moves is labour's share of national income: 50% in their central forecast.`, s: ["mck23", "un", "fri"], view: true },
          { t: `About 30% of jobs are in kinds of work that did not exist in 2026. Work that has grown: health and care (now with robotic help), science and engineering, energy and adaptation, and the personal services people buy more of as they get richer and older. Work that has largely gone: driving, warehouse picking, routine manufacturing, most clerical work, and much of the analysis that used to fill the first years of a professional career.`, s: ["autor"], view: true }
        ],
        worklife: { t: `Someone who started work in 2026 has changed occupation, not just employer, at least once. Where productivity gains were shared, standard hours are shorter. Pension ages have moved up by a year or two.`, s: ["oecd-pen", "hours"], view: true },
        emerging: ["Robot supervisors on building sites and in hospitals", "Designers of human-centred services in hospitality, learning and care", "Licensed professionals who answer for what machines decide"]
      },
      gradual: {
        headline: "The physical world resists",
        market: [
          { t: `About a quarter of 2026's tasks are automated. AI handles routine cognitive work well; robots are excellent in factories and warehouses but still clumsy on building sites, in kitchens and at bedsides. In ageing economies the defining condition is a shortage of people: vacancies in care, construction and maintenance that neither machines nor migrants fully fill.`, s: ["mck23", "oecd-emp"], view: true },
          { t: `Labour's share of income falls slowly. Most adults work, later into life than their parents did.`, s: ["fri", "oecd-pen"], view: true }
        ],
        worklife: { t: `A recognisable career: a profession, a ladder, a pension at 67 or 68. The change is in how much of each day is spent supervising software.`, s: [], view: true },
        emerging: ["Operators of semi-autonomous fleets and factories", "Geriatric care teams", "Mid-career retraining instructors"]
      },
      rapid: {
        headline: "Most of 2026's work is done by machines",
        market: [
          { t: `More than four-fifths of 2026's tasks are automated, close to the ceiling this site assumes. Human work is concentrated in roles valued because a person does them, and in roles of ownership and accountability. In economists' rapid-case forecast US participation is 55% in 2050, unemployment 6% and labour's share of income 45%; AI-industry respondents expect 8% unemployment and a 40% labour share.`, s: ["fri"], view: true },
          { t: `Output is much higher and paid work much scarcer. How people live depends on what has replaced wages: shorter hours spread among more people, public income, or broad ownership of automated capital. Countries that solved this are rich and calm; countries that did not are rich and angry.`, s: [], view: true }
        ],
        worklife: { t: `A job is one of several things an adult does, alongside study, care and projects. Many people work 20 hours a week or less.`, s: [], view: true },
        emerging: ["Stewards of household and community robot fleets", "Hosts, coaches and curators whose value is being human", "People who decide what automated capacity is used for"]
      }
    }
  },

  /* ============================== 2056 ============================== */
  {
    year: 2056, plus: 30,
    title: "Outside Africa, the world's workforce has stopped growing.",
    confidence: {
      people: { level: 4, note: "Seven in ten of the age cohorts in the 2056 workforce are already born; the rest depend on births in the next 15 years." },
      tech: { level: 2, note: "The range between scenarios is at its widest in these decades." },
      rules: { level: 1, note: "Thirty years of politics. Institutions decide more than technology from here on." }
    },
    world: [
      { t: `About 9.9 billion people, 18% of them 65 or older. Global life expectancy is around 77 years, four more than today. Outside Africa the world has 55 million fewer people of working age than in 2026; Africa has 804 million more. China's working-age population is a third smaller than in 2026, South Korea's 40% smaller, Japan's 28% smaller. Nigeria and Pakistan each have more people of working age than the United States.`, s: ["un", "unkm"] },
      { t: `By 2060 the OECD's working-age population is projected to be 8% smaller than in the mid-2020s, and more than 30% smaller in a quarter of member countries. Even McKinsey's slowest scenario has half of today's work activities automated by about 2060. A cautious estimate of generative AI's effect puts the US economy nearly 3% larger in 2055 than it would otherwise be.`, s: ["oecd-emp", "mck23", "pwbm"] },
      { t: `If today's targets are roughly met, most electricity in large economies is clean and the energy build-out is past its peak; spending on adapting to heat, drought and floods keeps rising with the temperature.`, s: [], view: true }
    ],
    sure: [
      { t: `A further 48 countries, beyond the 63 that had peaked by 2024, see their populations peak between 2025 and 2054.`, s: ["unkm"] },
      { t: `OECD pension ages legislated today reach 70 or more in Denmark, Estonia, Italy, the Netherlands and Sweden for people who started work in the mid-2020s.`, s: ["oecd-pen"] },
      { t: `If working hours kept falling at their 150-year average pace, a full-time year would be about 13% shorter than in 2026.`, s: ["hours"] }
    ],
    open: [
      `Whether Africa's 800 million extra workers find productive jobs. This matters more for the world's job market than anything else on this page.`,
      `Whether rich ageing countries open to migration or automate around their shortages.`,
      `Whether fertility in East Asia and Europe recovers, stabilises or keeps falling.`
    ],
    scen: {
      steady: {
        headline: "Work becomes a smaller part of a longer life",
        market: [
          { t: `About three-quarters of what counted as a job in 2026 is done by machines. Most people who work do something that either did not exist then (about four jobs in ten) or exists because people want a person to do it. What is scarce is no longer routine thinking or routine dexterity but trust, accountability, taste, care and the right to decide. Rich ageing countries run short of people for exactly those roles even as total hours worked fall.`, s: ["mck23", "autor"], view: true },
          { t: `The larger story is geographic. The export-factory route that lifted East Asia is narrower when robots are cheap, so Africa and South Asia have to create jobs in services, in farming that feeds a continent, in building their own cities and energy systems, and in digital work sold abroad.`, s: ["un", "wb", "ifr"], view: true }
        ],
        worklife: { t: `Life runs in several rounds of education, work and retraining instead of one of each. A 30-hour week is ordinary in rich countries. People retire later but have worked fewer hours in total than their grandparents.`, s: ["oecd-pen", "hours"], view: true },
        emerging: ["Human-premium services: coaching, companionship, craft, live performance", "Adaptation engineers and ecosystem restorers", "Paid civic roles: mediators, jurors, community organisers"]
      },
      gradual: {
        headline: "The crossover arrives, fifteen years late",
        market: [
          { t: `About two-fifths of 2026's tasks are automated and general-purpose robots are finally good enough for building sites and care homes. This is roughly where the base case stood in the early 2040s. The labour market is tight almost everywhere that is ageing: unemployment low, vacancies chronic, wages for physical and care work high.`, s: ["mck23", "oecd-emp"], view: true },
          { t: `Three in ten jobs are in work that did not exist in 2026, which is what the average pace of 1940–2018 implies over thirty years.`, s: ["autor"], view: true }
        ],
        worklife: { t: `Longer careers, more retraining, a pension age near 70, and a workplace where every team includes machines.`, s: ["oecd-pen"], view: true },
        emerging: ["Trades that supervise robots", "Care managers for the very old", "Translators between human goals and machine systems"]
      },
      rapid: {
        headline: "After the job economy",
        market: [
          { t: `In rich countries the transition is largely over. Most income reaches households through ownership of automated capital and public transfers, not wages. Paid work is a choice for many, concentrated in human-premium roles and in deciding what the machines are for.`, s: [], view: true },
          { t: `The gap that matters is between people and countries that own automated production and those that do not. For poorer countries the development question is access to that capital, not wage competitiveness.`, s: [], view: true }
        ],
        worklife: { t: `"What do you do?" is answered with a mix of projects, care, study and some paid work. Status comes from contribution and craft more than from an employer.`, s: [], view: true },
        emerging: ["Trustees of funds that own automated production on behalf of citizens", "Human-premium services", "Explorers and researchers who choose what is worth doing"]
      }
    }
  },

  /* ============================== 2066 ============================== */
  {
    year: 2066, plus: 40,
    title: "People are paid for what only people can offer other people.",
    confidence: {
      people: { level: 3, note: "Half of the age cohorts in the 2066 workforce are not yet born. Everyone over 40 is alive today." },
      tech: { level: 1, note: "Forty years of compounding. Treat any specific claim as illustration." },
      rules: { level: 1, note: "Unknowable in detail; the choices are still clear." }
    },
    world: [
      { t: `About 10.1 billion people, nearly one in five 65 or older. India's population has peaked. China has 43% fewer people of working age than in 2026 and South Korea 52% fewer. Africa has nearly 2 billion, almost a third of the world's total; Nigeria, Pakistan, Ethiopia and DR Congo together have about 950 million.`, s: ["un"] },
      { t: `People who started work in the mid-2020s reach the OECD's average normal retirement age, 66.4 years for men under current law, around 2068. They can expect about 23 more years of life at 65, four more than today's retirees.`, s: ["oecd-pen"] },
      { t: `AI and robotics are mature general-purpose technologies in every scenario; the scenarios differ in how long ago that happened and how societies adjusted.`, s: [], view: true }
    ],
    sure: [
      { t: `The world's working-age population is within a few years of its peak, at about 6.3 billion.`, s: ["un"] },
      { t: `There are about 31 people aged 65 and over for every 100 of working age worldwide, nearly double today's 16.`, s: ["un"] },
      { t: `Even at the twentieth century's pace of renewal, three jobs in eight are in work that did not exist in 2026.`, s: ["autor"] }
    ],
    open: [
      `How the gains from automation are distributed: through wages, shorter hours, public income or ownership.`,
      `Whether longer healthy lives turn retirement into a long second career.`,
      `Climate: on current policies warming is on the way to about 2.8°C by 2100.`
    ],
    scen: {
      steady: {
        headline: "The human premium",
        market: [
          { t: `In the base case machines do more than four-fifths of the tasks of 2026. What remains, and what is new, has one thing in common: the human is the point. Care and company for 2 billion people over 65. Teaching and coaching. The human side of medicine. Hospitality, craft, sport and live performance. Civic, religious and political roles. Directors, judges and licensed professionals who sign and answer for decisions. And the research frontier, where people choose what is worth wanting. Half of all jobs are in work that did not exist in 2026.`, s: ["un", "autor"], view: true },
          { t: `How well this works is a question of distribution more than technology. If the gains reach households, a smaller amount of paid work supports a good standard of living. If they do not, the same technology produces a small secure class and a large insecure one. Nothing in the technology decides which.`, s: ["fri"], view: true }
        ],
        worklife: { t: `The worker who started in 2026 is in their early sixties and still working, probably part-time, probably in a third or fourth occupation. Their lifetime hours of paid work are lower than their parents'.`, s: ["oecd-pen", "hours"], view: true },
        emerging: ["Companions, carers and coaches for two billion older people", "Accountable owners: directors, trustees and licensed signatories", "Makers of human-made goods and live experiences"]
      },
      gradual: {
        headline: "The base case's 2050, in a much older world",
        market: [
          { t: `About 60% of 2026's tasks are automated. The economy looks like the base case did around 2050, but with a population that is far older. A shortage of workers is still the main constraint in most countries; machines fill the gap unevenly.`, s: ["mck23", "un"], view: true },
          { t: `Most adults work, in jobs that are recognisable descendants of today's.`, s: [], view: true }
        ],
        worklife: { t: `A fifty-year career with three or four retrainings is normal.`, s: [], view: true },
        emerging: ["Supervisors of largely automated industries", "Elder-care professionals", "Lifelong-learning mentors"]
      },
      rapid: {
        headline: "Work as a choice",
        market: [
          { t: `Two generations have grown up after the job economy. Institutions that looked experimental in the 2040s (citizen dividends, public ownership funds, very short working weeks) are settled in the countries that adopted them. Paid employment is a minority activity; contribution takes other forms.`, s: [], view: true },
          { t: `This is the scenario with the widest gap between good and bad outcomes, and the least evidence to judge by.`, s: [], view: true }
        ],
        worklife: { t: `People work because they want the role, the company or the craft, and stop when they do not.`, s: [], view: true },
        emerging: ["Stewards of common assets", "Craft, performance and sport", "Human-to-human care by choice"]
      }
    }
  },

  /* ============================== 2076 ============================== */
  {
    year: 2076, plus: 50,
    title: "A world near its population peak: less work, later in life, mostly new.",
    confidence: {
      people: { level: 3, note: "Only people over 50 in 2076 are alive today, but the direction (older, slower-growing, more African) is robust." },
      tech: { level: 1, note: "Fifty years ago there was no personal computer. Do not trust detail." },
      rules: { level: 1, note: "The outcome depends on choices not yet made. That is the finding, not a gap in it." }
    },
    world: [
      { t: `About 10.3 billion people, within a decade of the peak the UN expects in the 2080s. More than one in five is 65 or older, and people over 65 now outnumber children under 18. The working-age population has just passed its own peak. Outside Africa it is about 430 million smaller than in 2026; Africa's is 1.26 billion larger and makes up 35% of the world's total.`, s: ["un", "unkm"] },
      { t: `China has fewer than half as many people of working age as in 2026 and fewer than half as many as India. South Korea has more people over 65 than of working age. Nigeria and Pakistan each have more than 300 million people of working age, against about 235 million in the United States. One long-range projection, made in 2022, ranks the largest economies of 2075 as China, India and the United States, followed by Indonesia, Nigeria and Pakistan.`, s: ["un", "gs75"] },
      { t: `On current policies the world is still warming, on the way to about 2.8°C above pre-industrial temperatures by 2100.`, s: ["unep"] }
    ],
    sure: [
      { t: `There are about 35 people aged 65 and over for every 100 of working age worldwide, against 16 today; in China about 85.`, s: ["un"] },
      { t: `Even at the twentieth century's pace, 44% of jobs are in kinds of work that do not exist today.`, s: ["autor"] },
      { t: `A continuation of the 150-year decline in working hours alone implies a working year about a fifth shorter than today's: roughly a four-day week.`, s: ["hours"] },
      { t: `AI researchers surveyed in 2023 did not expect even odds of every occupation being fully automatable until 2116.`, s: ["aiimpacts"] }
    ],
    open: [
      `Almost everything specific. What can be forecast is the shape of the pressures, not the answer societies give.`,
      `Whether population decline in East Asia and Europe is managed or disorderly.`,
      `Whether the idea of a "job" still organises adult life.`
    ],
    scen: {
      steady: {
        headline: "Less work, later in life, and mostly new",
        market: [
          { t: `Forecasting occupations stops being honest at this distance, but three things can still be said. There are far fewer potential workers for each older person almost everywhere. Nearly three jobs in five are in kinds of work that do not exist today. And paid work takes up less of life: fewer hours a week, starting later, with longer breaks, ending later.`, s: ["un", "autor", "hours"], view: true },
          { t: `In the base case most adults still work, in jobs built around human presence, judgment and ownership, and labour's share of income is lower than today's. The spread between this and the other two scenarios is the real result: over fifty years institutions matter more than technology.`, s: ["fri"], view: true }
        ],
        worklife: { t: `The worker who started in 2026 is in their early seventies: recently retired or still working a few days a week. Their grandchildren's first job comes after a longer education or a structured apprenticeship, and is unlikely to be one that has a name today.`, s: [], view: true },
        emerging: ["Work nobody can name yet: at the base-case pace, most of it", "Care and company for the oldest population in history", "Stewardship of machines, places and institutions"]
      },
      gradual: {
        headline: "A richer, older version of the 2040s",
        market: [
          { t: `About 70% of 2026's tasks are automated, yet most adults work, because populations are old, workers are scarce and new work has kept appearing at its historical pace. Incomes are a little more than twice today's in real terms if productivity grows 1.5% a year, less where ageing drags.`, s: ["mck23", "autor", "oecd-emp"], view: true },
          { t: `The main labour-market problem is the one Europe and Japan have today, generalised: too few people of working age.`, s: ["un"], view: true }
        ],
        worklife: { t: `Work would be recognisable to someone from 2026: employers, professions, wages, retirement, with machines doing most of the routine.`, s: [], view: true },
        emerging: ["Descendants of today's professions", "Elder care at unprecedented scale", "Maintenance and stewardship of automated systems"]
      },
      rapid: {
        headline: "An economy organised around who owns the machines",
        market: [
          { t: `Paid employment is a minority activity and has been for a generation. Living standards depend on the settlement reached in the 2040s and 2050s over ownership and transfers.`, s: [], view: true },
          { t: `The honest label for this box is "unknown". It is included because a small group of well-informed people consider it the most likely future, and because preparing for it costs less than being surprised by it.`, s: ["aiimpacts", "fri"], view: true }
        ],
        worklife: { t: `No reliable picture. Imagine the range from a long, well-funded retirement for everyone to a society that has not found a replacement for the job.`, s: [], view: true },
        emerging: ["Unknown", "Unknown", "Unknown"]
      }
    }
  }
];

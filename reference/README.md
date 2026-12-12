# Reference folder

Notes on posts and talks collected for [the site](https://xiaowen-chen-learner.github.io/future-job-market/), filed by topic.

Most of these are posts on X that summarise interviews and lectures. They are second-hand accounts, so they are kept apart from the site's data sources. The posts inform the **Solution: what to do** section, the closer looks in the **Jobs** section and one of the **Checks on the view**; no figure in the outlook rests on them. Where a post reports a talk that can be found, the site cites the talk itself. Two entries are first-hand documents, not posts: a research note, used under **Checks on the view**, and an asset manager's essay, used in the **Jobs** section. One entry is a social-media post that was shared as text, with no author or link: its list of ten business ideas is tested under **Solution**. Each note records who posted it, which talk it reports, what could be checked against another source, and where the site uses it. The notes summarise; they do not copy the posts.

| Topic | Post | Reports on | Posted | Checked? | Used on the site |
| --- | --- | --- | --- | --- | --- |
| [Work and careers](work-and-careers.md) | [Ethan Kho (@ethanrkho)](https://x.com/ethanrkho/status/2125991677164707985) | Interview with Michael Watson, former Citadel managing director | 26 Nov 2026 | First-hand: the interviewer's own post | If you work or study, 7; Jobs: a closer look at finance and investment |
| [Work and careers](work-and-careers.md) | [@CoderDaMing](https://x.com/CoderDaMing/status/2124310952380407991) | Dario Amodei on what a school-leaver should do; list of free courses | 21 Nov 2026 | Clip not traced; consistent with his statements on record | If you work or study, 1 and 5; If you teach, 4 |
| [Work and careers](work-and-careers.md) | Odds on Open episodes with Michael Watson, Brett Caughran and Alix Pasquet; BLS finance projections | Jobs in finance and investment | Jan to Nov 2026 | Read from published descriptions and summaries, not recordings; BLS is first-hand | Jobs: a closer look at finance and investment |
| [Work and careers](work-and-careers.md) | [Ethan Kho (@ethanrkho)](https://x.com/ethanrkho/status/2128171418450108909) | Clip from the same Michael Watson interview: how portfolio managers will work with AI by 2028 | 2 Dec 2026 | First-hand: the interviewer's own clip | Jobs: a closer look at finance and investment |
| [Work and careers](work-and-careers.md) | MX狗哥 (@RachidSettas), shared as screenshots | Y Combinator talk on AI-native service firms (Charlie Warren, 3 June 2026) | Early Dec 2026 | Checked against the talk; pricing examples and start-up advice are the poster's own | Jobs: AI-native services; If you work or study, 6 |
| [Work and careers](work-and-careers.md) | [Franklin Templeton Digital Assets (@FTDA_US)](https://x.com/FTDA_US/status/2130663026713911667), shared as text | Its own essay, "The New Triad", by Sandy Kaul, on AI, crypto technologies and quantum computing | 9 Dec 2026 | First-hand document, read in full; the figures used were checked, and two differ from their sources | Jobs: new rails |
| [Work and careers](work-and-careers.md) | Chinese-language post, shared as text (no link, author not given) | Its own list of ten small businesses an ordinary person could start between 2026 and 2036 | Not known; shared 12 Dec 2026 | Not found online. Its premises were checked against published sources; its own figures are unsourced and not used | Solution: working for yourself |
| [Working with AI](working-with-ai.md) | [Royce Chen (@rchen1386)](https://x.com/rchen1386/status/2124465845284008268) | Andrej Karpathy on model, harness and loops | 22 Nov 2026 | Not traced to an original | If you work or study, 5 |
| [Working with AI](working-with-ai.md) | [@LanzhiAI](https://x.com/LanzhiAI/status/2124064775235580275) | Andrej Karpathy's working method, from a screen recording | 21 Nov 2026 | Not traced to an original | If you work or study, 5 |
| [Where AI is heading](ai-capability.md) | [Hux (@huxlab)](https://x.com/huxlab/status/2124320798152560708) | Geoffrey Hinton's Royal Institution lecture | 21 Nov 2026 | Lecture confirmed (30 May 2025); main points match | If you employ people, 4 |
| [Where AI is heading](ai-capability.md) | Bernstein research note (no public link) | Its own argument that superintelligence could arrive within five years | 27 Nov 2026 | First-hand document, read in full | Checks on the view: the case for a faster path |
| [Where AI is heading](ai-capability.md) | Chinese-language write-up, shared as text (no link) | Elon Musk on The Tim Pool Show | 7 Dec 2026 | Main claims confirmed in news reports and summaries; recording not viewed | Checks on the view: the furthest view |
| [Change to education](education.md) | [Jay (@pu3he)](https://x.com/pu3he/status/2119404517636890773) | Demis Hassabis on inverting the classroom | 8 Nov 2026 | Confirmed by a news report quoting him | If you teach or run a school, 1 and 2 |

Posting times are as shown on X on 30 November and 2 December 2026. Links are given without tracking parameters.

## Adding a reference

1. Add a note to the topic file (or start a new topic file and add it to the table above).
2. To show it on the site, add an entry with `kind: "post"` and a `topic` to `FJM.sources` in `assets/js/data-reference.js`, and cite its id in the `s` array of the passage it supports.
3. Run `node tools/verify.mjs`. It fails if a post shown on the site is missing from this folder.

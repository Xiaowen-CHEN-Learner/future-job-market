# Working with AI

Two posts about how Andrej Karpathy, a co-founder of OpenAI, works with AI agents. Both make the same point: results depend less on the model or on clever prompts than on what is built around the model.

A third entry is different in kind: a plan, written by an AI assistant, for falling behind while appearing to keep up. It makes the same point from the other side.

## Model, harness, loops

- **Post:** <https://x.com/rchen1386/status/2124465845284008268>
- **Posted by:** Royce Chen (@rchen1386), 22 November 2026, in Chinese
- **Reports on:** a video clip of about five and a half minutes, said to be Karpathy speaking.

**What it says.** Agents fail for reasons that have little to do with the model. The chain that works has four links: the model, the harness around it (the tools, permissions and checks it runs inside), loops, and only then an agent that does real work. Most people keep switching models and hope the next one fixes things; the few who get results build the harness properly once.

**Checked.** Not traced. Neither the clip nor the words the post puts in Karpathy's mouth about OpenAI's early mistakes could be matched to an original recording or transcript, so treat the quotation as unverified. The general view is consistent with how he has described agent work elsewhere, in terms of context, tools and the harness.

## Base model, clean context, tools

- **Post:** <https://x.com/LanzhiAI/status/2124064775235580275>
- **Posted by:** @LanzhiAI, 21 November 2026, in Chinese
- **Reports on:** a screen recording of about 67 minutes, reposted from another account (@0xoctocat), said to show Karpathy at work.

**What it says.** There are no special prompts. The method is restrained: choose a suitable base model, give it clean and accurate context, and leave the rest to tools. The gap that matters is between people who use a chat box like a search engine and people who have turned their work into an automated process with a harness, loops and guard rails. The poster adds from their own experience that keeping the task breakdown and context in local files lets the model be swapped without the work breaking.

**Checked.** Not traced to an original. The last point is the poster's own experience, not Karpathy's.

**Used on the site (both posts).** Solution: what to do, "If you work or study", action 5 (build the working method, not just the prompt).

## Keeping up without getting ahead: an AI assistant's plan in reverse

- **Document:** eleven screenshots of a conversation with an AI assistant, in Chinese. The prompt asks how to make sure a person is left behind by the AI era within three years without his noticing, while he uses AI every day and is seen as the one who understands it best. The answer is the assistant's. Shared with this site on 14 December 2026. The app, the model and the author of the prompt are not identified, and a search that day did not find the text online. One line is partly hidden in the screenshots.
- **Kind:** a thought experiment written by an AI model. It cites nothing, and its figures are illustrations. It is summarised here in this site's words, not copied or translated.

**What it says.** A summary in this site's words.

- *The premise.* Keep him hard-working, curious and praised, and even let him earn a little from AI, because steady positive feedback is what stops a person doubting his direction.
- *Seven habits.* Be first with the news each morning. Collect tools, prompts and workflows, and move on whenever one becomes familiar. Put every hour AI saves back into producing more of the same. Ask AI before forming a view, and do not check its answers against the world. Become the person everyone asks about AI, so that income and standing depend on knowing first. Switch to a more promising direction whenever the current one gets hard. Measure progress with counts that can only rise.
- *Three years.* In the first he really is ahead. In the second the lead becomes an identity that he cannot afford to drop. In the third the products mature, what took elaborate prompts becomes a default, and people who seemed slow have built customers, software, data and businesses.
- *The motto and the test.* He is given the motto that people who use AI will replace people who do not. The plan fails if he ever asks what advantage he would keep over his self of three years ago, given the same tools and a week to learn them.

**Checked.** Each habit, against published studies.

- *News.* Use moves far more slowly than releases. In mid-2026 generative AI assisted 6.3% of US work hours and 18% of US firms used AI in a business function (St. Louis Fed and US Census Bureau, already on the site).
- *Tools.* Among 5,172 customer-support agents, those with two months in the job and an AI assistant performed as well as those with more than six months and none. Output rose 15% on average; the most experienced gained a little speed and lost a little quality ([Brynjolfsson, Li and Raymond, *Quarterly Journal of Economics*, 2025](https://doi.org/10.1093/qje/qjae044)).
- *Time saved.* An eight-month study of a US technology company of about 200 people found that staff with AI tools worked faster, took on more kinds of task and let work spread into more hours, often unasked ([Ranganathan and Ye, *Harvard Business Review*, 9 February 2026](https://hbr.org/2026/02/ai-doesnt-reduce-work-it-intensifies-it); [UC Berkeley's account](https://vcresearch.berkeley.edu/node/29618)). One firm, research in progress.
- *Judgment.* Among 758 consultants, those using AI on a problem chosen to be beyond the model were 19 percentage points less likely to be right, and their answers were rated more coherent and persuasive even when wrong ([Dell'Acqua and others, *Organization Science*, March 2026](https://doi.org/10.1287/orsc.2025.21838)). Among 52 mostly junior engineers learning a new library, those with an AI assistant scored 50% on a test afterwards against 67% for those working by hand; the gap was widest on debugging. Those who asked the assistant to explain scored 65% or more, and those who delegated scored under 40% ([Anthropic, 29 January 2026](https://www.anthropic.com/research/AI-assistance-coding-skills)). A small trial, tested minutes after the task.
- *Standing.* The average wage premium for AI skills was 62% in 2025, up from 57%, and skills in the most AI-exposed jobs are changing about 2.2 times as fast as in the least exposed ([PwC 2026 Global AI Jobs Barometer](https://www.pwc.com/gx/en/news-room/press-releases/2026/pwc-2026-ai-jobs-barometer.html); [global findings](https://www.pwc.com/gx/en/issues/artificial-intelligence/job-barometer/2026/2026-global-ai-jobs-barometer-global-findings.pdf)). About 39% of employed Americans used generative AI at work in a given week of 2026.
- *Switching.* No study tests this directly. The pressure in the data falls on beginners: employment of 22-to-25-year-olds in the most exposed occupations is 19% behind their peers, while experienced workers show no gap (Stanford Digital Economy Lab, already on the site).
- *Counting.* In a 2025 trial, 16 experienced open-source developers expected AI tools to make them 24% faster, were measured 19% slower, and afterwards believed they had been 20% faster ([METR, 10 July 2025](https://metr.org/blog/2025-07-10-early-2025-ai-experienced-os-dev-study/)). METR now calls that result historical. It believes the tools probably do speed developers up, but found its newer data unreliable because many developers would no longer work without AI, and it repeats that self-reports are unreliable ([METR, 24 February 2026](https://metr.org/blog/2026-02-24-uplift-update/)).
- *Defaults.* By 2025 "prompt engineer" was described as having gone from a job to a task, because the skill had spread and the models could write prompts themselves ([Fast Company, 6 May 2025](https://www.fastcompany.com/91327911/prompt-engineering-going-extinct)).
- *The motto.* It was the title of a 2023 *Harvard Business Review* interview with Karim Lakhani of Harvard Business School ([listing](https://aiinstitute.hbs.edu/ai-wont-replace-humans-but-humans-with-ai-will-replace-humans-without-ai/)). He is also an author of the consultants experiment.
- *Not checked,* because they are the plan's own illustrations: the figures on its dashboard, and its picture of what the people who seemed slow had built by the third year.

**Added by the site.** A question to ask at each habit; the two scoreboards, one of counts that only rise and one of six outcomes that can turn out badly; a note on how long a lead in tools lasts in each scenario; and a reading in four points: the lead is real and then becomes a default, the closing test has evidence behind it, the plan is the site's own advice with the checking and the field removed, and the plan overreaches where it treats habits that are harmless in moderation as fatal.

**Used on the site.** Solution, "What not to do: seven habits that pass for keeping up": each habit in a few sentences, the check, the question, the scoreboards and the reading. The plan is not quoted. Nothing in the block or in this note is advice for any one person.

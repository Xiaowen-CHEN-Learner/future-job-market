# Working with AI

Two posts about how Andrej Karpathy, a co-founder of OpenAI, works with AI agents. Both make the same point: results depend less on the model or on clever prompts than on what is built around the model.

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

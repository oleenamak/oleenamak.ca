---
title: Growth Decision Engine
meta: AI decision engine, benchmarked against a frozen AI competitor
order: 1
---
![A tour of the workbench's UI, walking a synthetic demo project](/assets/writing/growth-decision-engine-tour.gif)

An AI system that reads a company's data, models every growth option as a chain of real numbers, and picks the one that actually wins — then writes a test with its ship/kill rule locked in before any result comes in.

I built it after watching "AI growth" tools do the opposite: read the data, hand back a confident opinion, and stop. No numbers shown, no rule for judging the result, nothing that would change their mind. That isn't a decision. It's a guess with better formatting.

![Three closed tests, each with its learning](/assets/writing/growth-decision-engine-result.jpg)

*The workbench's real interface, rebuilt as a static mockup and filled with made-up data on a project called "Demo," so the tour doesn't expose any client's real work.*

## What it does

- **Models every option as a chain of numbers** — each one sourced and ranged, not a single guess.
- **Simulates the outcome** thousands of times and picks whichever option wins at least 90% of the draws.
- **Finds the crux number** when nothing clears that bar — the one input the decision actually hinges on — instead of forcing a pick.
- **Scores test ideas against a rubric** before they're even eligible for test design: a specific change, a defined population, one real metric, a kill condition.
- **Sizes every test with power math**, not a round number, and locks its ship/kill rule in exact figures before the test runs.

## See it on a demo project

The tour above is a static rebuild of the real workbench's UI — same layout, same CSS, same components — on a project called "Demo," filled with made-up data and labeled synthetic everywhere it appears, so I could show the system end to end without exposing a real client's numbers. The overview tracks one initiative, "20 employers score at least one candidate," against four ideas: three closed and one still running. Two decided tests — a trust check on the scoring itself, and an intro video — both cleared their bar and shipped. A third, a work-sample-led outreach message, missed its target and got dropped in favor of a shorter follow-up. The fourth, "handoff," is still live: the tour clicks into its design to show the whole plan a locked test carries — the hypothesis, the rates it wins or loses at, who's in it, the decision rule, and a live progress read at 51% of the way through.

### Code checks the math, not the other way around

Claude drafts the model and writes the plan in plain language. Code independently computes the real numbers — sample size, evidence weighting, the simulation result — and overwrites anything Claude got wrong. Claude can't improvise a better-sounding number, even when it might be right. That rigidity is the point.

### The decision rule locks before the data arrives

Every test's ship/kill rule is written down in numbers before it runs. No one, including me, reinterprets a borderline result afterward. A genuinely ambiguous result stays ambiguous instead of getting rounded into a win.

### Outside data can't outweigh real data

An industry benchmark is capped at the weight of 10 real observations, then blended with whatever the company actually has. The more real data a company has, the less the outside number matters — automatically, not by someone's judgment call.

## Results: benchmarked against a strong AI competitor

I didn't trust my own read on whether this was any good. So I built a second, frozen AI competitor — same model, same data, same budget, no visibility into my code or rules — and ran both against nine synthetic companies with a planted, known-correct answer. A blind judge scored accuracy and plan quality, across three rounds.

**Round 1 — lost, 6 calls to 0.** The investigation worked, but the readout hid its reasoning, blended evidence by eye instead of by rule, and once called "no test needed" on conclusive data. The competitor always showed its number and always proposed a real test.

**Round 2 — decisions leveled**, after fixing the evidence rule and the readout. Both sides picked the right option on three new worlds. The system still lost on trust — vague answers where a number was expected.

**Round 3**, after making Claude write the plan from code's numbers instead of assembling it from fragments:

<div class="stat-grid">
<div class="stat-card"><div class="stat-num">100%</div><div class="stat-label">Right choice, on worlds neither side had seen before — tied with the competitor</div></div>
<div class="stat-card"><div class="stat-num">↓75%</div><div class="stat-label">Fewer mistakes per answer a human has to catch — 0.1 vs. 0.4</div></div>
<div class="stat-card"><div class="stat-num">$0.21</div><div class="stat-label">Cost per decision, in 2.9 minutes — essentially a wash against $0.22 / 3.1 min</div></div>
</div>

### Full numbers from Round 3

| KPI | System | Competitor |
|---|---|---|
| Decision accuracy (9 unseen worlds) | 100% | 100% |
| Consistency across reruns | 100% | 100% |
| Errors per answer | 0.1 | 0.4 |
| Cost / time per decision | $0.21 / 2.9 min | $0.22 / 3.1 min |
| Plan executability ("runnable Monday," of 2) | 1.1 | 1.8 |

The one real gap: **plan executability.** 1.1 vs. 1.8 means the competitor's test plans are closer to something a person could run unedited, while the system's plans more often carry a mismatched method, an undersized sample, or a missing control group — a named bug in one module, not a vague one.

*This is a synthetic benchmark on nine made-up companies with a planted correct answer — directional, not proof. It hasn't run on a real company's noisy data yet.*

## Why I built it this way

I assumed the hard part was the decision and the plan was just paperwork. The benchmark said otherwise — decisions leveled out fast once the evidence rule was fixed. What's still unsolved is turning a correct decision into a plan someone can run without translating it first. That's next: fix the test-design step, rerun the benchmark, then try it on one real company instead of nine synthetic ones.

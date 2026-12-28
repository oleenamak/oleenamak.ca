---
title: Growth R&D Engine
meta: AI decision engine, benchmarked against a frozen AI competitor
order: 1
specs:
  Who it's for: Growth teams deciding what to test next
  Built with: Claude, Python, SQLite, MCP
  Status: Workbench running; research engine benchmarked, not yet integrated
  Goal: Evaluate more initiatives without sacrificing decision quality
  Validated against: A frozen AI competitor on 9 synthetic companies
  Headline result: About 75% fewer mistakes for a human to catch
highlights:
  - label: Error rate
    value: "0.1"
    compare: vs 0.4 competitor
  - label: Accuracy
    value: 100%
    compare: vs 100% competitor
  - label: Cost / decision
    value: $0.21
    compare: vs $0.22 competitor
  - label: Executability
    value: "1.1"
    compare: vs 1.8 competitor
    behind: true
---
![A tour of the workbench's UI, walking a synthetic demo project](/assets/writing/growth-decision-engine-tour.gif)

## The problem

A growth team deciding what to test needs to answer several questions. Which constraint is holding back the goal? What evidence supports the proposed change? Can the team reach enough people to learn anything before the deadline? What will it do if the result is inconclusive?

I built this system to make those decisions repeatable and traceable. My goal was to increase the number of initiatives a team could evaluate without sacrificing decision quality.

## What I built

A system that models every growth bet as a chain of real numbers, simulates which one actually wins, and writes a test with its pass/fail rule locked in — before the test runs.

#### How it works

Claude does the reading and drafting, Python does the math and applies the rules, and the owner holds every consequential decision. Everything lands in one data layer.

![How the Growth R&D Engine fits together: inputs, AI reasoning, the decision engine and human approval, over one data layer](assets/writing/growth-rd-engine-system.svg)

#### Under the hood

- **Data layer** - SQLite stores company evidence, initiatives, hypotheses, experiments and results. An append-only, hash-chained event log preserves the history of changes and decisions.
- **AI reasoning** - Claude reads source material, identifies opportunities, drafts hypotheses and proposes revisions. A separate grading step evaluates hypotheses against 11 criteria, including mechanism, expected effect and guardrails.
- **Decision engine** - Python calculates experiment sizing, feasibility and decision thresholds. The engine checks whether a test can reach sufficient sample size within the available time and applies the decision rule at predefined review points.
- **Human approval** - MCP tools expose the system to Claude, while a dashboard gives the owner a view of initiatives and experiments. Owners approve launches, confirm decision rules and review learnings. Changes to confirmed parameters require renewed approval.
- **Research engine** - A standalone module models growth drivers, simulates alternatives and ranks potential interventions. I evaluated it against an AI-marketer baseline using synthetic companies. Its lever-selection logic has yet to be integrated into the live workbench.

## Key design decisions
**Deterministic calculations over LLM-generated scores** - I kept statistical calculations and decision thresholds in Python so identical inputs produce reproducible outputs. Claude handles interpretation and drafting. This requires more upfront work to formalize the logic, and the calculations remain only as reliable as their assumptions.

**Structured grading over open-ended critique** - I chose an 11-criterion rubric to make hypothesis quality easier to inspect and revise. The trade-off is that well-structured claims can score well despite weak evidence. In practice, I found that revisions sometimes plateaued when the underlying mechanism lacked support.

**Predefined decision rules over post-test interpretation** - I required owners to confirm success thresholds before launch to reduce the temptation to reinterpret results afterward. This limits flexibility when unexpected outcomes emerge, so the system preserves the option for an inconclusive result and requires approval for changes.

**Human approval over autonomous execution** - I kept launch and closure decisions with the owner because spending resources and interpreting business consequences require contextual judgment. This introduces review time but gives the owner control over consequential actions.

**A standalone research engine before integration** - I developed the driver-modeling engine separately so I could benchmark its recommendations against a frozen baseline. This made experimentation with the decision logic easier, while leaving the live workbench on a simpler grading workflow. The integration decision depends on whether the more complex engine improves decision quality enough to justify its cost.

## Results & validation

**Methodology.** I built a second, frozen AI competitor — same model tier, same data access, same budget, zero visibility into my code or rules — and ran both against nine synthetic companies, each with a planted, known-correct answer. A blind judge (Claude Opus, shown both outputs unlabeled) scored accuracy and plan quality. Three rounds, each testing a real version of the system against worlds it hadn't seen before.

| KPI | What it measures | System | Competitor |
|---|---|---|---|
| Decision accuracy | % correct on 9 unseen worlds | **100%** | 100% |
| Consistency | % identical answer across reruns | **100%** | 100% |
| Error rate | Mistakes per answer a human must catch | **0.1** | 0.4 |
| Cost per decision | $ spent per decision | **$0.21** | $0.22 |
| Time per decision | Minutes to a finished decision | **2.9 min** | 3.1 min |
| Plan executability | Judge score, "runnable Monday" (of 2) | 1.1 | **1.8** |

**What this means:**
- **Fewer mistakes.** 0.1 vs. 0.4 errors per answer is roughly a 75% drop in the number of mistakes a human would have to catch before trusting the output.
- **Cost and speed are a wash.** The added rigor — simulation, rubric checks, locked rules — doesn't cost extra time or money.
- **The real gap is executability.** A 1.1-vs-1.8 score means the competitor's test plans are closer to something a person could run unedited, while the system's plans more often carry a mismatched method, an undersized sample, or a missing control group.

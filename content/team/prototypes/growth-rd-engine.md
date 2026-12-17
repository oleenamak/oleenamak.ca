---
title: Growth R&D Engine
meta: AI agents and experimentation
order: 1
---
![A tour of the engine's dashboard](/assets/writing/dashboard-tour.gif)
An experimentation engine built for decision and learning velocity: agents propose the work, deterministic code validates it, authorizes it and computes it, and humans stay in control of the decisions that matter.

I built it after realizing that the bottleneck in my own work was no longer producing output. It was deciding what to do next and being trusted to do it without checking everything myself. The engine makes the loop visible and auditable: what I expected, what happened, what I can conclude, and what changes next.

## The design

**One loop, every step recorded.** Observe, hypothesize, prioritize, design, authorize, run, evaluate, learn, repeat. Each step leaves a record, so the next hypothesis starts from what the last experiment taught instead of from scratch.

**Proposals are typed and rejected before they reach a human.** Hypotheses, plans and learnings are structured inputs validated by Pydantic. A plan that can't answer its own question fails validation instead of becoming a polished brief.

**Feasibility is deterministic.** Power analysis and sample-size calculations run in tested Python, not in an LLM's reasoning. A design that needs 199 people per group and has 14 is rejected before it wastes anyone's time.

**The plan is locked before data.** Once an experiment is authorized, its preregistration is hashed. Results can't be recorded for an experiment that never ran, and a retried action replays the first result instead of duplicating a side effect.

**Governance is checked at the moment of execution.** Each action is scored on four risks, assigned a tier, and evaluated against policy, envelopes and a spend ledger. The verdict is allow, hold or deny. I approve scope once, not every action.

**Agents are graded against known truth, not agreement.** The demo uses simulated outcomes with known true effects, so the engine's calls can be checked against the answer rather than against whether they match my instincts.

![The engine's architecture](assets/writing/fig2-layers.jpg)

*Seven layers, one data layer underneath, and what runs in the engine today.*

## What it does

- **Proposes and prioritizes** opportunities with a weighted score and a value-of-information check, kept separate from whether an action is safe.
- **Validates designs** for sample size, duration and decision rules, and rejects underpowered tests instead of launching them.
- **Runs the governance loop**: risk tiers, approval envelopes, budgets, expiry and revocation.
- **Executes through a state machine**, with an audit trail for every transition and every action's policy version.
- **Evaluates results** as one of five outcomes: positive, negative, informative neutral, inconclusive or invalid. A neutral result rules effects out; an inconclusive one doesn't; an invalid one says nothing about customers.
- **Learns** by updating beliefs and seeding the next experiment, with subjective confidence labeled as such.

## Try it

The engine is open source and runs locally with a demo dataset, so you can see the whole loop and check its math:

- Repository: [github.com/oleenamak/growth-rd-engine](https://github.com/oleenamak/growth-rd-engine)
- Run the demo: clone, install with uv, and run `make demo`. The dashboard is written to `site/`.
- Tests: 52 passing in about two seconds, with the statistics checked against SciPy and statsmodels.
- Architecture and methods: see `docs/ARCHITECTURE.md` and `docs/METHODS.md` in the repo, including what doesn't hold up, such as the sample-ratio mismatch check being weak at small losses.

The demo uses a fictional product and simulated outcomes. The real experiments I'm running now are separate: a launch feedback test and an X format test, both registered in the engine and both holding until I approve them.

## Why I built it this way

Execution is cheap now. You can ship ten things a day. But if nothing you ship changes your next decision, you're just producing faster. The engine is an attempt to make the learning the product: a system whose unit of value is a validated, decision-relevant learning, and whose autonomy expands only when its reliability has been demonstrated.

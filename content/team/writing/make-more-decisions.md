---
title: Make More Decisions, And Better Decisions
meta: Dec 17, 2026
topic: AI
order: 1
snippet: What does great look like now that good is cheap? As AI raises the bar for execution, the difference between good and great shifts from producing work to deciding what is worth doing. My answer is to build a system that increases decision and learning velocity, and to make more decisions that teach us something.
---

*An operators memo on building an AI engine optimized for decision and learning velocity*


## What does great look like now that good is cheap?

In the past year, I became obsessed with asking people this one question: what does a great operator look like to you? As the bar for “good” has risen and quite literally anyone with a device, sufficient technical literacy and enough curiosity can produce a good-looking project or learn a new domain quickly, how has that changed our mental model of great?

When I ask this question, to no surprise, technical capabilities are rarely mentioned. Instead, people point to attributes of a person: high agency, strong reasoning and judgment, and the ability to solve problems. But still, I wasn't satisfied with the answers. Quite frankly, this just sounds like someone who is good — good and confident enough at what they do that they don't need to be given directions. They've developed strong pattern recognition to make good decisions that produce good results. They're good at their craft and operating within their system.

But many problems are just easier to solve now. Consider the bell curve: as AI raises the baseline for executional output and quality, the middle moves upward. What was once exceptional execution increasingly becomes the expectation.

AI optimists love to say that by automating mundane tasks, people can spend more time doing meaningful work and solving harder problems. I question, though, how many people actually desire to constantly seek out harder, more challenging and ambitious problems to solve. That willingness, perhaps, is the foundation of what sets the trajectory from good to great.

## You should be more ambitious with AI

About 30 days ago, I was a fairly average AI user. I wrote prompts, built skills and used AI for research, first drafts and asset creation. I knew I was barely scratching the surface of what was possible, and I needed to upskill quickly to become truly AI-native.

I'll write a separate article on everything I've learned and built over the past 30 days, but my biggest takeaway from this journey so far is this: **whatever you think is possible with AI, be 100x more ambitious.** More often than not, the ceiling isn't the technology itself, but our own imagination of what we can do with it.

I'll give you a specific example. I originally wanted to build a growth engine that could run campaigns and experiments at scale with dedicated production workflows and agents for each channel. But I thought the scope was too ambitious, so I kept narrowing it down and became fixated on perfecting the campaign brief creation part. I wrote skills, built templates and tried to direct my agent at every step. Yet, I was constantly dissatisfied with the output.

It wasn’t until I was sitting across from the CEO of a \$X company, explaining what I now realize were extremely trivial frustrations with AI, that he said to me directly: *“You need to get out of the way.” *

I've had quite a few of these conversations, sitting across from founders and CEOs and being confronted with how small I was thinking. They were uncomfortable and embarrassing, but I **embraced the suck** of learning something new and not being great at it. So every time I walked away feeling like a failure, I came back to the same questions: What am I not seeing? What do I need to learn? What can I do differently? It's precisely these conversations that forced me to broaden my scope and become more ambitious.

Addy from Anthropic makes a similar point in this [post](https://x.com/addyosmani/status/2128026328871952420). He writes that AI is limited to the ceiling we give it. It’ll only be good for small, simple tasks if you only give it small, simple tasks. His big tip is to not be afraid to give agents more ambitious tasks with clear outcomes, guardrails and a definition of what good and done looks like. Then get out of the way. 

This was the big unlock. Once I stopped obsessing over every step and let go of making every single decision, everything started to flow.

## Aim to increase decision and learning velocity

As an early-stage operator, I've worked closely with founders through product and regulatory crises, business model transitions and company restructures. Across these experiences, I consistently observed something about how they operated: even under immense uncertainty, they consistently made small decisions at a high velocity, gradually building the conviction needed to make bigger, more consequential bets.

Jeff Bezos's one-way and two-way door framework captures this principle well. Most decisions are two-way doors — reversible and therefore should be made quickly. One-way doors, on the other hand, are harder to reverse and warrant more deliberate judgment. The skill lies in knowing which is which and allocating your time and attention accordingly.

The value of increasing decision velocity is that it increases the rate at which you can learn. Every small decision is an opportunity to test an assumption, gather new information and build conviction for your next decision. Over time, these learnings compound.

But as execution becomes increasingly abundant, the bottleneck shifts. When you can run campaigns, ship features and launch experiments at a fraction of the time and cost, what becomes increasingly important is the quality of the thinking behind them. Are you framing the right problems? Are you forming meaningful hypotheses? Are you designing experiments that will actually produce useful insights? This is why Bezos also writes that companies need to optimize for ***high-velocity and high-quality decision making***. 

Spotify's experimentation culture provides a great framework for this. Rather than solely optimizing for win rate, they place a strong emphasis on learning rate, which measures whether an experiment produces valid, decision-ready insights, regardless of whether the hypothesis was proven right.

**The goal isn't necessarily to be right more often, but to get to the right answer faster.** And that requires optimizing for both the velocity and quality of your decisions.

## Architecting a decision and learning engine

I initially built this system to turn my notes, research and personal projects into decisions without having to be the bottleneck for every small thing. But this architecture can be reused into a growth experimentation engine as the two applications share the same underlying framework. 

In my personal life, the unit of work might be a decision about a project or a commitment. In a business, it might be a hypothesis about a customer segment or a decision to allocate budget to a new acquisition channel. The context, permissions and evidence standards differ, but the mechanics are reusable.

At its core, the system is a closed loop:

**Observe → Hypothesize → Prioritize → Design → Authorize → Run → Evaluate → Learn → Repeat**

![Fig 1: the loop](/assets/writing/fig1-loop.jpg)

*Fig 1: the loop. Agents do the work, code makes the calls, I set the bounds.*


I think of the architecture in seven layers, following the journey of a hypothesis from the moment we identify an opportunity to the moment we have enough evidence to make our next decision. This isn't a prescription for which tools you should use. It's a framework for thinking through what needs to exist.

| Layer | What it does | Architectural question |
| --- | --- | --- |
| 1. Context | Makes relevant business knowledge, research and past results available | What do we know? |
| 2. Intelligence | Identifies opportunities, generates hypotheses and prioritizes them | What is worth investigating? |
| 3. Experiment design | Chooses the method, validates feasibility and defines success criteria | How can we reliably answer the question? |
| 4. Governance | Defines risk, permissions and approval boundaries | What is the system authorized to do? |
| 5. Execution | Coordinates and runs approved experiments | How do we reliably get it done? |
| 6. Evaluation and learning | Validates results, updates beliefs and informs the next decision | What did we learn, and what changes? |
| 7. Measurement and feedback | Tracks velocity, quality, reliability and resource efficiency | Is the system getting better? |

![Fig 2: seven layers, one data layer underneath](/assets/writing/fig2-layers.jpg)

*Fig 2: seven layers, one data layer underneath. Adds what runs in the engine today.*


A persistent data layer connects the objectives, hypotheses, decisions, experiments, evidence and learnings underneath all seven. Governance and measurement operate across the whole system: permissions are continuously enforced, and every meaningful action or result can be traced.

### 1/ Context is not the same thing as memory

My personal setup uses Obsidian to store research, Heptabase (a Notion-esque product) for brain dumps and a chief-of-staff agent to process and route incoming information. This works well as a personal knowledge system, but an engine needs more than access to information. It needs to know what has happened, what we’ve learned and what decisions are still outstanding.

This is where a structured database comes in. My current growth engine uses SQLite, with the option to migrate to PostgreSQL through Supabase as the system scales.

Rather than storing everything as standalone documents, the database connects objectives, hypotheses, experiments, results and learnings. When an agent proposes a new experiment, it can reference the evidence from previous experiments instead of starting from scratch.

In a business context, this knowledge base could also draw from product analytics, CRM data, customer research and external market signals. I use tools like Firecrawl and Apify to make gathering information easier, but the real challenge is determining what information is relevant, reliable and useful for making decisions. You want to be able to reconstruct what the system knew when it made a decision, not just read a convincing explanation generated after the fact.

### 2/ Intelligence: deciding what is worth investigating

Once the context layer is established, the intelligence layer turns information into opportunities worth acting on.

The role of the research agent is to identify signals across business performance, customer research, market developments and previous experiment results. It synthesizes these signals against current business objectives, identifies gaps in what we know and proposes hypotheses to investigate.

For example, if our objective is to improve activation and the data shows a significant drop-off during onboarding, the agent might investigate several potential explanations: ineffective messaging, friction in the signup flow or a mismatch between the customers we're acquiring and the product's value proposition.

Each represents a different hypothesis, commercial opportunity and cost of experimentation. The agent submits structured proposals linking each hypothesis to an objective, supporting evidence and a proposed experiment.

But a good experimentation engine shouldn't just generate hypotheses at scale. It should help determine which uncertainties are worth resolving and how to allocate resources accordingly.

In my engine, prioritization combines two mechanisms: **weighted opportunity scoring and value of information (VOI).**

| Dimension | Weight | Question |
| --- | --- | --- |
| Commercial upside | 25% | How much business value could this unlock? |
| Strategic alignment | 20% | Does this advance our current objectives? |
| Learning value | 20% | How much meaningful uncertainty could this resolve? |
| Evidence strength | 15% | What evidence supports this hypothesis? |
| Speed to signal | 10% | How quickly can we learn something useful? |
| Resource efficiency | 10% | What will it cost to find out? |

The agent assigns each dimension a rating from 0–5. Pydantic validates the structured inputs, while deterministic Python code calculates the weighted opportunity score out of 100.

**Opportunity score = Σ (rating ÷ 5 × weight)**

The score places the opportunity into one of four priority bands: prioritize (80+), explore (65–79), strengthen evidence (50–64) or deprioritize (below 50).

To reduce subjectivity, I'd further standardize the scoring rubrics and ground commercial upside in probability-weighted financial scenarios rather than qualitative estimates alone.

I'm particularly interested in **value of information** when making new business bets.

Say I'm considering investing \$20,000 in a new acquisition channel. I estimate a 40% probability of failure, and a \$500 preliminary test has a 75% chance of detecting that failure.

Using a simplified avoided-loss model:

**VOI = (\$20,000 × 40% × 75%) − \$500 = \$5,500**

That test could be worth running even if it generates no immediate revenue. Its value lies in improving a subsequent capital allocation decision. The model is deliberately simplified and doesn't yet account for false positives, missed upside or the cost of delay.

Importantly, I keep opportunity scoring, risk assessment and experiment feasibility separate. An attractive commercial opportunity doesn't necessarily mean it's safe to execute or that we have enough data to test it properly.

The initial weights and assumptions will need to be calibrated against real outcomes. The purpose of quantifying judgment is to make it explicit, challengeable and progressively better, not to eliminate it.

### 3/ Experiment design: can we reliably answer the question?

Once we've identified a promising hypothesis, the next question is how to test it. If AI makes it possible to run ten times more experiments, how do we ensure we're actually learning more, rather than just generating more noise?

Not every question calls for an A/B test. When building a new product or entering a new market, I might not even have enough customers or traffic to run one. The experiment methodology should match the uncertainty I'm trying to resolve.

| Stage | What we're trying to learn | Appropriate evidence |
| --- | --- | --- |
| Discovery | Is this a problem worth solving? | Customer interviews, qualitative patterns and triangulation |
| Validation | Is there real demand or willingness to act? | Smoke tests, deposits and concierge MVPs |
| Optimization | Does this intervention improve an outcome? | Randomized controlled experiments |

For a controlled experiment, the agent proposes a structured design: who we're testing, how users are assigned to groups, what changes between control and treatment, our primary metric, guardrails, baseline, minimum detectable effect and decision criteria. The engine validates the design and calculates the sample requirements before it can move forward.

Say our baseline activation rate is 20%, and we want to detect an improvement to 22% with 80% statistical power and a 5% significance level. We'd need roughly 6,500 users per group, assuming independent observations and equal allocation.

If we only have 200 eligible users per week, that's around 65 weeks of enrollment alone. An agent generating a polished experiment brief doesn't solve the traffic constraint. We might need to test a more substantial intervention or use a different research method.

This is why power analysis and feasibility checks belong in deterministic, tested Python code rather than an LLM's free-form reasoning. Once a feasible experiment is authorized and launched, the preregistered plan is locked. We define what success looks like before we see the results.

The point isn't to make every experiment academically rigorous. It's to be intentional about the quality of evidence we need for the decision we're making.

### 4/ Governance: how an agent knows it can decide

With a feasible design in hand, the next question is whether the system is authorized to act. The governance layer is arguably what makes an agentic system scalable. An agent that needs approval for every action defeats the purpose of autonomous execution. But an agent with unrestricted authority introduces unacceptable business risk.

**The challenge is designing a system that can increase its autonomy without proportionally increasing its risk.**

This becomes particularly important as you move from using AI to produce outputs to giving agents authority to take actions — spending budgets, communicating with customers, changing production environments and making decisions on behalf of the business.

My first version had one rule: anything risky comes to me. It was useless because I never defined what risky meant. The agent asked about everything, and I became the bottleneck again.

The solution was to build a governance layer that separates an agent's ability to recommend an action from its authority to execute it. In my current implementation, each proposed action is assessed across four risk dimensions: reversibility, external exposure, financial commitment and impact. Each dimension is scored from 0–2, and deterministic rules assign the action a risk tier.

| Risk tier | Authority | Example |
| --- | --- | --- |
| T0 — Autonomous | Execute and log | Analyze historical campaign data |
| T1 — Bounded | Operate within approved permissions | Produce campaign variants |
| T2 — Elevated | Scoped authorization or human approval | Launch a paid acquisition test |
| T3 — Material | Human approval required | Change pricing across the customer base |

The scoring is non-compensatory, meaning a material or irreversible risk cannot be offset by low scores in other dimensions. Similarly, a high commercial opportunity score never overrides a governance restriction.

The policy engine evaluates permissions **at the point of execution**, returning one of three verdicts: `ALLOW`, `HOLD` or `DENY`. This matters because permissions, budgets and business conditions can change between when an action is proposed and when it is executed.

One particularly useful mechanism is what I call **approval envelopes**. Rather than approving every individual action, I can authorize an experiment within a defined scope.

For example, an approval envelope for a paid acquisition experiment could specify:

- **Channel:** Meta Ads

- **Budget:** \$500

- **Duration:** 14 days

- **Permitted actions:** Launch approved variants and pause underperforming ads

The engine maintains a spend ledger against the envelope. If \$450 has already been spent, an additional \$75 action would be denied. Envelopes can also expire or be revoked, and permissions are checked again on subsequent execution attempts. My current prototype demonstrates these controls through simulated execution.

![Fig 3: how an agent knows it can act](/assets/writing/fig3-governance.jpg)

*Fig 3: how an agent knows it can act. I approve the scope once, not every action.*


This is essentially Bezos's one-way and two-way door framework translated into software.

**The objective isn't maximum agent autonomy. It's to maximize the return on human judgment by reserving it for the decisions that actually warrant it.**

### 5/ Execution: orchestrating experiments reliably

Once an experiment has been designed and authorized, the execution layer translates the plan into the work required to run it.

Say I'm testing whether a \$20 incentive increases first-purchase conversion. Running that experiment might require creating campaign assets, configuring audience segments in a CRM, setting up treatment and control groups, implementing event tracking and launching the campaign.

For a business, I'd organize that work into modular production workflows rather than ask one agent to do everything:

| Component | Responsibility |
| --- | --- |
| Specialist agents and skills | Produce copy, creative assets, product messaging and other deliverables |
| Channel-specific workflows | Configure lifecycle campaigns, paid ads, landing pages or in-product experiences in their respective tools |
| Deterministic controls | Coordinate workflow states, validate permissions and enforce experimental constraints |

Specialist agents can produce assets that feed into multiple channels, while channel-specific workflows can use their own tooling and production processes. The experimentation framework stays the same.

The challenge is coordinating these workflows reliably. In my current engine, an experiment moves through a defined state machine:

**Proposed → Validated → Authorized → Running → Completed or stopped → Evaluated → Closed**

![Fig 4: code decides how an experiment moves](/assets/writing/fig4-states.jpg)

*Fig 4: code decides how an experiment moves. Every transition is checked and written to an audit trail.*


Code defines which transitions are allowed and records them in an audit trail. For example, an unauthorized action cannot launch, results cannot be recorded for an unlaunched experiment, and a guardrail breach can stop a running experiment.

I also use idempotency keys to prevent a completed action from being repeated when retried. Imagine a campaign launch request times out. You don't want the system to blindly launch the same campaign again.

My current prototype implements these underlying execution controls with simulated experiments. Live integrations with platforms such as Braze and Meta Ads, as well as production-grade retries and rollback, remain extensions of the architecture.

**The architectural principle is to separate how work gets done from the rules governing how it moves through the system.** Agents can have flexibility in solving problems, while code enforces the constraints that make their work reliable.

### 6/ Evaluation and learning: what can we confidently conclude?

Imagine the new onboarding flow produced a 10% increase in activation. Was that improvement caused by the new flow, or could it be random chance, changes in the audience or an issue with how the experiment was run? And even if the improvement is real, is it worth rolling out?

The evaluation layer answers these questions by separating three different assessments.

| Assessment | Question |
| --- | --- |
| Experiment validity | Was the experiment conducted correctly? Can we trust its results? |
| Statistical significance | Is there sufficient evidence of an effect, and how uncertain is the estimate? |
| Commercial significance | Is the estimated effect meaningful enough to act on, given the costs and guardrails? |

My statistical engine checks validity issues such as sample-ratio mismatch (when the actual distribution of users differs unexpectedly from their planned allocation), tracking problems and departures from the stopping rule. For supported two-arm binary-outcome experiments, it calculates absolute and relative lift, confidence intervals, significance and equivalence tests. The analyst agent interprets those results in the context of the business rather than inventing the statistics itself.

The engine distinguishes five outcomes: positive, negative, informative neutral, inconclusive and invalid. An informative neutral result can rule out effects large enough to matter, whereas an inconclusive result hasn't resolved that uncertainty. An invalid result may teach us something about our instrumentation without telling us anything about our customers.

![Fig 5: five outcomes, not two (illustrative numbers)](/assets/writing/fig5-outcomes.jpg)

*Fig 5: five outcomes, not two (illustrative numbers).*


A positive effect doesn't automatically mean ship, and a non-significant result doesn't automatically mean the hypothesis was wrong. What matters is what we can confidently conclude and whether it should change our next decision.

#### Closing the learning loop

Execution is cheap now. You can ship ten things a day. But if nothing you ship changes your next decision, you're just producing faster.

My original learning records borrow four questions from the US Army's After Action Review:

- What did we expect? Written before launch.

- What actually happened?

- Why might there be a gap?

- So what changes?

The third question is particularly easy to get wrong. An explanation for a result is often another hypothesis, not an established fact.

Say a new onboarding email produced a smaller activation lift than expected. Low opens might suggest a distribution problem rather than a weak message. But we would need additional evidence to establish that mechanism. The next experiment could isolate the subject line rather than prematurely rewriting the entire lifecycle sequence.

The system captures the expected versus actual outcome, supporting evidence, what we can reasonably conclude, what remains uncertain and the next action. A validated learning should be traceable to credible evidence, explicit about where it applies and relevant to a decision.

The prototype now includes a belief registry: what we currently believe about our customers or business, what evidence supports or contradicts that belief, and what uncertainty remains. New evidence can inform the next hypothesis. Subjective confidence is useful if labeled as such; it isn't automatically a statistical probability.

That's the difference between accumulating experiment reports and accumulating knowledge.

### 7/ Measuring the engine: decision and learning velocity

I built my original dashboard like GitHub's contribution graph: one square per day, darker for more decisions, split between me and my agents.

I was inspired by Jean-Michel Lemieux's example of engineering throughput rising while incidents per 10,000 pull requests fell. The count on its own proves very little. Volume alongside reliability is much more interesting. As Lauren (@poteto) [points out](https://x.com/poteto/status/2133398629218210138), counting is a signal that tells you where to look.

I've extended this concept in the growth prototype with a database-derived dashboard that makes experimentation and validated learning the primary units of value. The headline is learning velocity, with decision velocity as an enabling metric.

![The engine's dashboard](/assets/writing/dashboard.jpg)

*The dashboard on the demo dataset: simulated outcomes with known true effects.*

![A tour of the engine's dashboard](/assets/writing/dashboard-tour.gif)

*Click the image for a larger view.*

| Dimension | What I want to measure |
| --- | --- |
| Decision velocity | Material decisions resolved per week; median time from decision-ready to resolution |
| Experiment velocity | Time from hypothesis approval to launch; completed experiments |
| Learning velocity | Distinct, validated, decision-relevant learnings per week |
| Learning rate | Valid, informative experiments as a share of completed experiments |
| Decision quality | Pre-outcome quality rubric pass rate |
| Autonomy and reliability | Autonomous resolutions among eligible decisions; material errors and reversals per executed decision |
| Resource efficiency | Cost per validated learning; human time and AI/tool costs |
| Commercial impact | Measured incremental contribution margin, where attribution is credible |

Two rules keep this honest.

First, judge the decision separately from the outcome. A good call can lose and a bad call can win; Annie Duke calls the mistake of conflating them “resulting.” I use the six elements of decision quality from Strategic Decisions Group as a framework: clear framing, real alternatives, good information, explicit tradeoffs, sound reasoning and a committed next step. Score the reasoning before the result exists, and don't let strong scores elsewhere conceal a critical weakness.

Second, small numbers lie. Every rate needs a denominator, a reporting window and enough evidence to support interpretation. A high learning rate isn't inherently good or bad relative to Spotify's; the types of experiments and evidence standards may be completely different.

The dashboard should be diagnostic, not a scoreboard. If decision volume rises but reliability falls, investigate the decision mix and errors. If experiments are consistently inconclusive, revisit design and feasibility. If autonomy rises without evidence of reliability, stop expanding permissions. If learning velocity rises but nothing commercially important changes, revisit what we're choosing to investigate.

I want every aggregate to be traceable to the underlying decisions, experiments and evidence. The visual is the easy part. Defining what deserves to be counted is the harder part.

#### How agents earn autonomy

In my first version, I used repeated agreement with my decisions as a signal that an agent could propose a new rule and earn more freedom. It's a useful starting point for understanding whether an agent has learned my preferences, but agreement isn't correctness. Five agreements in a row tell me very little about how the agent will perform on the next hundred cases.

The current prototype evaluates agents against independent benchmark cases and gates autonomy on demonstrated reliability. In a deployed system, I'd start with recommendations, run in shadow mode and grant bounded execution only when the evidence warrants it.

For predictions with observable outcomes, I want to track calibration: when the agent says something has a 70% chance of happening, how often does it actually happen? Brier scores and calibration curves are useful once enough comparable forecasts have resolved.

Autonomy should be reversible too. If reliability deteriorates or the context changes, the system should be able to reduce an agent's authority. Hard policy constraints remain in place regardless of its performance.

## What great looks like to me now

I started this article by asking what a great operator looks like now that good execution is becoming cheap. If there's one thing I've learned over the past 30 days, it's that becoming AI-native is less about mastering a set of tools and more about fundamentally rethinking how you operate, what problems you're capable of solving and how quickly you can learn.

For me, the opportunity in growth is to move beyond executing campaigns and towards engineering the systems through which businesses discover, validate and *pursue new opportunities.*

That's what great looks like to me now.

**Make more decisions. Learn faster. And keep ambitiously expanding the scope of what you believe you're capable of.**

---

*References and influences:* Jeff Bezos's one-way/two-way doors; Spotify Engineering's “Beyond Winning” and experimentation learning framework; Strategic Decisions Group's Decision Quality framework; Annie Duke's work on resulting; Ron Kohavi's *Trustworthy Online Controlled Experiments*; the US Army's After Action Review; DORA's throughput and stability metrics. These inform the framework rather than serve as universal performance benchmarks.

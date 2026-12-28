---
title: Make more decisions, and better decisions
meta: Dec 17, 2026
category: Article
topic: AI
order: 1
fullOnMobile: true
---

*An operator’s playbook for deciding quickly under uncertainty*

A few weeks ago, I was trying to get an AI agent to write a campaign brief I liked. I made templates, wrote instructions and reviewed the output. When the brief disappointed me, I gave the agent more directions.

I had originally wanted to build a system that could run growth experiments. Somehow I had ended up spending most of my time on the brief. In a conversation with a founder, I described what I was doing. His advice was fairly direct. “You need to get out of the way.”

I kept thinking about that. If I had to make every small decision myself, how much could the system really help me do? Then again, I could imagine an agent launching the wrong experiment much faster than I could.

I started building a growth decision engine to explore that tension. The question I’ve found more useful as I’ve worked on it is this one.

**How do we get to a consequential decision with enough confidence to act, while spending as little time and money as reasonably possible getting there?**

## What should get faster?

Jeff Bezos makes a case for high-velocity, high-quality decisions in his [2016 letter to Amazon shareholders](https://www.aboutamazon.com/news/company-news/2016-letter-to-shareholders). He distinguishes decisions that are easy to reverse from those that are hard to undo. He also suggests that many decisions can be made with roughly 70% of the information you wish you had, provided you’re good at correcting course.

I find the reversibility distinction useful. I wouldn’t treat 70% as a threshold I could calculate. I rarely know how much information I’m missing, much less what fraction of it I have.

Consider two decisions. Should we send a revised onboarding email to a small, randomly selected group of new users? Should we change pricing for every existing customer? Both might take an afternoon to implement. The second can affect trust, contracts and revenue long after we restore the old price.

I’d want a faster process for the first decision. I’d also want to know how quickly we’d notice if the email caused harm and whether we could stop it.

That last part matters. A reversible decision is easier to make quickly when the feedback arrives quickly too. If the effect only shows up in six-month retention, the cost of being wrong may accumulate before we can see it.

My working model is to allocate attention along three dimensions.

- **Cost of a mistake** — What could we lose, including customer trust and the opportunity to do something else?
- **Reversibility** — Can we undo the action, and how much of the consequence would remain?
- **Time to feedback** — How soon will we know enough to correct course?

The goal is to shorten the time between meaningful decisions while keeping the cost of mistakes acceptable. A team can ship more experiments and still learn less if it keeps testing the wrong things or cannot interpret the results.

## Set the quality bar before setting the pace

I’d assess a decision by what we could reasonably know when we made it. A good decision can have a bad outcome. If we judge every decision by its outcome, we’ll sometimes reward lucky guesses and punish sensible risks.

For a consequential decision, I want to see a clear objective, at least one credible alternative, evidence for the assumptions that matter, an understanding of the trade-offs and a commitment to the next action. I also want to know what would change the recommendation. If the answer is “nothing,” we should examine whether the analysis is doing any work.

The amount of process should vary. For a low-cost, reversible choice, give one person the authority to act within a budget and agree on a check-in. For a decision with large, lasting consequences, bring in the people who bear the risk, stress-test the assumptions and document the downside.

If the team has enough evidence and still disagrees, the decision owner can hear the objections, explain the choice and ask everyone to commit to executing it. Reopen the decision when new evidence crosses an agreed threshold. Waiting for unanimous conviction can take longer than the experiment itself.

To find where time is going, record when a question was raised, when it was ready for a decision and when the owner decided. If most of the delay is waiting for approval, clarify decision rights. If the delay is getting reliable data, improve instrumentation or narrow the question. The fix depends on the bottleneck.

## A playbook for making the next decision

Here’s how I’d apply this to a growth team. I’ll use a hypothetical software company throughout. The numbers are illustrative.

The company wants to increase the number of paying customers this quarter. It gets 1,000 eligible signups a week, but only 20% complete the activation event within seven days. The team has six weeks to decide whether to roll out a new onboarding experience.

### 1. Write down the decision and the alternatives

Start by writing the sentence you want someone to be able to finish at the end of the work.

“In six weeks, the growth lead will decide whether to roll out the new onboarding flow, keep the current flow or investigate a different activation bottleneck.”

Name the owner and the deadline. Then write down what happens if the team does nothing. The current flow might be good enough while engineering works on a more important problem. That is a real alternative.

For a decision that needs more than a quick conversation, I use a short brief.

| Question | Example |
|---|---|
| What are we deciding? | Whether to roll out a revised onboarding flow |
| Who owns it? | Growth lead, with product approval |
| By when? | End of week six |
| What is the current alternative? | Keep the existing flow |
| What would make a change worthwhile? | A meaningful activation lift without unacceptable support or refund costs |
| What could change our mind? | Evidence that signups lack product fit or cannot complete a required integration |

If two plausible results would lead to the same action, I’d ask why we’re collecting the information. Sometimes the answer is that we’re trying to make a later decision. Write down that decision and who will make it.

### 2. Find the constraint before proposing a change

A 20% activation rate tells us where to look. It doesn’t tell us why people fail to activate.

Suppose the team has three explanations. People may be confused about the first step, unable to connect a required integration or arriving with little need for the product.

I’d look for evidence that distinguishes these explanations. Where do users stop? Does drop-off concentrate among people who need a particular integration? What do recent non-activating users say when we ask them to walk through their first session?

Keep observations separate from interpretations. “Forty percent of non-activating users reached the integration screen and left” is an observation if the tracking is reliable. “The integration screen is confusing” is a hypothesis.

A useful next step might be five interviews with people who left at that screen, alongside a check of integration error logs. Interviews can help uncover mechanisms; they won’t establish how much a change will lift activation.

If the evidence points to a broken integration, the team may have enough reason to fix the bug immediately. If users can connect successfully but don’t understand why they should, we have a different question to investigate.

### 3. Choose the uncertainty worth resolving

I find it helpful to ask what a piece of research could change about the next decision.

Suppose the team is considering a $20,000 investment in a new channel. A small pilot might help distinguish a viable channel from one that is unlikely to pay back. The pilot’s value comes partly from avoiding a bad investment and partly from recognizing a good one sooner.

A simple way to think about this is the expected value of information. Compare the expected value of the best action after seeing the evidence with the value of the best action available now. Then subtract the cost of obtaining the evidence, including delay where relevant.

For a rough illustration, suppose investing yields $20,000 in net value if the channel works and loses $10,000 if it fails. With an assumed 40% chance of success, the expected value of investing now is $2,000.

Imagine a pilot that signals positive 75% of the time when the channel works and 20% of the time when it fails. Under those assumptions, investing after a positive signal and declining after a negative one gives an expected value of $4,800 before the pilot cost. The information is worth $2,800 relative to investing immediately. If the pilot costs $500, its net value is $2,300 before accounting for delay.

Those inputs are hypothetical. I wouldn’t ask a team to invent precise probabilities to fill in a spreadsheet. I’d vary the assumptions and see whether the pilot still looks worthwhile. If a small change reverses the recommendation, finding better evidence about that assumption may be the next task.

For smaller decisions, a short comparison of cost, plausible upside, reversibility and what we could learn is often enough. Save the detailed model for choices where it could change the allocation of meaningful resources.

### 4. Match the method to the question

Different questions call for different evidence.

| Question | Useful first method | What it can tell us |
|---|---|---|
| Where are users getting stuck? | Funnel analysis, session review, interviews | Where to investigate and which explanations are plausible |
| Will anyone pay for this new offer? | Concierge pilot, paid commitment or clearly labeled demand test | Whether a defined audience takes a meaningful action |
| Does the new flow increase activation? | Randomized controlled experiment, if traffic permits | The effect of the flow on the measured outcome |
| Is the lift large enough to roll out? | Effect estimate, uncertainty and unit economics | Whether the likely benefit justifies the cost and risk |

For our onboarding example, suppose the team wants to detect an increase from 20% to 22%. A conventional fixed-horizon, two-sided test with 80% power and a 5% significance level would need roughly 6,500 users per group under standard independent-observation assumptions.

At 1,000 eligible users per week, enrolling 13,000 people would take about 13 weeks, plus time for the final users’ outcomes to mature. The six-week decision deadline makes that design impractical.

The team could test a larger change if there is a credible reason to expect a larger effect, use the available time for diagnosis or accept that the result may be inconclusive. I wouldn’t change the expected effect just to make the sample size fit.

### 5. Define the decision rule before launch

Say the team has evidence that users understand the product but struggle to complete the first setup step. It proposes a guided setup flow. Before launch, I’d write down the following.

- **Population and assignment** — New eligible signups, randomized equally between the existing and guided flows.
- **Primary metric** — Share completing the defined activation event within seven days of assignment.
- **Worthwhile effect** — An absolute lift of at least 2 percentage points, based on a rough estimate of downstream value and implementation cost.
- **Guardrails** — Support contacts and refunds, with tolerable increases and a plan for handling uncertain or delayed measurements.
- **Review plan** — A fixed sample and analysis date, with separate safety monitoring. Any interim efficacy decisions need a method designed for repeated looks.
- **Actions** — Specify what evidence would support rollout, rejection or further investigation. Assign an owner to resolve exceptions.

Suppose the team chooses a fixed horizon of 2,000 users per group to investigate a larger expected effect. At the stated traffic rate, recruitment takes about four weeks and the last seven-day outcomes mature in roughly week five. This fits the deadline, but it is not a well-powered design for detecting a 2-point lift. The team should record that limitation before approving the plan.

For illustration, the team might agree to consider rollout if the estimated lift is at least 2 points, the confidence interval excludes zero, the data checks pass and the guardrails are acceptable. This rule does not establish that the true lift exceeds 2 points. If the cost of a mistaken rollout is high, I’d choose a more demanding rule and size the study for that rule.

For a cheap, reversible change, a staged rollout with monitoring may be reasonable. For an expensive or hard-to-reverse change, I’d want stronger evidence and explicit downside analysis.

### 6. Interpret the result and make the next decision

Imagine the control activates 400 of 2,000 users and the treatment activates 480 of 2,000. That is 20% versus 24%, a 4-point absolute lift or a 20% relative lift. A simple approximate 95% confidence interval for the absolute difference is 1.4 to 6.6 points.

The point estimate clears the proposed commercial bar and the interval excludes zero. Before acting, check assignment balance, event tracking, outcome maturity and guardrails. If those checks pass, the result supports the agreed rollout decision while leaving uncertainty about the effect’s exact size.

Now translate the estimate into economics. If 1,000 users are eligible each week and each incremental activation is worth an assumed $50 in incremental contribution, a 4-point lift implies about $2,000 in weekly contribution before incremental operating costs. At eight weeks of sustained effect, that is $16,000 before a $3,000 one-time implementation cost.

The $50 is an assumption. Activation is a proxy, and users induced to activate may have different retention from existing activated users. I’d check downstream conversion and retention before treating that estimate as realized value.

If the interval instead ran from −2 to +5 points, we would still be uncertain about both harm and worthwhile benefit. The next decision might be to collect more evidence, redesign the intervention or stop because another test would cost too much. Record which choice we made and why.

### 7. Keep the learning attached to the decision

After the review, I’d record five things.

1. What did we expect, and on what evidence?
2. What happened, including uncertainty and guardrail results?
3. What can we conclude, and for which population?
4. What remains a hypothesis about the mechanism?
5. What did we decide, who owns the next step and when will we revisit it?

For the onboarding test, we might conclude that the guided flow increased seven-day activation among eligible signups. We cannot conclude from that alone that confusion was the original cause of drop-off or that retention improved.

This distinction makes the record useful later. Someone considering a similar change can see what we actually learned and which assumptions still need testing.

## What I would automate

The playbook works in a shared document. I built the growth decision workbench to explore which parts could become faster and more reliable in software.

Claude reads sources, proposes hypotheses and helps revise them. Python handles sample sizing, feasibility checks and decision thresholds. SQLite stores evidence, plans, revisions and results. The owner confirms the plan and approves consequential actions. A dashboard and an MCP interface expose the workflow.

I kept calculations in code so I could inspect and test them. The choice doesn’t make the assumptions correct. In one documented scenario, the statistical rule can incorrectly recommend shipping about 30% of the time when the worthwhile gain is near zero. That rule needs correction and validation before I would rely on it for those decisions.

I also tried an 11-criterion hypothesis rubric. Some revisions plateaued because the claim lacked evidence for its mechanism. More rounds of editing couldn’t fix that. A useful improvement would be to route those claims back to research and stop revising them until new evidence arrives.

A separate research engine models growth drivers and ranks interventions. On a small synthetic benchmark it selected the intended lever in 8 of 9 cases, while scoring below the AI-marketer baseline on plan runnability. Its lever-selection logic is not yet integrated into the workbench. I want to test it on fresh cases before deciding whether the added complexity earns its place.

## How to tell if the process is getting better

Spotify describes a distinction between winning experiments and producing valid learning. In its [account of experimentation and LLM evaluations](https://engineering.atspotify.com/2026/5/better-experiments-with-llm-evals-a-funnel-not-a-fork), it reports that many experiments produce useful learning without shipping a positive result.

I’d track three things together.

- **Velocity** — Time from a decision being framed to resolution, and the number of material decisions resolved per period.
- **Quality** — Whether plans were feasible, evidence was valid, and results supported the action taken. Review decision quality before outcomes are known where possible.
- **Cost** — Human review time, experiment spend and AI costs per useful learning. Track business impact separately when attribution is credible.

If decisions get faster while invalid tests or costly reversals increase, I’d investigate the process before expanding automation. If learning is reliable but reviews take days, I’d look for repeated low-risk approvals that could be bounded in advance.

I haven’t yet established that my workbench improves business results or saves an operator time. My next step is to compare the live workflow with an operator’s current process on matched tasks, including the time and revisions needed to reach an approved plan.

For now, the most useful habit I’ve taken from building it is to ask, before starting the next piece of work, what decision it could change. Sometimes that gets me to a calculation. Sometimes it sends me back to a customer. And sometimes it tells me I can stop polishing the brief and make the call.

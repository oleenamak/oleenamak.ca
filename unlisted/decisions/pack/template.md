# Decision engine: database template

One row per item. Create these fields in Notion, Airtable, Heptabase, or a Markdown table.

| Field | Type | Values |
| --- | --- | --- |
| Name | title | the item, in the owner's words |
| Status | select | Captured, Agent on it, Needs you, Waiting on others, Done, Killed, Expired |
| Kind | select | Task, Decision, Idea, Project |
| Area | select | your areas, e.g. Growth, Content, R&D, Life admin |
| Flags | multi-select | money, outside eyes, can't undo, speaks as me, my login or hands |
| Owner | select | each agent, plus the owner |
| Next action | text | one concrete step and who does it |
| Yes does | text | the exact action a Yes triggers |
| Agent's call | text | what the agent would pick |
| If no answer | text | the default when the owner stays silent |
| Due | date | |
| Asked | date | |
| Answer | select | Yes, Not now, No, Option A, Option B (owner only) |
| Result | text | what was done, with a link |
| Learning | text | what it taught, and what to do next |
| Source | text | where the item came from |

## Views

1. **Needs you**: Status = Needs you, sorted by Due. The only view the owner checks.
2. **Agents on it**: Status = Agent on it.
3. **Ideas**: Kind = Idea.
4. **Done**: Status = Done, newest first. Check every row has a Learning.

## Dashboard numbers

- Decisions made (owner + agents), and the share that never needed the owner.
- Shipped (Done).
- Learning to next action: Done items with both a Learning and a dated Next action, divided by all Done items.
- Agent's call matched the owner: matches divided by answers.

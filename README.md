# Case Assistant prototype

A working React version of the Case Assistant, an AI Assistant inside a customer-support tool. It proposes a plan for a player's case, and the agent checks it, accepts it and runs it.

**[Open the live prototype](https://stelakichukova.github.io/case-assistant-prototype/)** · [Read the case study](https://stelakichukova.github.io/portfolio/support-platform.html)

All players, cases and data are fictional. Screens are recreated and simplified to protect confidential information.

## What you can try

| Case | What it shows |
|---|---|
| CASE-101 · Missing bonus | Every step is automatic, so the agent can **Accept & run** the plan. |
| CASE-102 · Missing VIP bonus | Some steps need a person, so there is no run button. The agent follows the plan manually. |
| CASE-103 · Disputed card deposit | A case type the assistant doesn't cover yet. |
| CASE-104 · Missing cashback | A step fails while the plan runs. The assistant stops, and the remaining steps become manual. |

A switch at the top shows **"What I'd add next"**: ideas I'd explore after launch, marked with a dashed "Next" outline. They include a confidence line, editing the bonus amount and the reply within safe limits, rejecting a plan with a reason, and a playbook link for case types it doesn't cover.

## How it's built

- **React 18** with **Vite**, plain JavaScript and CSS, no UI library.
- **GitHub Actions** builds the app and publishes it to **GitHub Pages** on every change (`.github/workflows/deploy.yml`).
- Built with AI tools (Claude), from my design and the earlier HTML prototype.

```
src/
  data/cases.js              the four fictional cases: player, transactions, summary, plan steps
  state/assistantReducer.js  every state change in one place (phases: loading → plan → running → done)
  state/useCaseAssistant.js  timers for the analysis, each running step and the "Copied" label
  lib/format.js              small helpers: euro amounts, {AMT} placeholders, can the plan run on its own
  components/
    CaseTool.jsx             the external case tool where the agent opens the Case Assistant
    SupportConsole.jsx       the Support Console layout
    PlayerHeader.jsx         player header with "More details"
    Widgets.jsx              category, transactions and bonuses (updated after the plan runs)
    CaseAssistant.jsx        the side panel: header, scrolling content, feedback
    AssistantStates.jsx      the loading state and the "not covered yet" state
    PlanView.jsx             summary, key artifacts, plan, sources, Accept & run, reject
    PlanStep.jsx             one plan step, with amount and reply editing
    FeedbackPopover.jsx      "Provide feedback" with thumbs, reason chips and comment
  App.jsx                    page layout and the "As shipped" / "What I'd add next" switch
```

### Design decisions reflected in the code

- **Evidence before action.** The summary and key artifacts come first, then the plan, then sources, and only then the action.
- **Automatic only when safe.** `canRunAutomatically` shows **Accept & run** only if every step is automatic. Otherwise the plan is a checklist for the agent.
- **Failure is explicit.** If a step fails, the plan stops there, and that step and the ones after it are marked manual with clear next steps.
- **Edits stay within limits.** The bonus amount can't go above the promotion maximum, and the steps themselves can't be changed.

## Run it on your computer

```bash
npm install
npm run dev
```

Then open the address it prints. `npm run build` creates the static site in `dist/`.

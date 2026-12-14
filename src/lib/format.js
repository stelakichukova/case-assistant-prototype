// Small helpers used across the app.

// €10 → "€10", €12.5 → "€12.50"
export const euro = (n) => '€' + (Number.isInteger(n) ? n : n.toFixed(2));

// Replaces {AMT} in a text with the current bonus amount.
export const withAmount = (text, amount) => text.replace(/\{AMT\}/g, euro(amount));

// The plan can run on its own only if every step is automatic.
export const canRunAutomatically = (caseData) => caseData.steps.every((s) => s.automatic);

// The reply shown in the plan: the agent's edited text, or the template with the amount filled in.
export const replyFor = (step, state) => (state.reply != null ? state.reply : withAmount(step.reply, state.amount));

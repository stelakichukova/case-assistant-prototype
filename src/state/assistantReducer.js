// All state changes of the prototype happen here, in one place.
//
// The Case Assistant moves through these phases:
//   loading  → the assistant is analysing the case
//   plan     → summary and proposed plan are shown, the agent decides
//   running  → the plan runs step by step after "Accept & run"
//   done     → finished, or stopped because a step failed
//   notCovered → the case type isn't supported yet

import { CASES } from '../data/cases';
import { euro, withAmount } from '../lib/format';

export const LOAD_TIME = 2200; // ms the analysis takes
export const STEP_TIME = 850; // ms each step takes when the plan runs
export const COPIED_TIME = 1800; // ms the "Copied" label stays

// Fresh state for one case, every time the Case Assistant is opened.
export function caseState(caseId) {
  return {
    phase: 'loading',
    headerOpen: false,
    artifactsOpen: true,
    sourcesOpen: false,
    stepStatus: {}, // index → 'running' | 'done' | 'failed' | 'manual'
    runningStep: null,
    failedAt: null,
    resolved: false,
    copiedStep: null,
    // "What I'd add next" edits
    amount: CASES[caseId].amount || 0,
    editingAmount: false,
    amountError: '',
    reply: null, // null = the template, otherwise the agent's own text
    editingReply: false,
    rejecting: false,
    rejectedReason: null,
    // feedback
    feedbackOpen: false,
    feedbackRating: null, // 'up' | 'down'
    feedbackReasons: [],
    feedbackText: '',
    feedbackSent: false,
  };
}

export const initialState = {
  mode: 'shipped', // 'shipped' | 'next'
  screen: 'caseTool', // 'caseTool' | 'console'
  caseId: 'CASE-101',
  ...caseState('CASE-101'),
};

// Undo every "What I'd add next" edit.
const withoutEdits = (state) => ({
  ...state,
  amount: CASES[state.caseId].amount || 0,
  editingAmount: false,
  amountError: '',
  reply: null,
  editingReply: false,
  rejecting: false,
  rejectedReason: null,
});

export function assistantReducer(state, action) {
  const c = CASES[state.caseId];

  switch (action.type) {
    // ---- screens ----
    case 'selectCase':
      return { ...state, caseId: action.caseId };
    case 'openAssistant':
      return { ...state, screen: 'console', ...caseState(state.caseId) };
    case 'analysisFinished':
      return { ...state, phase: c.notCovered ? 'notCovered' : 'plan' };
    case 'backToCaseTool':
      return { ...state, screen: 'caseTool' };

    // ---- "As shipped" / "What I'd add next" ----
    case 'setMode': {
      const next = { ...state, mode: action.mode };
      if (state.screen !== 'console') return next;
      if (['loading', 'plan', 'notCovered'].includes(state.phase)) {
        return action.mode === 'shipped' ? withoutEdits(next) : next;
      }
      // While running or after it finished, start the case again (feedback stays sent).
      return {
        ...next,
        ...caseState(state.caseId),
        feedbackSent: state.feedbackSent,
        phase: c.notCovered ? 'notCovered' : 'plan',
      };
    }

    // ---- expandable sections ----
    case 'toggle':
      return { ...state, [action.key]: !state[action.key] };

    // ---- running the plan ----
    case 'acceptAndRun':
      return { ...state, phase: 'running', runningStep: 0, stepStatus: { 0: 'running' } };
    case 'stepFinished': {
      const i = state.runningStep;
      const step = c.steps[i];
      if (step.fails) {
        // Stop here: this step failed, and every step after it becomes manual.
        const stepStatus = { ...state.stepStatus, [i]: 'failed' };
        c.steps.forEach((_, j) => { if (j > i) stepStatus[j] = 'manual'; });
        return { ...state, phase: 'done', runningStep: null, failedAt: i, stepStatus };
      }
      const stepStatus = { ...state.stepStatus, [i]: 'done' };
      if (i === c.steps.length - 1) {
        return { ...state, phase: 'done', runningStep: null, resolved: true, stepStatus };
      }
      return { ...state, runningStep: i + 1, stepStatus: { ...stepStatus, [i + 1]: 'running' } };
    }

    // ---- copy the reply ----
    case 'copied':
      return { ...state, copiedStep: action.index };
    case 'copyLabelReset':
      return { ...state, copiedStep: null };

    // ---- edit the bonus amount ("What I'd add next") ----
    case 'editAmount':
      return { ...state, editingAmount: true, amountError: '' };
    case 'cancelAmount':
      return { ...state, editingAmount: false, amountError: '' };
    case 'saveAmount': {
      const value = parseFloat(action.value);
      if (!(value > 0)) return { ...state, amountError: 'Enter an amount above €0.' };
      if (value > c.maxAmount) return { ...state, amountError: `The promotion allows up to ${euro(c.maxAmount)}.` };
      const amount = Math.round(value * 100) / 100;
      // If the agent already edited the reply, update the amount inside it too.
      const reply = state.reply != null ? state.reply.split(euro(state.amount)).join(euro(amount)) : null;
      return { ...state, amount, reply, editingAmount: false, amountError: '' };
    }

    // ---- edit the reply ("What I'd add next") ----
    case 'editReply':
      return { ...state, editingReply: true };
    case 'cancelReply':
      return { ...state, editingReply: false };
    case 'saveReply': {
      const template = withAmount(c.steps.find((s) => s.reply).reply, state.amount);
      const text = action.text.trim();
      return { ...state, reply: text && text !== template ? text : null, editingReply: false };
    }
    case 'resetPlan':
      return withoutEdits(state);

    // ---- reject the plan ("What I'd add next") ----
    case 'startReject':
      return { ...state, rejecting: true };
    case 'cancelReject':
      return { ...state, rejecting: false };
    case 'confirmReject':
      return { ...state, rejecting: false, rejectedReason: action.reason };

    // ---- feedback ----
    case 'openFeedback':
      return { ...state, feedbackOpen: true };
    case 'closeFeedback':
      return { ...state, feedbackOpen: false };
    case 'cancelFeedback':
      return { ...state, feedbackOpen: false, feedbackRating: null, feedbackReasons: [], feedbackText: '' };
    case 'rateFeedback':
      return { ...state, feedbackRating: action.rating, feedbackReasons: action.rating === 'up' ? [] : state.feedbackReasons };
    case 'toggleFeedbackReason': {
      const has = state.feedbackReasons.includes(action.reason);
      return {
        ...state,
        feedbackReasons: has ? state.feedbackReasons.filter((r) => r !== action.reason) : [...state.feedbackReasons, action.reason],
      };
    }
    case 'feedbackText':
      return { ...state, feedbackText: action.text };
    case 'submitFeedback':
      return { ...state, feedbackOpen: false, feedbackSent: true };

    default:
      return state;
  }
}

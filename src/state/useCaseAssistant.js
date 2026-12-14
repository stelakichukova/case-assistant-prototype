// Connects the reducer to time: the analysis, each running step and the "Copied" label
// finish after a short delay. When the phase changes (for example the agent switches
// mode while the plan runs), React cancels the pending timer automatically.

import { useEffect, useReducer } from 'react';
import { assistantReducer, initialState, LOAD_TIME, STEP_TIME, COPIED_TIME } from './assistantReducer';

const after = (ms, fn) => {
  const id = setTimeout(fn, ms);
  return () => clearTimeout(id);
};

export function useCaseAssistant() {
  const [state, dispatch] = useReducer(assistantReducer, initialState);
  const { screen, phase, runningStep, copiedStep } = state;

  // Analysing the case
  useEffect(() => {
    if (screen === 'console' && phase === 'loading') return after(LOAD_TIME, () => dispatch({ type: 'analysisFinished' }));
  }, [screen, phase]);

  // Running the plan, one step at a time
  useEffect(() => {
    if (screen === 'console' && phase === 'running' && runningStep != null) return after(STEP_TIME, () => dispatch({ type: 'stepFinished' }));
  }, [screen, phase, runningStep]);

  // "Copied" goes back to "Copy text"
  useEffect(() => {
    if (copiedStep != null) return after(COPIED_TIME, () => dispatch({ type: 'copyLabelReset' }));
  }, [copiedStep]);

  return [state, dispatch];
}

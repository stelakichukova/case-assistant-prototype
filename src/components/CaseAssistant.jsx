import { useEffect, useRef } from 'react';
import { Spark } from './icons';
import { Loading, NotCovered } from './AssistantStates';
import PlanView from './PlanView';
import FeedbackPopover from './FeedbackPopover';

// The Case Assistant side panel. Its content scrolls inside the panel,
// so the page height stays the same however long the plan is.
export default function CaseAssistant({ caseId, caseData, state, dispatch }) {
  const body = useRef(null);
  const result = useRef(null);
  const { phase, rejectedReason } = state;

  // When the plan finishes, fails or is rejected, bring the message into view.
  useEffect(() => {
    if ((phase === 'done' || rejectedReason) && body.current && result.current) {
      body.current.scrollTo({ top: Math.max(0, result.current.offsetTop - body.current.offsetTop - 12), behavior: 'smooth' });
    }
  }, [phase, rejectedReason]);

  const showFeedback = phase !== 'loading' && phase !== 'notCovered';

  return (
    <aside className="ca" aria-label="Case Assistant">
      <div className="ca-h">
        <span className="ca-ic"><Spark /></span>
        <div><b>Case Assistant</b><small>Case #{caseId} · {phase === 'loading' ? 'analysing…' : 'analysed just now'}</small></div>
        <span className="ai">AI</span>
      </div>

      <div className="ca-b" ref={body} aria-live="polite">
        {phase === 'loading' && <Loading />}
        {phase === 'notCovered' && <NotCovered caseData={caseData} mode={state.mode} />}
        {['plan', 'running', 'done'].includes(phase) && (
          <PlanView caseData={caseData} state={state} dispatch={dispatch} resultRef={result} />
        )}
      </div>

      {showFeedback && (
        <div className="ca-f">
          {state.feedbackSent
            ? <span className="fbdone">✓ Thank you for your feedback</span>
            : <button className="fbbtn" type="button" onClick={() => dispatch({ type: 'openFeedback' })}>Provide feedback</button>}
        </div>
      )}
      {state.feedbackOpen && <FeedbackPopover state={state} dispatch={dispatch} />}
    </aside>
  );
}

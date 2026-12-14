import { useState } from 'react';
import { REJECT_REASONS } from '../data/cases';
import { canRunAutomatically, withAmount } from '../lib/format';
import Collapsible from './Collapsible';
import PlanStep from './PlanStep';
import RichText from './RichText';

// Summary, key artifacts, the proposed plan, sources and the action.
// Order matters: evidence first, then the plan, then the decision.
export default function PlanView({ caseData: c, state, dispatch, resultRef }) {
  const next = state.mode === 'next';
  const automatic = canRunAutomatically(c);
  const deciding = state.phase === 'plan' && !state.rejectedReason;
  const editable = next && deciding && automatic; // plans with manual steps can't be edited
  const edited = next && (state.amount !== c.amount || state.reply != null);

  return (
    <>
      <div ref={resultRef}>
        {state.phase === 'done' && (state.failedAt != null ? (
          <div className="info fade"><span>ⓘ</span><span>Plan stopped at step {state.failedAt + 1}. Steps {state.failedAt + 1}–{c.steps.length} are now manual: {c.afterFailure}</span></div>
        ) : (
          <div className="ok-msg fade"><b>✓ Plan executed</b>{withAmount(c.doneMessage, state.amount)}</div>
        ))}
        {state.rejectedReason && (
          <div className="info fade"><span>ⓘ</span><span><b>Plan rejected.</b> Your reason (“{state.rejectedReason}”) was sent as feedback. Resolve the case using the widgets.</span></div>
        )}
      </div>

      <p className="lab">Case summary</p>
      <p style={{ margin: 0 }}><RichText text={c.summary} /></p>
      {next && <div className="nx conf"><b>{c.confidence.label}.</b> {c.confidence.reason}</div>}

      <Collapsible title="Key artifacts" count={c.artifacts.length} open={state.artifactsOpen} onToggle={() => dispatch({ type: 'toggle', key: 'artifactsOpen' })}>
        <ul>{c.artifacts.map((a) => <li key={a}><RichText text={a} /></li>)}</ul>
      </Collapsible>

      <div className="plan">
        <p className="lab planhead">
          Proposed plan <small>{c.steps.length} steps · ~{c.steps.length} min</small>
          {edited && (
            <span className="edited nx">
              Edited by you
              {state.phase === 'plan' && <> · <button type="button" className="lnkmini" onClick={() => dispatch({ type: 'resetPlan' })}>Reset</button></>}
            </span>
          )}
        </p>
        <ol>
          {c.steps.map((s, i) => (
            <PlanStep key={i} step={s} index={i} caseData={c} state={state} dispatch={dispatch} editable={editable} />
          ))}
        </ol>
      </div>

      <Collapsible title="Sources" count={c.sources.length} open={state.sourcesOpen} onToggle={() => dispatch({ type: 'toggle', key: 'sourcesOpen' })}>
        <ul>{c.sources.map((s) => <li key={s}>{s}</li>)}</ul>
      </Collapsible>

      {deciding && (automatic ? (
        <>
          <div className="info"><span>ⓘ</span><span>All steps run automatically once you accept the plan. Every action is logged to Audit Notes.</span></div>
          <button className="run" type="button" disabled={state.editingAmount || state.editingReply} onClick={() => dispatch({ type: 'acceptAndRun' })}>
            ▶ ACCEPT &amp; RUN
          </button>
        </>
      ) : (
        <div className="info"><span>ⓘ</span><span>This plan includes manual steps, so it can’t run automatically. Please follow the steps yourself and copy the proposed reply.</span></div>
      ))}

      {deciding && next && (state.rejecting
        ? <RejectForm dispatch={dispatch} />
        : (
          <div style={{ textAlign: 'center', marginTop: 10 }}>
            <button className="lnk nx" type="button" style={{ padding: '4px 10px' }} onClick={() => dispatch({ type: 'startReject' })}>Reject plan</button>
          </div>
        ))}
    </>
  );
}

function RejectForm({ dispatch }) {
  const [reason, setReason] = useState(null);
  return (
    <div className="nx rjx fade">
      <p className="lab">Why are you rejecting the plan?</p>
      {REJECT_REASONS.map((r) => (
        <label key={r}><input type="radio" name="rj" value={r} checked={reason === r} onChange={() => setReason(r)} /> {r}</label>
      ))}
      <div style={{ marginTop: 6, display: 'flex', gap: 6 }}>
        <button className="sbtn pri" type="button" disabled={!reason} onClick={() => dispatch({ type: 'confirmReject', reason })}>Reject plan</button>
        <button className="sbtn" type="button" onClick={() => dispatch({ type: 'cancelReject' })}>Cancel</button>
      </div>
    </div>
  );
}

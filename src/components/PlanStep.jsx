import { useEffect, useRef, useState } from 'react';
import { euro, withAmount, replyFor } from '../lib/format';

const stepClass = { running: 'busy', done: 'done', failed: 'fail', manual: 'man' };

// One step of the proposed plan. The number turns into a loader while the step runs,
// then into a check mark. Bonus and reply steps can be edited in "What I'd add next".
export default function PlanStep({ step, index, caseData, state, dispatch, editable }) {
  const status = state.stepStatus[index];

  return (
    <li className={stepClass[status] || ''}>
      <b>{withAmount(step.title, state.amount)}</b>
      <p>{step.detail}</p>

      {step.isBonus && editable && !state.editingAmount && (
        <span className="stepact nx">
          <button className="mini" type="button" onClick={() => dispatch({ type: 'editAmount' })}>✎ Edit amount</button>
        </span>
      )}
      {step.isBonus && editable && state.editingAmount && (
        <AmountEditor amount={state.amount} max={caseData.maxAmount} error={state.amountError} dispatch={dispatch} />
      )}

      {step.reply && (editable && state.editingReply
        ? <ReplyEditor text={replyFor(step, state)} dispatch={dispatch} />
        : <Reply step={step} index={index} state={state} dispatch={dispatch} editable={editable} />)}

      {status === 'failed' && (
        <div className="err">{step.failMessage} The Case Assistant stopped here, so this step and the ones after it are now manual.</div>
      )}
    </li>
  );
}

function Reply({ step, index, state, dispatch, editable }) {
  const text = replyFor(step, state);
  const copy = async () => {
    try { await navigator.clipboard.writeText(text); } catch { /* clipboard not available */ }
    dispatch({ type: 'copied', index });
  };
  return (
    <>
      <div className="reply">{text}</div>
      <div className="replyact">
        <button className="copy" type="button" onClick={copy}>{state.copiedStep === index ? 'Copied' : '⧉ Copy text'}</button>
        {editable && !state.editingAmount && (
          <button className="copy nx" type="button" onClick={() => dispatch({ type: 'editReply' })}>✎ Edit reply</button>
        )}
        {state.mode === 'next' && state.reply != null && <span className="fine" style={{ margin: 0 }}>Edited by you</span>}
      </div>
    </>
  );
}

function AmountEditor({ amount, max, error, dispatch }) {
  const [draft, setDraft] = useState(String(amount));
  const input = useRef(null);
  useEffect(() => { input.current.focus(); input.current.select(); }, []);
  return (
    <div className="amt nx">
      <label htmlFor="amtIn">Bonus amount</label>
      <div className="amtrow">
        <span className="cur">€</span>
        <input id="amtIn" ref={input} type="number" min="1" step="1" value={draft} onChange={(e) => setDraft(e.target.value)} />
        <button className="sbtn" type="button" onClick={() => dispatch({ type: 'cancelAmount' })}>Cancel</button>
        <button className="sbtn pri" type="button" onClick={() => dispatch({ type: 'saveAmount', value: draft })}>Save</button>
      </div>
      <p className="fine" style={{ margin: '4px 0 0' }}>{error || `Promotion maximum ${euro(max)}.`}</p>
    </div>
  );
}

function ReplyEditor({ text, dispatch }) {
  const [draft, setDraft] = useState(text);
  const area = useRef(null);
  useEffect(() => { area.current.focus(); }, []);
  return (
    <div className="nx" style={{ padding: '8px 10px', marginTop: 6 }}>
      <label className="fbl" htmlFor="replyIn">Reply to the player</label>
      <textarea id="replyIn" ref={area} className="replyin" rows={6} value={draft} onChange={(e) => setDraft(e.target.value)} />
      <div className="amtrow" style={{ justifyContent: 'flex-end' }}>
        <button className="sbtn" type="button" onClick={() => dispatch({ type: 'cancelReply' })}>Cancel</button>
        <button className="sbtn pri" type="button" onClick={() => dispatch({ type: 'saveReply', text: draft })}>Save</button>
      </div>
    </div>
  );
}

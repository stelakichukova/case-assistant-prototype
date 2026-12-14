import { useEffect, useRef } from 'react';
import { FEEDBACK_REASONS } from '../data/cases';
import { Thumb } from './icons';

// Slides up from the bottom of the Case Assistant. A comment is optional for
// "Helpful" and required for "Not helpful", which also shows reason chips.
export default function FeedbackPopover({ state, dispatch }) {
  const { feedbackRating: rating, feedbackReasons: reasons, feedbackText: text } = state;
  const down = rating === 'down';
  const canSubmit = rating && (!down || text.trim());
  const comment = useRef(null);
  useEffect(() => { if (down) comment.current?.focus(); }, [down]);

  return (
    <>
      <div className="fbscrim" onClick={() => dispatch({ type: 'closeFeedback' })} />
      <div className="fbp up" role="dialog" aria-label="Provide feedback">
        <p className="fbt">How was the Case Assistant’s answer?</p>
        <div className="thumbs">
          <button type="button" className={'thb' + (rating === 'up' ? ' on' : '')} aria-pressed={rating === 'up'} onClick={() => dispatch({ type: 'rateFeedback', rating: 'up' })}>
            <Thumb /><span>Helpful</span>
          </button>
          <button type="button" className={'thb' + (down ? ' on' : '')} aria-pressed={down} onClick={() => dispatch({ type: 'rateFeedback', rating: 'down' })}>
            <Thumb down /><span>Not helpful</span>
          </button>
        </div>

        {down && (
          <>
            <p className="fbl">What went wrong?</p>
            <div className="fbchips">
              {FEEDBACK_REASONS.map((r) => (
                <button key={r} type="button" className={'fbchip' + (reasons.includes(r) ? ' on' : '')} aria-pressed={reasons.includes(r)}
                  onClick={() => dispatch({ type: 'toggleFeedbackReason', reason: r })}>{r}</button>
              ))}
            </div>
          </>
        )}

        {rating && (
          <>
            <label className="fbl" htmlFor="fbtxt">
              Comment {down ? <span className="req">(required)</span> : <span className="opt">(optional)</span>}
            </label>
            <textarea id="fbtxt" ref={comment} rows={3} value={text}
              placeholder={down ? 'Tell us what should be different' : 'Anything else we should know?'}
              onChange={(e) => dispatch({ type: 'feedbackText', text: e.target.value })} />
          </>
        )}

        <div className="fbact">
          <button type="button" className="sbtn" onClick={() => dispatch({ type: 'cancelFeedback' })}>Cancel</button>
          <button type="button" className="sbtn pri" disabled={!canSubmit} onClick={() => dispatch({ type: 'submitFeedback' })}>Submit</button>
        </div>
      </div>
    </>
  );
}

import { CASES } from '../data/cases';
import PlayerHeader from './PlayerHeader';
import Widgets from './Widgets';
import CaseAssistant from './CaseAssistant';

// The Support Console, opened on the player from the case, with the Case Assistant on the right.
export default function SupportConsole({ state, dispatch }) {
  const c = CASES[state.caseId];
  return (
    <div className="sc">
      <div className="sc-top">
        <b>☺ Support Console</b>
        <nav><span className="on">USER INFO</span><span>FRAUD TOOLS</span><span>EXTERNAL TOOLS</span></nav>
        <span className="search">⌕ Search player ID, username, email</span>
      </div>
      <div className="sc-nav">
        <h4>Player</h4>
        <span className="on">Overview</span><span>Transactions</span><span>Verifications</span><span>Audit Notes</span>
      </div>
      <div className="sc-main">
        <PlayerHeader player={c.player} open={state.headerOpen} onToggle={() => dispatch({ type: 'toggle', key: 'headerOpen' })} />
        <Widgets caseData={c} state={state} />
      </div>
      <CaseAssistant caseId={state.caseId} caseData={c} state={state} dispatch={dispatch} />
    </div>
  );
}

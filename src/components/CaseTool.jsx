import { CASES, CASE_IDS } from '../data/cases';
import { Spark } from './icons';

const Skeleton = ({ width, style }) => <span className="sk" style={{ width, ...style }} />;

// The external case tool, simplified. The agent picks a case and opens the Case Assistant.
export default function CaseTool({ caseId, dispatch }) {
  const c = CASES[caseId];
  return (
    <div className="ext">
      <div className="ext-top">Case management <small>External case tool · simplified</small></div>

      <div className="ext-list">
        <h4>Open cases</h4>
        {CASE_IDS.map((id) => (
          <button key={id} className="tk" type="button" aria-current={id === caseId}
            onClick={() => dispatch({ type: 'selectCase', caseId: id })}>
            <b>{id} · {CASES[id].title}</b>
            <small>{CASES[id].from} · {CASES[id].when}</small>
          </button>
        ))}
        {[1, 2, 3].map((n) => (
          <div key={n} style={{ padding: '12px 16px' }}><Skeleton width="70%" /><Skeleton width="45%" /></div>
        ))}
      </div>

      <div className="ext-main">
        <div className="ext-card">
          <div className="ext-head">
            <div>
              <h2>{caseId} · {c.title}</h2>
              <div className="tmeta">{c.from} · {c.when} · Priority normal</div>
            </div>
            <button className="cabtn pulse" type="button" onClick={() => dispatch({ type: 'openAssistant' })}>
              <Spark /> Case Assistant
            </button>
          </div>
          <div className="msg"><small>Message from the player</small>{c.message}</div>
        </div>
        <div className="ext-card"><Skeleton width="30%" /><Skeleton width="90%" /><Skeleton width="80%" /><Skeleton width="60%" /></div>
        <div className="ext-card"><Skeleton width="25%" /><Skeleton width="85%" /><Skeleton width="70%" /></div>
      </div>
    </div>
  );
}

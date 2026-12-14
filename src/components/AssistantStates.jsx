import { COVERED_CASE_TYPES } from '../data/cases';

const widths = ['95%', '80%', '88%', '60%', '92%', '75%', '85%', '70%'];

// Shown while the assistant analyses the case. It doesn't list what it checks.
export function Loading() {
  return (
    <div className="load">
      <p className="lab">Analysing the case…</p>
      {widths.map((w, i) => <div key={i} className="shim" style={{ width: w, marginTop: i === 3 || i === 6 ? 26 : undefined }} />)}
    </div>
  );
}

// Shown when the case type isn't supported yet.
export function NotCovered({ caseData: c, mode }) {
  return (
    <div className="center fade">
      <div className="ic">i</div>
      <h4>This case type isn’t covered yet</h4>
      <p>The Case Assistant can’t analyse <b>{c.category[2]}</b> yet, so there’s no summary or plan for this case. Please review the case and resolve it manually using the widgets on this page.</p>
      <div className="covers">
        <p className="lab">What the assistant covers today</p>
        <ul>{COVERED_CASE_TYPES.map((t) => <li key={t}>{t}</li>)}</ul>
      </div>
      <p className="fine">More case types are being added.</p>
      {mode === 'next' && (
        <div className="nx" style={{ padding: 10, textAlign: 'left', marginTop: 14 }}>
          <p className="lab">Need help with this case?</p>
          <p style={{ margin: '4px 0 0', fontSize: 13 }}>
            Follow the <span className="playbook">{c.category[2]} playbook</span> for the steps, checks and reply templates.
          </p>
        </div>
      )}
    </div>
  );
}

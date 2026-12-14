import { euro } from '../lib/format';

const statusClass = (s) => (s === 'Completed' ? 'ok' : s === 'Disputed' ? 'no' : 'pend');

// Category fields, wallet transactions and bonuses. After the plan runs,
// the issued bonus appears as a new, highlighted row.
export default function Widgets({ caseData: c, state }) {
  const bonusStep = c.steps ? c.steps.findIndex((s) => s.isBonus) : -1;
  const issued = state.resolved && bonusStep > -1 && state.stepStatus[bonusStep] === 'done';

  const transactions = [
    ...(issued
      ? [['TX-104', '09 Dec 2026, 10:21', 'Bonus credit', 'Promo ' + c.bonuses[0][0],
        '+' + euro(state.amount) + (Number.isInteger(state.amount) ? '.00' : ''), 'Completed', true]]
      : []),
    ...c.transactions,
  ];
  const bonuses = c.bonuses.map((b, i) => (i === 0 && issued ? [b[0], b[1], b[2], 'Credited', 'ok', true] : b));

  return (
    <>
      <div className="sel">
        <div><small>Category</small>{c.category[0]}</div>
        <div><small>Subcategory</small>{c.category[1]}</div>
        <div><small>Issue type</small>{c.category[2]}</div>
      </div>

      <div className="pc">
        <div className="wd-h"><b>Recent Wallet Transactions</b><small>Last 7 days · EUR</small><span className="va">VIEW ALL</span></div>
        <div className="tbw">
          <table className="tb">
            <thead>
              <tr><th className="h1">Transaction ID</th><th>Date</th><th>Type</th><th className="h2">Method</th><th style={{ textAlign: 'right' }}>Amount</th><th>Status</th></tr>
            </thead>
            <tbody>
              {transactions.map((r) => (
                <tr key={r[0]} className={r[6] ? 'new' : ''}>
                  <td className="mono h1">{r[0]}</td><td>{r[1]}</td><td>{r[2]}</td><td className="h2">{r[3]}</td>
                  <td style={{ textAlign: 'right' }} className={r[4][0] === '+' ? 'pos' : 'neg'}>{r[4]}</td>
                  <td><span className={'st ' + statusClass(r[5])}>{r[5]}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="pc">
        <div className="wd-h"><b>Bonuses</b><small>Last 90 days</small><span className="va">VIEW ALL</span></div>
        <div className="tbw">
          <table className="tb">
            <thead><tr><th>Promo code</th><th>Date</th><th>Offer</th><th>Status</th></tr></thead>
            <tbody>
              {bonuses.map((r, i) => (
                <tr key={i} className={r[5] ? 'new' : ''}>
                  <td className="mono">{r[0]}</td><td>{r[1]}</td><td>{r[2]}</td><td><span className={'st ' + r[4]}>{r[3]}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}

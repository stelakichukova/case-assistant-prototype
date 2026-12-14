import { Chevron } from './icons';

// The player header at the top of the Support Console. "More details" expands it.
export default function PlayerHeader({ player: p, open, onToggle }) {
  const details = [
    ['Full name', p.name], ['Player ID', p.id], ['Email', p.email],
    ['Phone', p.phone], ['Date of birth', p.birth], ['Country / currency', p.country],
    ['Registered', p.registered], ['Last login', p.lastLogin],
  ];
  return (
    <div className="pc">
      <div className="pc-h">
        <div className="av">{p.initials}</div>
        <div>
          <h3>{p.user}</h3>
          <div className="sub">Player ID {p.id} · {p.name} · Registered {p.registered}</div>
          <div className="chips">
            {p.fraudFlags > 0 && <span className="chip red">⚑ {p.fraudFlags} fraud flag</span>}
            <span className="chip green">⌖ {p.location}</span>
            <span className="chip gold">★ {p.tier}</span>
          </div>
        </div>
        <button className="more" type="button" aria-expanded={open} onClick={onToggle}>
          {open ? 'LESS' : 'MORE DETAILS'}<Chevron />
        </button>
      </div>
      {open && (
        <div className="pc-x fade">
          <div className="tabs"><span className="on">GENERAL INFO</span><span>ACCOUNT BALANCE</span><span>LIMITS</span><span>REFERRALS</span></div>
          <dl className="grid3">
            {details.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
          </dl>
        </div>
      )}
    </div>
  );
}

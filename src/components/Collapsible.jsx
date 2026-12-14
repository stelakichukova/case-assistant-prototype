import { Chevron } from './icons';

// An expandable box, used for Key artifacts and Sources.
export default function Collapsible({ title, count, open, onToggle, children }) {
  return (
    <div className="box" data-open={open}>
      <button type="button" aria-expanded={open} onClick={onToggle}>
        <span className="lab">{title} <small>({count})</small></span>
        <Chevron />
      </button>
      {open && <div className="in2">{children}</div>}
    </div>
  );
}

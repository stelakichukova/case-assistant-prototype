import { useCaseAssistant } from './state/useCaseAssistant';
import CaseTool from './components/CaseTool';
import SupportConsole from './components/SupportConsole';
import { PORTFOLIO_URL, CASE_STUDY_URL, SOURCE_URL } from './config';

const CASE_LIST = [
  ['CASE-101 · Missing bonus', 'Every step is automated, so the agent can accept and run the plan.'],
  ['CASE-102 · Missing VIP bonus', 'Some steps need a person, so the plan is followed manually.'],
  ['CASE-103 · Disputed card deposit', 'Not covered yet; the agent works with the widgets instead.'],
  ['CASE-104 · Missing cashback', 'A step fails while the plan runs. The Case Assistant stops, and the agent finishes the rest manually.'],
];

export default function App() {
  const [state, dispatch] = useCaseAssistant();
  const next = state.mode === 'next';

  return (
    <>
      <div className="in">
        <nav className="nav" aria-label="Main">
          <a className="me" href={PORTFOLIO_URL}>Stela Kichukova</a>
          <div><a href={CASE_STUDY_URL}>Case study</a><a href={SOURCE_URL}>Source code</a></div>
        </nav>
        <header className="top">
          <h1>Case Assistant prototype</h1>
          <p className="lead">
            A working React version of the shipped flow, from the case tool to a resolved ticket, with fictional data.
            Switch to “What I’d add next” to see the ideas I’d explore after launch.
          </p>
          <ul className="try">
            {CASE_LIST.map(([title, text]) => <li key={title}><b>{title}</b>{text}</li>)}
          </ul>
        </header>
      </div>

      <div className="pt-wrap">
        <div className="bar">
          <div className="seg" role="group" aria-label="Version">
            <button type="button" aria-pressed={!next} onClick={() => dispatch({ type: 'setMode', mode: 'shipped' })}>As shipped</button>
            <button type="button" className="nxbtn" aria-pressed={next} onClick={() => dispatch({ type: 'setMode', mode: 'next' })}>What I’d add next</button>
          </div>
          <span className="hint">{next ? 'My ideas after launch are marked “Next”. Nothing here shipped.' : 'The flow as it was released.'}</span>
          {state.screen === 'console' && (
            <div className="sp"><button className="lnk" type="button" onClick={() => dispatch({ type: 'backToCaseTool' })}>Back to the case tool</button></div>
          )}
        </div>
        <p className="mobile-note">The prototype is designed for desktop screens. On a phone, scroll sideways inside the frame.</p>
        <div className="frame">
          <div className="app">
            {state.screen === 'caseTool'
              ? <CaseTool caseId={state.caseId} dispatch={dispatch} />
              : <SupportConsole state={state} dispatch={dispatch} />}
          </div>
        </div>
        <p className="fine">Fictional players, cases and data. Screens are recreated and simplified to protect confidential information.</p>
      </div>

      <footer>
        <div className="in">
          Stela Kichukova, 2026. Built with React and AI tools (Claude). <a href={SOURCE_URL}>View the source code</a>
        </div>
      </footer>
    </>
  );
}

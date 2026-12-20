import SectionLabel from '../common/SectionLabel';

const steps = [
  ['01', 'Listen', 'We understand the business, the audience and what the project needs to achieve.'],
  ['02', 'Define', 'We agree on scope, structure, visual direction, timeline and deliverables.'],
  ['03', 'Build', 'We develop in clear stages, share progress and test across real devices.'],
  ['04', 'Launch', 'We prepare the site for handover and explain what is needed to keep it running.'],
];

function Process() {
  return <section className="process-section page-wrap section-pad" id="process"><SectionLabel index="05" title="PROCESS" note="A CLEAR PROCESS, FROM START TO FINISH." /><div className="process-intro" data-reveal><h2>Good work is a<br /><em>shared process.</em></h2><p>Small teams work best when the communication is direct. You will know what is happening, what comes next and what we need from you.</p></div><div className="process-steps">{steps.map(([number, title, copy]) => <article className="process-step" key={number}><span className="process-number">{number}</span><div className="process-step-title"><h3>{title}</h3><span>STEP {number}</span></div><p>{copy}</p></article>)}</div><div className="process-foot"><span>DIRECT COMMUNICATION</span><span>DEFINED SCOPE</span><span>NO SURPRISE HANDOVERS</span></div></section>;
}

export default Process;

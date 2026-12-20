import SectionLabel from '../common/SectionLabel';
import TypingHeading from '../common/TypingHeading';

const steps = [
  ['01', 'Listen', 'We understand the business, the audience and what the project needs to achieve.'],
  ['02', 'Define', 'We agree on scope, structure, visual direction, timeline and deliverables.'],
  ['03', 'Build', 'We develop in clear stages, share progress and test across real devices.'],
  ['04', 'Launch', 'We prepare the site for handover and explain what is needed to keep it running.'],
];

const faqs = [
  ['What type of projects do you accept?', 'We take on business websites, web applications and early product builds when the goals and scope fit our experience and capacity.'],
  ['How does the project process work?', 'We start with a conversation, define the scope and deliverables, then build in reviewable stages before testing and handover.'],
  ['How are timelines and scope decided?', 'After understanding the goals, content, features and integrations, we propose a practical scope and timeline for agreement before work begins.'],
  ['Do you provide post-launch support?', 'Yes. Maintenance and follow-up support can be agreed as a separate, clearly scoped engagement.'],
  ['How can a client get started?', 'Send a short project brief through the enquiry form and we will follow up to discuss scope and next steps. You can also contact either founder on LinkedIn.'],
];

function Process() {
  return (
    <section className="process-section page-wrap section-pad" id="process" tabIndex="-1" data-scroll-section>
      <SectionLabel index="05" title="PROCESS" note="A CLEAR PROCESS, FROM START TO FINISH." />
      <div className="process-intro">
        <TypingHeading className="heading-reveal" data-reveal="headline">Good work is a<br /><em>shared process.</em></TypingHeading>
        <p>Small teams work best when the communication is direct. You will know what is happening, what comes next and what we need from you.</p>
      </div>
      <div className="process-steps">
        {steps.map(([number, title, copy]) => (
          <article className="process-step" key={number}>
            <span className="process-number">{number}</span>
            <div className="process-step-title"><h3 data-reveal="fade">{title}</h3><span>STEP {number}</span></div>
            <p>{copy}</p>
          </article>
        ))}
      </div>
      <div className="process-foot"><span>DIRECT COMMUNICATION</span><span>DEFINED SCOPE</span><span>NO SURPRISE HANDOVERS</span></div>
      <div className="faq-section" aria-labelledby="faq-title">
        <div className="faq-heading"><span className="eyebrow">PROJECT FAQ</span><h3 id="faq-title" data-reveal="fade">A few practical questions.</h3></div>
        <div className="faq-list">
          {faqs.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}
        </div>
      </div>
    </section>
  );
}

export default Process;

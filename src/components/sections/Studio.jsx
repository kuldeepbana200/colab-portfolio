import TypingHeading from '../common/TypingHeading';
import SectionLabel from '../common/SectionLabel';

function Studio() {
  return (
    <section className="studio-section page-wrap section-pad" id="studio" tabIndex="-1" data-scroll-section>
      <SectionLabel index="02" title="ABOUT" note="THE PEOPLE BEHIND THE WORK" />
      <div className="about-intro" data-reveal="fade">
        <TypingHeading className="heading-reveal" data-reveal="headline">Two developers. Different strengths. One <em>shared vision.</em></TypingHeading>
        <p>FORM / STUDIO brings together software engineering, product thinking and thoughtful design to create useful digital experiences. We're a small, hands-on team involved from the first idea to the final build.</p>
      </div>
    </section>
  );
}

export default Studio;

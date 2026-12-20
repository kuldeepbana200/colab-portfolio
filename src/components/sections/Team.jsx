import Arrow from '../common/Arrow';
import SectionLabel from '../common/SectionLabel';
import { siteConfig } from '../../siteConfig';

function Team() {
  return (
    <section className="team-section page-wrap section-pad" id="team">
      <SectionLabel index="02" title="THE PEOPLE" note="TWO STUDENTS. BUILT ON CURIOSITY." />
      <div className="team-heading" data-reveal>
        <div><p className="eyebrow"><span className="status-dot"></span> SMALL, HANDS-ON & INDEPENDENT</p><h2>Built for the<br /><em>love of making.</em></h2></div>
        <p>We are students who take on projects because we enjoy the craft: understanding a problem, shaping an idea and bringing it to life on the web. Working as a small team keeps the conversations direct and the work personal.</p>
      </div>
      <div className="team-list">
        {siteConfig.team.map((member, index) => (
          <article className="team-member" key={member.name} data-reveal>
            <div className="member-index">0{index + 1} <span> / TEAM</span></div>
            <div className="member-monogram" aria-label={`${member.name} monogram`}><span>{member.initials}</span><i></i></div>
            <div className="member-details">
              <span className="member-role">{member.role}</span>
              <h3>{member.name}</h3>
              <p>{member.bio}</p>
              {member.linkedin && <a className="member-link" href={member.linkedin} target="_blank" rel="noreferrer" aria-label={`View ${member.name} on LinkedIn`}>LinkedIn <Arrow diagonal /></a>}
            </div>
          </article>
        ))}
      </div>
      <div className="team-footline"><span>BUILT BY TWO STUDENTS</span><span>DRIVEN BY CURIOSITY, NOT A TEMPLATE <b>↗</b></span></div>
    </section>
  );
}

export default Team;

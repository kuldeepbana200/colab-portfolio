import SectionLabel from '../common/SectionLabel';
import TypingHeading from '../common/TypingHeading';
import { siteConfig } from '../../siteConfig';

const capabilities = [
  ['01', 'Product thinking', 'Understanding business requirements and shaping the right solution.'],
  ['02', 'Engineering', 'Building applications, APIs and reliable backend systems.'],
  ['03', 'User experience', 'Creating clear, responsive and intuitive digital experiences.'],
];

function Team() {
  return (
    <section className="team-section page-wrap section-pad" id="team" tabIndex="-1" data-scroll-section>
      <SectionLabel />
      <div className="team-list">
        {siteConfig.team.map((member, index) => (
          <article className={`team-member team-member-${index + 1}`} key={member.name} data-reveal="profile">
            <div className="member-heading">
              <span className="member-index">0{index + 1}</span>
              <span className="member-role">{member.role}</span>
            </div>
            <div className="member-top">
              <div className="member-portrait">
                <img src={member.image} alt={`Portrait of ${member.name}`} loading="lazy" decoding="async" />
              </div>
              <div className="member-intro">
                <h3 data-reveal="fade">{member.name}</h3>
                <p className="member-bio">{member.bio}</p>
                <div className="member-links">
                  <a href={member.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn <span>↗</span></a>
                  <a href={member.github} target="_blank" rel="noopener noreferrer">GitHub <span>↗</span></a>
                </div>
              </div>
            </div>
            <div className="member-background">
              <div className="member-experience">
                <span className="profile-label">EXPERIENCE</span>
                {member.experience.map(([company, role], experienceIndex) => <div className="experience-row" data-reveal="experience" style={{ '--experience-delay': `${experienceIndex * 80}ms` }} key={company}><strong>{company}</strong><span>{role}</span></div>)}
              </div>
              <div className="member-expertise">
                <span className="profile-label">EXPERTISE</span>
                <div className="expertise-groups">
                  {member.expertise.map(({ group, skills }) => (
                    <div className="expertise-group" key={group}>
                      <span className="expertise-group-label">{group}</span>
                      <div className="expertise-tags">
                        {skills.map((skill) => <span className="expertise-tag" key={skill}>{skill}</span>)}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
      <div className="team-identity" data-reveal="fade">
        <span className="team-identity-label">ONE STUDIO. TWO PERSPECTIVES.</span>
        <TypingHeading as="h2" data-reveal="headline">Good work happens when different strengths come together.</TypingHeading>
        <p>Product thinking, engineering and thoughtful execution — working together from idea to launch.</p>
      </div>
      <div className="team-capabilities" data-reveal="fade">
        <SectionLabel title="WHAT WE BRING TOGETHER" note="COMPLEMENTARY SKILLS. SHARED OWNERSHIP." />
        <TypingHeading as="h2" data-reveal="headline">Different perspectives.<br /><em>Better-built products.</em></TypingHeading>
        <div className="capability-grid">
          {capabilities.map(([number, title, copy]) => <article className="capability-card" key={number} data-reveal="capability"><span>{number}</span><h3 data-reveal="fade">{title}</h3><p>{copy}</p><i>↗</i></article>)}
        </div>
      </div>
    </section>
  );
}

export default Team;

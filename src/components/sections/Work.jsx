import Arrow from "../common/Arrow";
import TypingHeading from "../common/TypingHeading";
import SectionLabel from "../common/SectionLabel";
import ProjectCard from "../projects/ProjectCard";
import { projects } from "../../data/projects";

function Work() {
  const visibleProjects = projects.filter((project) => !project.placeholder);
  const featuredProject = visibleProjects.find((project) => project.name === 'MangalKamna Hospital') || visibleProjects[0];
  const remainingProjects = visibleProjects.filter((project) => project !== featuredProject);
  return (
    <section className="work-section page-wrap section-pad" id="work" tabIndex="-1" data-scroll-section>
      <SectionLabel
        index="03"
        title="SELECTED WORK"
        note="A FEW THINGS WE HAVE MADE."
      />
      <div className="work-heading">
        <TypingHeading className="heading-reveal" data-reveal="headline">
          Proof lives in
          <br />
          <em>the work.</em>
        </TypingHeading>
        <div>
          <p>
            Different businesses. Different challenges. One shared approach:
            understand what matters, then make it useful.
          </p>
          <a href="#contact" className="inline-link">
            Discuss a similar project <Arrow diagonal />
          </a>
        </div>
      </div>
      {visibleProjects.length ? (
        <div className="project-list">
          {featuredProject && (
            <div className="featured-project">
              <ProjectCard project={featuredProject} index={projects.indexOf(featuredProject)} featured />
            </div>
          )}
          {remainingProjects.length > 0 && (
            <div className="project-grid">
              {remainingProjects.map((project) => (
                <ProjectCard
                  project={project}
                  index={projects.indexOf(project)}
                  key={project.number}
                />
              ))}
            </div>
          )}
        </div>
      ) : (
        <div className="work-empty">
          <div className="empty-topline">
            <span>PORTFOLIO / IN PROGRESS</span>
            <span>SELECTED CASE STUDIES</span>
          </div>
          <div className="empty-grid">
            <div className="empty-number">01—</div>
            <div className="empty-copy">
              <h3 data-reveal="fade">
                The work should
                <br />
                <em>speak for itself.</em>
              </h3>
              <p>
                We are curating the first set of projects for this space. Each
                case study will show the brief, the thinking behind it and what
                was delivered.
              </p>
            </div>
            <div className="empty-stamp">
              <span>REAL WORK</span>
              <strong>
                NO
                <br />
                FILLER.
              </strong>
              <span>COMING INTO FOCUS</span>
            </div>
          </div>
          <div className="empty-footline">
            <span>CASE STUDIES WILL APPEAR HERE</span>
            <a href="#contact">
              Ask us for work samples <Arrow diagonal />
            </a>
          </div>
        </div>
      )}
    </section>
  );
}

export default Work;

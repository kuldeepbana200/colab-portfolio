import Arrow from "../common/Arrow";
import SectionLabel from "../common/SectionLabel";
import ProjectCard from "../projects/ProjectCard";
import { projects } from "../../data/projects";

function Work() {
  const visibleProjects = projects.filter((project) => !project.placeholder);
  return (
    <section className="work-section page-wrap section-pad" id="work">
      <SectionLabel
        index="03"
        title="SELECTED WORK"
        note="A FEW THINGS WE HAVE MADE."
      />
      <div className="work-heading" data-reveal>
        <h2>
          Proof lives in
          <br />
          <em>the work.</em>
        </h2>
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
          {visibleProjects.map((project, index) => (
            <ProjectCard project={project} index={index} key={project.number} />
          ))}
        </div>
      ) : (
        <div className="work-empty" data-reveal>
          <div className="empty-topline">
            <span>PORTFOLIO / IN PROGRESS</span>
            <span>SELECTED CASE STUDIES</span>
          </div>
          <div className="empty-grid">
            <div className="empty-number">01—</div>
            <div className="empty-copy">
              <h3>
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

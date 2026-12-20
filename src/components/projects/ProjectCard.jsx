import Arrow from "../common/Arrow";
import ProjectMedia from "./ProjectMedia";

function ProjectCard({ project, index, featured = false }) {
  const previewHref = project.link || project.source || "#contact";
  const previewExternal = Boolean(project.link || project.source);
  const projectMetadata = [project.year, project.credit ? `BY ${project.credit}` : null]
    .filter(Boolean)
    .join(" / ");
  const technologyStack = (project.tags || []).join("  /  ");

  const projectLinks = (
    <div className="project-actions">
      {project.link && (
        <a
          className="project-action project-action-live"
          href={project.link}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Live demo: ${project.name}`}
        >
          LIVE DEMO <Arrow diagonal />
        </a>
      )}
      {project.source && (
        <a
          className="project-action"
          href={project.source}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`View source code: ${project.name}`}
        >
          SOURCE CODE <Arrow diagonal />
        </a>
      )}
    </div>
  );

  return (
    <article
      className={`project-entry ${featured ? "featured" : ""}`}
      data-reveal="project"
    >
      <a
        className="project-media-link"
        href={previewHref}
        target={previewExternal ? "_blank" : undefined}
        rel={previewExternal ? "noopener noreferrer" : undefined}
        aria-label={`${project.link ? "View live project" : "View source code"}: ${project.name}`}
      >
        <ProjectMedia project={project} index={index} />
      </a>
      <div className="project-entry-meta">
        <span>
          {project.number} / {project.type}
        </span>
        {projectMetadata && <span>{projectMetadata}</span>}
      </div>
      {featured ? (
        <div className="project-entry-bottom project-entry-bottom--featured">
          <div className="project-featured-summary">
            <h3>{project.name}</h3>
            <p>{project.description}</p>
          </div>
          <div className="project-featured-details">
            <div className="project-featured-scope">
              <span className="project-detail-label">SCOPE</span>
              <p>{project.type}</p>
            </div>
            <div className="project-featured-stack">
              <span className="project-detail-label">TECHNOLOGY STACK</span>
              <span className="project-tech">{technologyStack}</span>
            </div>
            {projectLinks}
          </div>
        </div>
      ) : (
        <div className="project-entry-bottom">
          <div>
            <h3>{project.name}</h3>
            <p>{project.description}</p>
            <span className="project-tech">{technologyStack}</span>
            {projectLinks}
          </div>
        </div>
      )}
    </article>
  );
}

export default ProjectCard;

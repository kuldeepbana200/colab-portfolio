import Arrow from "../common/Arrow";
import ProjectMedia from "./ProjectMedia";

function ProjectCard({ project, index }) {
  const previewHref = project.link || project.source || "#contact";
  const previewExternal = Boolean(project.link || project.source);

  return (
    <article className={`project-entry ${index === 0 ? "featured" : ""}`}>
      <a
        className="project-media-link"
        href={previewHref}
        target={previewExternal ? "_blank" : undefined}
        rel={previewExternal ? "noreferrer" : undefined}
        aria-label={`${project.link ? "View live project" : "View source code"}: ${project.name}`}
      >
        <ProjectMedia project={project} index={index} />
      </a>
      <div className="project-entry-meta">
        <span>
          {project.number} / {project.type}
        </span>
        <span>
          {project.year || "PROJECT"} / {project.credit || "TEAM"}
        </span>
      </div>
      <div className="project-entry-bottom">
        <div>
          <h3>{project.name}</h3>
          <p>{project.description}</p>
          <span className="project-tech">
            {(project.tags || []).join("  /  ")}
          </span>
          <div className="project-actions">
            {project.link && (
              <a
                className="project-action project-action-live"
                href={project.link}
                target="_blank"
                rel="noreferrer"
                aria-label={`${project.linkLabel || "View live project"}: ${project.name}`}
              >
                {project.linkLabel || "LIVE PROJECT"} <Arrow diagonal />
              </a>
            )}
            {project.source && (
              <a
                className="project-action"
                href={project.source}
                target="_blank"
                rel="noreferrer"
                aria-label={`View source code: ${project.name}`}
              >
                SOURCE CODE <Arrow diagonal />
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}

export default ProjectCard;

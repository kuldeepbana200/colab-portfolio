import { useState } from "react";
import ProjectArtwork from "./ProjectArtwork";

function ProjectMedia({ project, index }) {
  const [imageFailed, setImageFailed] = useState(false);
  if (project.image && !imageFailed)
    return (
      <img
        src={project.image}
        alt={project.imageAlt || `${project.name} website screenshot`}
        loading="lazy"
        decoding="async"
        onError={() => setImageFailed(true)}
      />
    );
  return (
    <ProjectArtwork variant={index % 2 === 0 ? "blueprint" : "warm-study"} />
  );
}

export default ProjectMedia;

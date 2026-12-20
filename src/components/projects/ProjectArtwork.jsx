function ProjectArtwork({ variant = "blueprint" }) {
  return (
    <div className={`project-artwork ${variant}`} aria-hidden="true">
      <div className="art-window">
        <div className="art-window-bar">
          <span></span>
          <span></span>
          <span></span>
          <i>PROJECT STUDY / PREVIEW</i>
        </div>
        <div className="art-window-body">
          <div className="art-window-nav">
            <b>STUDIO—</b>
            <span>ABOUT&nbsp;&nbsp; WORK&nbsp;&nbsp; CONTACT</span>
          </div>
          <div className="art-window-title">
            A better
            <br />
            <em>kind of</em>
            <br />
            business.
          </div>
          <div className="art-window-bottom">
            <span>DESIGNED AROUND PEOPLE.</span>
            <span>↗</span>
          </div>
        </div>
      </div>
      <span className="artwork-index">
        {variant === "blueprint" ? "A—01" : "B—02"}
      </span>
    </div>
  );
}

export default ProjectArtwork;

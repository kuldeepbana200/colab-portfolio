const SectionLabel = ({ index, title, note }) => (
  <div className="section-label">
    <span>{index} / {title}</span>
    <span>{note}</span>
  </div>
);

export default SectionLabel;

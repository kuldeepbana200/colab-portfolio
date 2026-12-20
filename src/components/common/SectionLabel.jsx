const SectionLabel = ({ index, title, note }) => (
  <div className="section-label" data-reveal="heading-label">
    <span>{index ? `${index} / ` : ''}{title}</span>
    <span>{note}</span>
  </div>
);

export default SectionLabel;

function SectionLoader({ text }) {
  return (
    <div className="section-loader">
      <span>{text}</span>
      <span className="loader-bar">
        <span className="loader-fill" />
      </span>
    </div>
  );
}

export default SectionLoader;

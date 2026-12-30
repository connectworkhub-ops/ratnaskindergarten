export default function SectionHeading({ eyebrow, title, description, align = "left" }) {
  return (
    <div className={`section-heading${align === "center" ? " is-center" : ""}`}>
      {eyebrow ? <span className="eyebrow"><i /> {eyebrow}</span> : null}
      <h2>{title}</h2>
      {description ? <p>{description}</p> : null}
    </div>
  );
}

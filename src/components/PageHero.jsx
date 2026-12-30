export default function PageHero({ eyebrow = "RATNA'S KINDERGARTEN", title, description, image = "/ratna-assets/media/2026/07/p-img1.png", imageAlt = "Children and an educator taking part in a learning activity" }) {
  return (
    <section className="page-hero">
      <div className="container page-hero-grid">
        <div className="page-hero-copy">
          <span className="eyebrow"><i /> {eyebrow}</span>
          <h1>{title}</h1>
          {description ? <p>{description}</p> : null}
          <div className="breadcrumb"><a href="/">Home</a><span>/</span><span>{eyebrow === "RATNA'S KINDERGARTEN" ? title : eyebrow}</span></div>
        </div>
        <div className="page-hero-image-wrap">
          <img src={image} alt={imageAlt} className="page-hero-image" />
          <span className="page-hero-spark" aria-hidden="true">✳</span>
        </div>
      </div>
    </section>
  );
}

import PageHero from "../../components/PageHero";
import SectionHeading from "../../components/SectionHeading";

export const metadata = { title: "Gallery | Ratna's Kindergarten", description: "Explore learning moments and classroom activities at Ratna's Kindergarten." };

const photos = [
  ["/images/gallery/g-img1-550x552.jpg", "Bright kindergarten classroom with child-sized tables and chairs"],
  ["/images/gallery/g-img2-550x552.jpg", "Educator helping two young children with a hands-on table activity"],
  ["/images/gallery/g-img3-550x739.jpg", "Young girl sitting at a classroom table during a learning activity"],
  ["/images/gallery/g-img4-550x739.jpg", "Young child holding up a sheet of artwork in the classroom"],
  ["/images/gallery/g-img5-550x552.jpg", "Educator guiding a young child through a craft activity"],
  ["/images/gallery/g-img6-550x552.jpg", "Young girl painting with brushes at a classroom table"],
  ["/images/gallery/g-img7-550x739.jpg", "Young child arranging colourful building blocks"],
  ["/images/gallery/g-img8-550x739.jpg", "Group of children smiling together in a classroom"],
  ["/images/gallery/g-img9-550x552.jpg", "Two young children building with colourful blocks"],
  ["/images/gallery/g-img10-550x552.jpg", "Young girl working with colourful play dough at a table"],
  ["/images/gallery/g-img11-550x739.jpg", "Young boy concentrating on a shapes and counting activity"],
  ["/images/gallery/g-img12-550x739.jpg", "Young girl smiling while holding a soft animal toy"],
];

export default function GalleryPage() {
  return (
    <>
      <PageHero eyebrow="SCHOOL GALLERY" title="Capturing smiles, learning and precious moments" description="Explore a collection of classroom activities, creative play and everyday learning moments." image="/images/gallery/g-img2-550x552.jpg" imageAlt="Educator helping two children with a hands-on learning activity" />
      <section className="section inner-section gallery-page-section">
        <div className="container">
          <SectionHeading eyebrow="Explore Our Gallery" title={<>Little moments, <em>lasting memories.</em></>} description="A glimpse into the playful experiences and shared discoveries of early learning." align="center" />
          <div className="gallery-grid">
            {photos.map(([image, alt], index) => <figure className={`gallery-tile gallery-tile-${(index % 4) + 1}`} key={image}><img src={image} alt={alt} loading={index > 3 ? "lazy" : "eager"} /><figcaption>{alt}</figcaption></figure>)}
          </div>
          <p className="temporary-image-note">Gallery photographs are retained temporarily and will be reviewed and replaced with appropriately licensed images in the final image pass.</p>
        </div>
      </section>
    </>
  );
}

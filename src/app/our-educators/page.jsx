import PageHero from "../../components/PageHero";
import SectionHeading from "../../components/SectionHeading";
import Link from "next/link";
import { ArrowRight, HeartHandshake } from "lucide-react";

export const metadata = { title: "Our Educators | Ratna's Kindergarten", description: "Meet the caring educators at Ratna's Kindergarten in Panvel, Navi Mumbai." };

const educators = [
  ["/ratna-assets/media/2026/07/ab-img6-700x710.jpg", "Educator 01", "Profile details to be confirmed"],
  ["/ratna-assets/media/2026/07/ab-img7-700x710.jpg", "Educator 02", "Profile details to be confirmed"],
  ["/ratna-assets/media/2026/07/ab-img8-700x710.jpg", "Educator 03", "Profile details to be confirmed"],
  ["/ratna-assets/media/2026/07/ab-img9-700x710.jpg", "Educator 04", "Profile details to be confirmed"],
  ["/ratna-assets/media/2026/09/team-img6-700x710.jpg", "Educator 05", "Profile details to be confirmed"],
  ["/ratna-assets/media/2026/09/team-img2-700x710.jpg", "Educator 06", "Profile details to be confirmed"],
  ["/ratna-assets/media/2026/09/team-img3-700x710.jpg", "Educator 07", "Profile details to be confirmed"],
  ["/ratna-assets/media/2026/09/team-img4-700x710.jpg", "Educator 08", "Profile details to be confirmed"],
];

export default function OurEducatorsPage() {
  return (
    <>
      <PageHero eyebrow="CARING EDUCATORS" title="Meet our educators" description="Meet the passionate educators who create a safe, supportive, and inspiring learning environment where every child is encouraged to explore, grow, build confidence, and develop a lifelong love for learning." image="/ratna-assets/media/2026/08/sv2-img2.jpg" imageAlt="Educator leading a small-group learning activity with children" />
      <section className="section inner-section">
        <div className="container">
          <SectionHeading eyebrow="Our Educator Profiles" title={<>The people who make learning <em>feel joyful.</em></>} description="Our educators support each child's unique pace and interests with encouragement, patience and care." align="center" />
          <div className="educator-directory-grid">
            {educators.map(([image, name, team], index) => <article className="educator-directory-card" key={name}>
              <div className="educator-directory-photo"><img src={image} alt={`${name} temporary portrait – replace with an approved Ratna's Kindergarten educator photograph`} /><span>{String(index + 1).padStart(2, "0")}</span></div>
              <div className="educator-directory-info"><h3>{name}</h3><p>{team}</p></div>
            </article>)}
          </div>
          <p className="temporary-image-note">These are temporary placeholder portraits and team labels. Replace them with approved educator photographs, names and designations before the final release.</p>
        </div>
      </section>
      <section className="admission-banner compact-banner">
        <div className="container admission-banner-inner">
          <div><span className="eyebrow eyebrow-light"><i /> Growing with care</span><h2>Let’s begin a <em>happy learning journey.</em></h2><p>Connect with our team to learn more about programmes and admissions.</p></div>
          <Link href="/#enquiry" className="button button-light">Request Admission <ArrowRight size={17} /></Link>
          <HeartHandshake className="banner-large-icon" size={112} aria-hidden="true" />
        </div>
      </section>
    </>
  );
}

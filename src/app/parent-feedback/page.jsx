import PageHero from "../../components/PageHero";
import SectionHeading from "../../components/SectionHeading";
import Link from "next/link";
import { ArrowRight, MessageCircleHeart } from "lucide-react";

export const metadata = { title: "Parent Feedback | Ratna's Kindergarten", description: "Parent experiences and feedback at Ratna's Kindergarten." };

const cards = [
  ["/images/gallery/g-img1-550x552.jpg", "Parent Story 01"],
  ["/images/gallery/g-img3-550x739.jpg", "Parent Story 02"],
  ["/images/gallery/g-img8-550x739.jpg", "Parent Story 03"],
];

export default function ParentFeedbackPage() {
  return (
    <>
      <PageHero eyebrow="OUR PARENTS’ FEEDBACK" title="Stories from our parent community" description="We value the trust families place in Ratna’s Kindergarten. This space will feature parent experiences shared with permission." image="/images/gallery/g-img8-550x739.jpg" imageAlt="Children smiling together in a classroom" />
      <section className="section inner-section feedback-section">
        <div className="container">
          <SectionHeading eyebrow="Parent Community" title={<>A school journey shared <em>together.</em></>} description="Parent feedback and approved testimonials will be added here after families have reviewed and given permission to share their experiences." align="center" />
          <div className="feedback-grid">
            {cards.map(([image, title]) => <article className="feedback-placeholder-card" key={title}><img src={image} alt="Temporary kindergarten classroom photograph for the parent feedback page" /><div className="feedback-placeholder-copy"><MessageCircleHeart size={25} /><h3>{title}</h3><p>Parent experience to be added after approval and permission.</p><span>Awaiting approved feedback</span></div></article>)}
          </div>
          <p className="temporary-image-note">No fictional parent names, quotations or endorsements are displayed. These cards remain placeholders until genuine feedback is approved.</p>
        </div>
      </section>
      <section className="feedback-contact-band"><div className="container"><div><span className="eyebrow"><i /> Parent enquiries</span><h2>Have a question about our school?</h2><p>Our team would be happy to help with programme and admission enquiries.</p></div><Link href="/contact-us" className="button">Contact Us <ArrowRight size={17} /></Link></div></section>
    </>
  );
}

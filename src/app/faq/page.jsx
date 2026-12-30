import PageHero from "../../components/PageHero";
import SectionHeading from "../../components/SectionHeading";
import FaqAccordion, { FAQ_ANSWER } from "../../components/FaqAccordion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export const metadata = { title: "FAQs | Ratna's Kindergarten", description: "Answers to common questions about Ratna's Kindergarten in Panvel." };

const questions = [
  "What age groups does Ratna's Kindergarten accept?",
  "What learning approach do you follow?",
  "What safety measures are in place?",
  "Do you provide meals or snacks?",
  "Can parents visit the school before admission?",
].map((question) => ({ question, answer: FAQ_ANSWER }));

export default function FAQPage() {
  return (
    <>
      <PageHero eyebrow="FREQUENTLY ASKED QUESTIONS" title="Answers to common questions" description="Find a few starting points for families exploring Ratna’s Kindergarten. Contact the school if you need more information." image="/ratna-assets/media/2026/08/sv-img4.png" imageAlt="Educator engaging a small group of children in a classroom" />
      <section className="section inner-section faq-page-section">
        <div className="container faq-page-grid">
          <div className="faq-page-image"><img src="/ratna-assets/media/2026/08/h1-img1.jpg" alt="Children taking part in a supervised classroom activity" /><span className="faq-image-label">A caring place to begin</span></div>
          <div><SectionHeading eyebrow="Parent Information" title={<>Frequently asked <em>questions.</em></>} description="The answers below are temporary placeholder copy and will remain until the school approves final responses." /><FaqAccordion items={questions} /></div>
        </div>
        <div className="container faq-page-cta"><p>Still have questions? Our team can help.</p><Link href="/contact-us" className="button">Ask More Questions <ArrowRight size={17} /></Link></div>
      </section>
      <section className="admission-banner compact-banner"><div className="container admission-banner-inner"><div><span className="eyebrow eyebrow-light"><i /> New beginnings, bright futures</span><h2>Admissions are <em>going on!</em></h2><p>Enquire about the 2027–2028 admission process and available programmes.</p></div><Link href="/#enquiry" className="button button-light">Enroll Now <ArrowRight size={17} /></Link></div></section>
    </>
  );
}

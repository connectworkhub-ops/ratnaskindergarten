import PageHero from "../../components/PageHero";
import SectionHeading from "../../components/SectionHeading";
import EnquiryForm from "../../components/EnquiryForm";
import { Clock, Mail, MapPin, Phone, ExternalLink } from "lucide-react";

export const metadata = {
  title: "Contact Us | Ratna's Kindergarten",
  description:
    "Contact Ratna's Kindergarten in Panvel, Navi Mumbai for admission and school enquiries.",
};

export default function ContactUsPage() {
  return (
    <>
      <PageHero
        eyebrow="CONTACT RATNA’S KINDERGARTEN"
        title="Reach out to learn more"
        description="Questions about admissions or our kindergarten? Find our contact details or share an enquiry with the school."
        image="/ratna-assets/media/2026/07/p-img1.png"
        imageAlt="Adult and children sharing a table activity"
      />

      <section className="section contact-section">
        <div className="container">
          <SectionHeading
            eyebrow="Get in Touch"
            title={
              <>
                We’re here to help your family <em>take the next step.</em>
              </>
            }
            description="Connect with Ratna’s Kindergarten for information about programmes, school visits and admissions."
          />

          <div className="contact-details-grid">
            <article className="contact-detail-card contact-phone">
              <span aria-hidden="true"><Phone size={30} strokeWidth={2.1} /></span>
              <div>
                <h3>Phone No.</h3>
                <a href="tel:+918879023377">+91 8879023377</a>
              </div>
            </article>

            <article className="contact-detail-card contact-mail">
              <span aria-hidden="true"><Mail size={30} strokeWidth={2.1} /></span>
              <div>
                <h3>Mail Address</h3>
                <a href="mailto:connect.workhub@gmail.com">connect.workhub@gmail.com</a>
              </div>
            </article>

            <article className="contact-detail-card contact-address">
              <span aria-hidden="true"><MapPin size={30} strokeWidth={2.1} /></span>
              <div>
                <h3>Office Address</h3>
                <p>Ratna’s Kindergarten, Sector 11, New Panvel, Navi Mumbai - 410206</p>
                <a
                  className="detail-map-link"
                  href="https://maps.app.goo.gl/QstHs6A7ZCrmYhJg7"
                  target="_blank"
                  rel="noreferrer"
                >
                  Open map <ExternalLink size={15} />
                </a>
              </div>
            </article>

            <article className="contact-detail-card contact-hours">
              <span aria-hidden="true"><Clock size={30} strokeWidth={2.1} /></span>
              <div>
                <h3>Opening Hours</h3>
                <p>Mon – Fri (9 AM–9 PM)<br />Sunday – Closed</p>
              </div>
            </article>
          </div>

          <div className="contact-main-grid">
            <div className="contact-location-column">
              <div className="contact-map">
                <iframe
                  title="Ratna's Kindergarten location map"
                  src="https://www.google.com/maps?q=18.9994843%2C73.1238553&z=17&output=embed"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>

              {/* The bee sits in the open space directly below the map. */}
              <div className="contact-bee-area" aria-hidden="true">
                <img
                  className="contact-bee-doodle"
                  src="/illustrations/contact-bee-trail.png"
                  alt=""
                  loading="lazy"
                />
              </div>
            </div>

            <EnquiryForm contact />
          </div>

        </div>
      </section>
    </>
  );
}

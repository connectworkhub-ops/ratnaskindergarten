import {
  Phone,
  Mail,
  MapPin,
  Clock,
  ExternalLink,
} from "lucide-react";

export default function ContactUsPage() {
  return (
    <main className="contact-page">
      <section className="contact-section section" aria-labelledby="contact-page-title">
        <div className="container">
          <header className="section-heading">
            <span className="eyebrow">
              <i aria-hidden="true" />
              Get in touch
            </span>
            <h1 id="contact-page-title">
              Contact <em>Us</em>
            </h1>
            <p>
              We’d love to hear from you. Reach out for admissions, programmes
              or any other queries.
            </p>
          </header>

          <div className="contact-layout">
            <div className="contact-details">
              <div className="contact-details-grid">
                <article className="contact-detail-card contact-phone">
                  <span aria-hidden="true"><Phone size={22} strokeWidth={1.8} /></span>
                  <div>
                    <h3>Phone No</h3>
                    <a href="tel:+918879023377">+91 88790 23377</a>
                  </div>
                </article>

                <article className="contact-detail-card contact-mail">
                  <span aria-hidden="true"><Mail size={22} strokeWidth={1.8} /></span>
                  <div>
                    <h3>Mail Address</h3>
                    <a href="mailto:connect.workhub@gmail.com">connect.workhub@gmail.com</a>
                  </div>
                </article>

                <article className="contact-detail-card contact-address">
                  <span aria-hidden="true"><MapPin size={22} strokeWidth={1.8} /></span>
                  <div>
                    <h3>Office Address</h3>
                    <p>Ratna’s Kindergarten, Panvel,<br />Navi Mumbai</p>
                    <a
                      className="detail-map-link"
                      href="https://maps.app.goo.gl/QstHs6A7ZCrmYhJg7"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Open map <ExternalLink size={14} />
                    </a>
                  </div>
                </article>

                <article className="contact-detail-card contact-hours">
                  <span aria-hidden="true"><Clock size={22} strokeWidth={1.8} /></span>
                  <div>
                    <h3>Opening Hour</h3>
                    <p>Mon - Fri (9am-9pm), Sun - Closed</p>
                  </div>
                </article>
              </div>

              <div className="contact-bee-area" aria-hidden="true">
                <img
                  className="contact-bee-doodle"
                  src="/illustrations/contact-bee-trail.png"
                  alt=""
                  loading="lazy"
                />
              </div>
            </div>
          </div>

          <section className="contact-map-section" aria-labelledby="contact-map-title">
            <h2 className="contact-map-heading" id="contact-map-title">Find us in Panvel</h2>
            <div className="contact-map">
              <iframe
                title="Ratna's Kindergarten location map"
                src="https://www.google.com/maps?q=18.9994843%2C73.1238553&z=17&output=embed"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </section>
        </div>
      </section>
    </main>
  );
}

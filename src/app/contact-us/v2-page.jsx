import {
  Phone,
  Mail,
  MapPin,
  Clock,
  ExternalLink
} from "lucide-react";

export default function ContactUsPage() {
  return (
    <main>
      {/* Existing Contact Us page content */}

      {/* Contact details block goes here */}

      {/* Existing enquiry form and map */}
    </main>
  );
}

<div className="contact-details">
  <div className="contact-details-grid">
    <article className="contact-detail-card contact-phone">
      <span><Phone size={22} /></span>
      <div>
        <h3>Phone No</h3>
        <a href="tel:+918879023377">+91 8879023377</a>
      </div>
    </article>

    <article className="contact-detail-card contact-mail">
      <span><Mail size={22} /></span>
      <div>
        <h3>Mail Address</h3>
        <a href="mailto:connect.workhub@gmail.com">connect.workhub@gmail.com</a>
      </div>
    </article>

    <article className="contact-detail-card contact-address">
      <span><MapPin size={22} /></span>
      <div>
        <h3>Office Address</h3>
        <p>Ratna’s Kindergarten, Panvel,<br />Navi Mumbai</p>
        <a className="detail-map-link" href="https://maps.app.goo.gl/QstHs6A7ZCrmYhJg7" target="_blank" rel="noreferrer">
          Open map <ExternalLink size={14} />
        </a>
      </div>
    </article>

    <article className="contact-detail-card contact-hours">
      <span><Clock size={22} /></span>
      <div>
        <h3>Opening Hour</h3>
        <p>Mon - Fri (9am-9pm), Sun - Closed</p>
      </div>
    </article>
  </div>

  <div className="contact-bee-area" aria-hidden="true">
    <img className="contact-bee-doodle" src="/illustrations/contact-bee-trail.png" alt="" />
  </div>

  <div className="contact-map">
    <iframe
      title="Ratna's Kindergarten location map"
      src="https://www.google.com/maps?q=18.9994843%2C73.1238553&z=17&output=embed"
      loading="lazy"
      referrerPolicy="no-referrer-when-downgrade"
    />
  </div>
</div>
import Link from "next/link";
import { MapPin, Phone, Mail, Clock, ArrowUpRight } from "lucide-react";

const quickLinks = [
  ["Home", "/"],
  ["Our Educators", "/our-educators"],
  ["Parent Feedback", "/parent-feedback"],
  ["Gallery", "/gallery"],
  ["FAQs", "/faq"],
  ["Contact Us", "/contact-us"],
];

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container footer-main">
        <div className="footer-brand-block">
          <Link href="/" aria-label="Ratna's Kindergarten home">
            <img src="/logo/ratnas-kindergarten-white.png" alt="Ratna's Kindergarten" className="footer-logo" />
          </Link>
          <p>A warm, encouraging place for little learners to explore, create and grow.</p>
          <span className="footer-location-pill"><MapPin size={14} /> Panvel, Navi Mumbai</span>
        </div>
        <div className="footer-links">
          <h2>Explore</h2>
          {quickLinks.map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}
        </div>
        <div className="footer-contact">
          <h2>Get in touch</h2>
          <a href="tel:+918879023377"><Phone size={16} /> +91 88790 23377</a>
          <a href="mailto:connect.workhub@gmail.com"><Mail size={16} /> connect.workhub@gmail.com</a>
          <a href="https://maps.app.goo.gl/QstHs6A7ZCrmYhJg7" target="_blank" rel="noreferrer"><MapPin size={16} /> Ratna’s Kindergarten, Panvel</a>
          <p style={{ fontSize: "15px" }}><Clock size={16} /> Mon–Fri, 9 AM–9 PM<br /><span>Sunday: Closed</span></p>
          <Link className="footer-contact-link" href="/contact-us">Contact the school <ArrowUpRight size={15} /></Link>
        </div>
      </div>
      <div className="footer-bottom">
        <div className="container footer-bottom-inner">
          <span>© {new Date().getFullYear()} Ratna’s Kindergarten. All rights reserved.</span>
          <span><a href="https://connect-workhub.cwhstudio.workers.dev/">Powered by Connect Workhub</a></span>
        </div>
      </div>
    </footer>
  );
}

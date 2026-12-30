	import Link from "next/link";
import { ArrowRight, ArrowUpRight, BookOpen, HeartHandshake, Palette, ShieldCheck, Sparkles, Star, Sun, Users, Shapes, PencilRuler } from "lucide-react";
import SectionHeading from "../components/SectionHeading";
import EnquiryForm from "../components/EnquiryForm";
import FaqAccordion, { FAQ_ANSWER } from "../components/FaqAccordion";

const programmes = [
  {
    name: "Playgroup",
    age: "2–3 years",
    text: "A gentle first step into friendships, sensory play, new routines and joyful discovery.",
    tone: "peach",
    image: "/images/programmes/playgroup.webp",
    imageAlt: "Young children building colourful blocks together during play-based learning",
    icon: <Sun size={25} strokeWidth={1.8} />,
    doodle: <Shapes size={37} strokeWidth={1.6} />,
  },
  {
    name: "Nursery",
    age: "3–4 years",
    text: "Curiosity grows through stories, creative expression and hands-on experiences.",
    tone: "yellow",
    image: "/images/programmes/nursery.webp",
    imageAlt: "Preschool children sharing a picture book in a bright classroom",
    icon: <Shapes size={25} strokeWidth={1.8} />,
    doodle: <Palette size={37} strokeWidth={1.6} />,
  },
  {
    name: "Junior KG",
    age: "4–5 years",
    text: "Developing early literacy, numeracy, communication and confidence through guided activities.",
    tone: "blue",
    image: "/images/programmes/junior-kg.webp",
    imageAlt: "Children learning letters and numbers with colourful flashcards",
    icon: <BookOpen size={25} strokeWidth={1.8} />,
    doodle: <Sparkles size={37} strokeWidth={1.6} />,
  },
  {
    name: "Senior KG",
    age: "5–6 years",
    text: "Designed for children aged 5–6 years. Programme details can be discussed with the school.",
    tone: "green",
    image: "/images/programmes/senior-kg.webp",
    imageAlt: "Children exploring a supervised hands-on science activity together",
    icon: <PencilRuler size={25} strokeWidth={1.8} />,
    doodle: <Star size={37} strokeWidth={1.6} />,
  },
];

const whyChoose = [
  { title: "Safe & Nurturing Environment", text: "We provide a warm, secure, and welcoming space where every child feels valued, supported, and confident to explore, learn, and grow.", icon: <ShieldCheck />, tone: "coral" },
  { title: "Play-Based Learning", text: "Our engaging curriculum combines hands-on activities, creativity, and guided exploration to make learning enjoyable.", icon: <Palette />, tone: "yellow" },
  { title: "Caring Educators", text: "Our dedicated teachers inspire curiosity, encourage independence, and support each child's unique development.", icon: <HeartHandshake />, tone: "blue" },
];

const faqs = [
  "Which age groups and programmes are offered at Ratna’s Kindergarten?",
  "What learning approach does Ratna’s Kindergarten follow?",
  "How does the school support children’s safety and wellbeing?",
  "How can I learn about school timings and daily routines?",
  "Can parents visit the kindergarten before admission?",
].map((question) => ({ question, answer: FAQ_ANSWER }));

const galleryPreview = [
  ["/images/gallery/g-img2-550x552.jpg", "Educator helping two young children with a hands-on table activity"],
  ["/images/gallery/g-img3-550x739.jpg", "Young girl sitting at a classroom table during a learning activity"],
  ["/images/gallery/g-img5-550x552.jpg", "Educator guiding a young child through a craft activity"],
  ["/images/gallery/g-img8-550x739.jpg", "Group of children smiling together in a classroom"],
];

export default function Home() {
  return (
    <>
      <section className="home-hero" id="home">
        <div className="hero-soft-shape shape-one" aria-hidden="true" />
        <div className="hero-soft-shape shape-two" aria-hidden="true" />
        <div className="container home-hero-grid">
          <div className="home-hero-copy">
            <span className="eyebrow"><i /> Growing Together, Learning Forever</span>
            <h1>Helping little learners discover <em>their dreams.</em></h1>
            <p>Give your child a warm, encouraging place to explore, create and grow. At Ratna's Kindergarten, every little step is part of a big journey.</p>
            <div className="hero-actions">
              <Link href="#enquiry" className="button">Request Admission <ArrowRight size={17} /></Link>
              <Link href="#about" className="text-link">Discover our school <span><ArrowUpRight size={16} /></span></Link>
            </div>
            <div className="hero-assurance"><span className="assurance-icon"><HeartHandshake size={19} /></span><span><b>A caring start for every child</b><small>Playgroup to Senior KG · Panvel</small></span></div>
          </div>
          <div className="home-hero-media" aria-label="Children enjoying a classroom learning activity">
            <div className="hero-image-main"><img src="/ratna-assets/media/2026/08/h1-img5.jpg" alt="Children smiling together during a kindergarten activity" /></div>
            <div className="hero-image-float"><img src="/ratna-assets/media/2026/08/sv-img1.png" alt="Young child drawing with colourful markers at a classroom table" /></div>
            <div className="hero-image-small"><img src="/ratna-assets/media/2026/07/ab-img1-767x727.jpg" alt="Two children exploring a hands-on art activity" /></div>
            <div className="hero-note"><Sparkles size={17} /><span>Little steps,<br /><b>big discoveries</b></span></div>
            <span className="hero-doodle doodle-star" aria-hidden="true">✳</span>
            <span className="hero-doodle doodle-sun" aria-hidden="true">✿</span>
          </div>
        </div>
        <div className="container hero-bottom-line"><span style={{ color: "#f00459" }}>PLAY</span><i /><span style={{ color: "#0297a8" }}>LEARN</span><i /><span style={{ color: "#fcb002" }}>CREATE</span><i /><span style={{ color: "#8fbd1f" }}>GROW</span></div>
      </section>

      <section className="intro-band">
		  <span className="intro-cloud intro-cloud-left" aria-hidden="true" />
		  <span className="intro-cloud intro-cloud-left-small" aria-hidden="true" />
		  <span className="intro-cloud intro-cloud-right" aria-hidden="true" />
		  <span className="intro-cloud intro-cloud-right-small" aria-hidden="true" />

		  <div className="container intro-band-inner">

			<img
			  className="intro-children-image"
			  src="/illustrations/five-children-intro.webp"
			  alt="Five cheerful children holding hands"
			  width="2048"
			  height="890"
			/>

			<p className="intro-band-statement">
			  Creating a <span className="intro-blue">Safe</span>,{" "}
			  <span className="intro-green">Caring</span>, and{" "}
			  <span className="intro-purple">Inspiring</span>
			  <br className="intro-desktop-break" />

			  Environment Where Every Child Can Learn
			  <br className="intro-desktop-break" />

			  with <span className="intro-pink">Confidence</span>, Explore with{" "}
			  <span className="intro-yellow">Curiosity</span>, Grow
			  <br className="intro-desktop-break" />

			  with Purpose, and <span className="intro-coral">Dream</span>{" "}
			  Without Limits
			</p>

		  </div>
		</section>

      <section className="section about-section" id="about">
        <div className="container about-grid">
          <div className="about-photo-stack">
            <img className="about-photo-main" src="/ratna-assets/media/2026/07/ab-img2-767x727.jpg" alt="Educator guiding a child through a creative classroom activity" />
            <img className="about-photo-overlap" src="/ratna-assets/media/2026/08/sv2-img2.jpg" alt="Educator leading a small-group learning activity with children" />
            <span className="about-photo-badge"><b>Every child</b><br />is unique</span>
          </div>
          <div className="about-copy">
            <SectionHeading eyebrow="About Ratna’s Kindergarten" title={<>Building strong foundations for <em>bright futures.</em></>} />
            <p>At Ratna's Kindergarten, we believe every child is unique, curious and full of potential. We provide a warm, encouraging early-learning environment where children can explore, create, connect and grow. Through play-based experiences, hands-on activities and age-appropriate learning, we nurture communication, creativity, confidence and social development.</p>
            <Link href="/our-educators" className="text-link">Meet our educators <span><ArrowUpRight size={16} /></span></Link>
          </div>
        </div>
      </section>

      <section className="mission-section" id="mission-vision">
        <div className="container">
          <SectionHeading eyebrow="Our Purpose" title={<>A strong beginning starts with <em>care and purpose.</em></>} align="center" />
          <div className="mission-grid">
            <article className="mission-card">
              <span className="mission-icon"><HeartHandshake size={23} /></span>
              <div><h3>Our Mission</h3><p>At Ratna's Kindergarten, our mission is to provide a safe, caring, and inspiring environment where every child feels valued, respected, and encouraged to reach their full potential. We are committed to nurturing curiosity, creativity, confidence, and kindness through engaging, play-based learning experiences that support each child's intellectual, social, emotional, and physical development.</p></div>
            </article>
            <article className="vision-card">
              <span className="mission-icon"><Star size={23} /></span>
              <div><h3>Our Vision</h3><p>At Ratna's Kindergarten, our vision is to inspire a generation of confident, compassionate, and lifelong learners. We aspire to be a trusted early learning community where every child is encouraged to explore, imagine, and grow in a safe, inclusive, and joyful environment. We aim to help children build the skills, values, and confidence they need to thrive in school and beyond.</p></div>
            </article>
          </div>
        </div>
      </section>

      <section className="section why-section">
        <div className="container">
          <SectionHeading eyebrow="Why Choose Us" title={<>A joyful place to learn, <em>belong and grow.</em></>} description="We focus on the early experiences that help children feel confident, supported and ready to explore." align="center" />
          <div className="why-grid">
            {whyChoose.map((item) => <article className="why-card" key={item.title}><span className={`why-icon ${item.tone}`}>{item.icon}</span><h3>{item.title}</h3><p>{item.text}</p></article>)}
          </div>
        </div>
      </section>

      <section className="section programmes-section" id="programs">
        <div className="container">
          <div className="section-heading-row"><SectionHeading eyebrow="Our Educational Programmes" title={<>Learning experiences for <em>every little stage.</em></>} description="Age-appropriate programmes from Playgroup to Senior KG." /><Link href="/#enquiry" className="text-link">Enquire about admissions <span><ArrowUpRight size={16} /></span></Link></div>
          <div className="programme-grid">
			  {programmes.map((item, index) => (
				<article className={`programme-card ${item.tone}`} key={item.name}>
				  <div className="programme-card-media">
					<img
					  src={item.image}
					  alt={item.imageAlt}
					  loading={index === 0 ? "eager" : "lazy"}
					  decoding="async"
					/>
					<span className="programme-card-image-shade" aria-hidden="true" />
					<div className="programme-card-meta">
					  <span className="programme-card-number">0{index + 1}</span>
					  <span className="programme-card-age">{item.age}</span>
					</div>
					<span className="programme-card-image-doodle" aria-hidden="true">{item.icon}</span>
					<span className="programme-card-wave programme-card-wave-back" aria-hidden="true" />
					<span className="programme-card-wave programme-card-wave-front" aria-hidden="true" />
				  </div>

				  <div className="programme-card-content">
					<h3>{item.name}</h3>
					<p>{item.text}</p>
					<div className="programme-card-footer">
					  <span className="programme-card-doodle" aria-hidden="true">{item.doodle}</span>
					  <Link className="programme-card-arrow" href="/#enquiry" aria-label={`Enquire about ${item.name}`}>
						<ArrowUpRight size={19} />
					  </Link>
					</div>
				  </div>
				</article>
			  ))}
			</div>
        </div>
      </section>

      <section className="admission-banner">
        <div className="container admission-banner-inner">
          <div><span className="eyebrow eyebrow-light"><i /> New beginnings, bright futures</span><h2>Admissions are <em>going on!</em></h2><p>Take the first step towards a bright beginning. Enquire with Ratna's Kindergarten about the 2027–2028 admission process and available programmes.</p></div>
          <Link href="#enquiry" className="button button-light">Enroll Now <ArrowRight size={17} /></Link>
          <span className="admission-doodle" aria-hidden="true">✿</span>
        </div>
      </section>

      <section className="section educators-preview" id="educators">
        <div className="container">
          <div className="section-heading-row"><SectionHeading eyebrow="Caring Educators" title={<>The caring educators at <em>Ratna’s.</em></>} description="Our educators help create a safe, supportive and inspiring learning environment where every child is encouraged to explore, grow, build confidence and develop a lifelong love for learning." /><Link href="/our-educators" className="text-link">Meet our educators <span><ArrowUpRight size={16} /></span></Link></div>
          <div className="educator-directory-grid">
            {[
              ["/ratna-assets/media/2026/07/ab-img6-700x710.jpg", "Educator 01"],
              ["/ratna-assets/media/2026/07/ab-img7-700x710.jpg", "Educator 02"],
              ["/ratna-assets/media/2026/07/ab-img8-700x710.jpg", "Educator 03"],
              ["/ratna-assets/media/2026/09/team-img6-700x710.jpg", "Educator 04"],
            ].map(([image, label], index) => (
              <article className="educator-directory-card" key={label}>
                <div className="educator-directory-photo">
                  <img
                    src={image}
                    alt={`Temporary educator portrait ${index + 1}; replace with an approved school team photo`}
                    loading="lazy"
                    decoding="async"
                  />
                  <span>{String(index + 1).padStart(2, "0")}</span>
                </div>
                <div className="educator-directory-info">
                  <h3>{label}</h3>
                  <p>Profile details to be confirmed</p>
                </div>
              </article>
            ))}
          </div>
          <p className="temporary-image-note">Educator portraits are temporary placeholder images and should be replaced with approved school photographs.</p>
        </div>
      </section>

      <section className="section parent-preview-section">
        <div className="container parent-preview-grid">
          <div className="parent-preview-photo"><img src="/images/gallery/g-img8-550x739.jpg" alt="Children smiling together in a classroom" /></div>
          <div className="parent-preview-copy"><span className="eyebrow"><i /> Our Parents’ Feedback</span><h2>Words from our <em>parent community.</em></h2><p>Families are an important part of the Ratna's Kindergarten community. Parent feedback and approved testimonials will be shared here.</p><Link href="/parent-feedback" className="button">Parent Feedback <ArrowRight size={17} /></Link></div>
        </div>
      </section>

      <section className="section enrolment-section" id="enquiry">
        <div className="container enrolment-grid">
          <div className="enrolment-copy"><SectionHeading eyebrow="Enrollment Request" title={<>Take the first step toward a <em>bright future.</em></>} description="Share your details and the programme you are interested in. Our team can help you with the next steps for the 2027–2028 academic year." /><div className="enrolment-points"><span><ShieldCheck size={18} /> A warm and caring environment</span><span><BookOpen size={18} /> Playgroup to Senior KG</span><span><Users size={18} /> A community that grows together</span></div></div>
          <EnquiryForm />
        </div>
      </section>

      <section className="section home-faq-section">
        <div className="container home-faq-grid">
          <div className="home-faq-visual"><img src="/ratna-assets/media/2026/08/sv-img4.png" alt="Educator engaging a small group of children in a classroom" /><span className="faq-visual-note">Curious minds<br /><b>welcome here</b></span></div>
          <div><SectionHeading eyebrow="Need to Know" title={<>Frequently asked <em>questions.</em></>} description="A few quick answers for families exploring Ratna’s Kindergarten." /><FaqAccordion items={faqs} /><Link href="/faq" className="text-link faq-more-link">Ask more questions <span><ArrowUpRight size={16} /></span></Link></div>
        </div>
      </section>

      <section className="section learning-section" id="news">
        <div className="container">
          <SectionHeading eyebrow="Ratna’s Kindergarten Updates" title={<>Learning, discovery & <em>school moments.</em></>} description="Explore learning ideas, classroom activities and updates from the Ratna's Kindergarten community." align="center" />
          <div className="learning-grid">
            {[
              ["/ratna-assets/media/2026/08/post5-790x500.jpg", "The Importance of Play-Based Learning in Early Childhood", "SCHOOL"],
              ["/ratna-assets/media/2026/08/post6-790x500.jpg", "Simple Activities That Encourage Creativity at Home", "TEACHING"],
              ["/ratna-assets/media/2026/08/post7-790x500.jpg", "Building Confidence Through Everyday Learning", "GROWTH"],
            ].map(([image, title, tag]) => <article className="learning-card" key={title}><img src={image} alt="Temporary learning and classroom image" /><div><span>{tag}</span><h3>{title}</h3></div></article>)}
          </div>
          <p className="temporary-image-note">Story artwork is temporary and will be reviewed with the final free-image replacement set.</p>
        </div>
      </section>
    </>
  );
}

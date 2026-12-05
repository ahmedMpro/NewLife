import { useState } from "react";
import { createRoot } from "react-dom/client";
import GlowOrb from "./GlowOrb.jsx";
import "./styles.css";

const whatsappNumber = (import.meta.env.VITE_WHATSAPP_NUMBER || "201200018625").replace(
  /\D/g,
  "",
);
const createWhatsAppLink = (message = "Hello New Life Beauty Clinic, I’d like to ask about booking an appointment.") =>
  `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
const whatsappLink = createWhatsAppLink();

const services = [
  {
    number: "01",
    icon: "sparkle",
    title: "Personalized skin consultation",
    description:
      "A thoughtful conversation about your skin, your routine, and the care that feels right for you.",
  },
  {
    number: "02",
    icon: "drop",
    title: "Glow & hydration facial",
    description:
      "A relaxing facial experience designed around comfort, care, and a fresh, hydrated feeling.",
  },
  {
    number: "03",
    icon: "flower",
    title: "Targeted skin treatment",
    description:
      "A personal approach to your skin goals, with a treatment plan tailored to your consultation.",
  },
  {
    number: "04",
    icon: "heart",
    title: "Beauty & wellness care",
    description:
      "Make a little room for yourself with considered beauty care in a calm, welcoming setting.",
  },
];

function BrandMark() {
  return (
    <a className="brand" href="#home" aria-label="New Life Beauty Clinic home">
      <span className="brand-mark" aria-hidden="true">
        <img src="/clinic-brand.png" alt="" />
      </span>
      <span className="brand-wordmark">
        <strong>New Life</strong>
        <span>BEAUTY CLINIC</span>
      </span>
    </a>
  );
}

function ArrowIcon({ diagonal = false }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 20 20"
      fill="none"
      className="arrow-icon"
    >
      {diagonal ? (
        <path d="M5 15 15 5M6 5h9v9" />
      ) : (
        <path d="M3.5 10h12m-5-5 5 5-5 5" />
      )}
    </svg>
  );
}

function ServiceIcon({ name }) {
  const paths = {
    sparkle: (
      <>
        <path d="M12 3 13.8 8.2 19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3Z" />
        <path d="m5 15 .8 2.2L8 18l-2.2.8L5 21l-.8-2.2L2 18l2.2-.8L5 15Z" />
      </>
    ),
    drop: <path d="M12 3s-6.5 7.1-6.5 11a6.5 6.5 0 0 0 13 0c0-3.9-6.5-11-6.5-11Z" />,
    flower: (
      <>
        <path d="M12 12c-1.8-2.7-5.1-2.4-5.1.1 0 1.5 1.5 2.2 5.1 2.1 3.6.1 5.1-.6 5.1-2.1 0-2.5-3.3-2.8-5.1-.1Z" />
        <path d="M12 12c2.7-1.8 2.4-5.1-.1-5.1-1.5 0-2.2 1.5-2.1 5.1-.1 3.6.6 5.1 2.1 5.1 2.5 0 2.8-3.3.1-5.1Z" />
        <circle cx="12" cy="12" r="1.2" />
      </>
    ),
    heart: <path d="M20.8 8.7c0 4.2-8.8 10-8.8 10s-8.8-5.8-8.8-10A4.7 4.7 0 0 1 12 6.1a4.7 4.7 0 0 1 8.8 2.6Z" />,
  };

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="service-icon"
    >
      {paths[name]}
    </svg>
  );
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="site-header">
      <div className="shell header-inner">
        <BrandMark />
        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span />
          <span />
        </button>
        <nav className={`main-nav${menuOpen ? " main-nav--open" : ""}`}>
          <a href="#services" onClick={closeMenu}>Our care</a>
          <a href="#about" onClick={closeMenu}>Our approach</a>
          <a href="#booking" onClick={closeMenu}>Contact</a>
        </nav>
        <a
          className="button button--small header-book"
          href={whatsappLink}
          target="_blank"
          rel="noreferrer"
        >
          Book on WhatsApp <ArrowIcon diagonal />
        </a>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero shell" id="home">
      <div className="hero-copy">
        <div className="eyebrow"><span /> YOUR SKIN, YOUR KIND OF CARE</div>
        <h1>Feel good in <em>your skin.</em></h1>
        <p className="hero-description">
          A little more care. A little more you. Discover thoughtful skincare
          and beauty experiences, made personal at New Life Beauty Clinic.
        </p>
        <div className="hero-actions">
          <a className="button" href={whatsappLink} target="_blank" rel="noreferrer">
            Book your visit <ArrowIcon diagonal />
          </a>
          <a className="text-link" href="#services">
            Explore our care <ArrowIcon />
          </a>
        </div>
        <div className="hero-note">
          <span className="note-line" />
          <span>Take a moment. Make it yours.</span>
        </div>
      </div>

      <div className="hero-visual">
        <GlowOrb />
        <div className="hero-image-frame">
          <img
            src="/clinic-brand.png"
            alt="New Life Beauty Clinic's original beauty and skincare artwork"
            fetchPriority="high"
          />
          <div className="image-caption">
            <span className="caption-icon"><ServiceIcon name="sparkle" /></span>
            <span>
              <strong>Care that feels like you</strong>
              <small>Thoughtful skincare, a fresh start</small>
            </span>
          </div>
        </div>
        <div className="hero-stamp">
          <span>YOUR MOMENT</span>
          <strong>to glow</strong>
          <svg viewBox="0 0 64 12" aria-hidden="true">
            <path d="M2 7c9-7 17 7 28 0s17 7 32 0" />
          </svg>
        </div>
        <span className="visual-dot visual-dot--one" />
        <span className="visual-dot visual-dot--two" />
      </div>
      <a className="scroll-cue" href="#services">
        <span>SCROLL TO DISCOVER</span>
        <span className="scroll-line" />
      </a>
    </section>
  );
}

function IntroStrip() {
  return (
    <div className="intro-strip" aria-label="Clinic values">
      <div className="shell intro-inner">
        <span>PERSONAL CARE</span><i />
        <span>SKIN-LED APPROACH</span><i />
        <span>A MOMENT FOR YOU</span><i />
        <span>YOUR NATURAL GLOW</span>
      </div>
    </div>
  );
}

function Services() {
  return (
    <section className="section services-section" id="services">
      <div className="shell">
        <div className="section-heading">
          <div>
            <div className="eyebrow"><span /> A LITTLE CARE GOES A LONG WAY</div>
            <h2>Find the care <em>for you.</em></h2>
          </div>
          <p>
            Every skin story is different. Start with a conversation, and
            we’ll help you find an experience that feels right.
          </p>
        </div>
        <div className="service-grid">
          {services.map((service) => (
            <article className="service-card" key={service.number}>
              <div className="service-card-top">
                <span className="service-icon-wrap"><ServiceIcon name={service.icon} /></span>
                <span className="service-number">{service.number}</span>
              </div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <a
                className="card-link"
                href={createWhatsAppLink(
                  `Hello New Life Beauty Clinic, I’m interested in ${service.title}. Could you tell me more?`,
                )}
                target="_blank"
                rel="noreferrer"
                aria-label={`Ask us about ${service.title} on WhatsApp`}
              >
                Ask us about this <ArrowIcon diagonal />
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section className="about-section" id="about">
      <div className="shell about-layout">
        <div className="about-art">
          <div className="about-art-inner">
            <div className="about-art-ring" />
            <span className="about-flower">✳</span>
            <div className="about-art-copy">
              <span>THE NEW LIFE WAY</span>
              <strong>Skin care,<br />with a softer touch.</strong>
              <small>Personal. Considered. Yours.</small>
            </div>
            <span className="about-art-orbit" />
          </div>
          <span className="about-caption">A little space to feel like yourself.</span>
        </div>
        <div className="about-copy">
          <div className="eyebrow"><span /> A FRESH WAY TO FEEL GOOD</div>
          <h2>Good skin days<br />start with <em>good care.</em></h2>
          <p>
            At New Life Beauty Clinic, we believe skincare should feel as good
            as it looks. We take time to understand what you’re looking for and
            make your visit feel welcoming, unrushed, and uniquely yours.
          </p>
          <p>
            Whether you’re here for a first conversation or a moment of
            self-care, we’re here to help you feel comfortable in your own skin.
          </p>
          <a className="text-link about-link" href="#booking">
            Let’s talk about your skin <ArrowIcon />
          </a>
        </div>
      </div>
    </section>
  );
}

function Booking() {
  const [status, setStatus] = useState({ state: "idle", message: "" });

  async function handleSubmit(event) {
    event.preventDefault();
    setStatus({ state: "sending", message: "" });

    const form = event.currentTarget;
    const formData = new FormData(form);
    const payload = Object.fromEntries(formData.entries());

    try {
      const response = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "We couldn’t send your request. Please try again.");
      }

      form.reset();
      setStatus({ state: "success", message: result.message });
    } catch (error) {
      setStatus({
        state: "error",
        message:
          error instanceof TypeError
            ? "We couldn’t reach the clinic just now. Please try WhatsApp instead."
            : error.message,
      });
    }
  }

  return (
    <section className="booking-section" id="booking">
      <div className="shell booking-layout">
        <div className="booking-copy">
          <div className="eyebrow"><span /> YOUR NEXT STEP</div>
          <h2>Let’s make time<br />for <em>you.</em></h2>
          <p>
            Tell us a little about what you’re looking for. We’ll be in touch
            to help you find a time that works.
          </p>
          <a className="whatsapp-contact" href={whatsappLink} target="_blank" rel="noreferrer">
            <span className="whatsapp-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none">
                <path d="M20 11.6a8 8 0 0 1-11.8 7l-4.2 1.1 1.1-4.1A8 8 0 1 1 20 11.6Z" />
                <path d="M9 8.5c.3-.5.6-.5.9-.5h.3c.2 0 .4.1.5.4l.7 1.6c.1.2.1.4 0 .6l-.5.6c-.2.2-.2.4 0 .7.5.8 1.1 1.4 1.9 1.8.2.1.4.1.6-.1l.7-.8c.2-.2.4-.2.7-.1l1.5.7c.3.1.4.3.4.5 0 .3-.2 1.1-.7 1.5-.5.4-1.2.6-1.9.4-1.1-.2-2.5-.9-3.7-2.1-1-1-1.8-2.3-2-3.3-.2-.8 0-1.4.6-1.9Z" />
              </svg>
            </span>
            <span>
              <small>Prefer to chat?</small>
              <strong>WhatsApp us: +20 12 0001 8625</strong>
            </span>
            <ArrowIcon diagonal />
          </a>
          <p className="booking-disclaimer">Your request is not a confirmed appointment. We’ll contact you to arrange a time.</p>
        </div>

        <form className="booking-form" onSubmit={handleSubmit}>
          <div className="form-heading">
            <span>BOOK A VISIT</span>
            <p>Share a few details and we’ll be in touch.</p>
          </div>
          <div className="form-grid">
            <label>
              Your name
              <input name="name" type="text" autoComplete="name" placeholder="How should we address you?" minLength="2" maxLength="80" required />
            </label>
            <label>
              Phone number
              <input name="phone" type="tel" autoComplete="tel" placeholder="+20 ..." minLength="7" maxLength="24" required />
            </label>
            <label className="form-wide">
              What are you interested in?
              <select name="service" defaultValue="" required>
                <option value="" disabled>Choose an experience</option>
                {services.map(({ title }) => <option key={title} value={title}>{title}</option>)}
              </select>
            </label>
            <label className="form-wide">
              Preferred date <span className="optional-label">Optional</span>
              <input name="preferredDate" type="date" />
            </label>
            <label className="form-wide">
              Anything you’d like us to know? <span className="optional-label">Optional</span>
              <textarea name="message" rows="3" maxLength="1000" placeholder="Tell us what you have in mind..." />
            </label>
          </div>
          <button className="button form-submit" type="submit" disabled={status.state === "sending"}>
            {status.state === "sending" ? "Sending your request..." : "Send appointment request"}
            {status.state !== "sending" && <ArrowIcon diagonal />}
          </button>
          {status.message && (
            <p className={`form-message form-message--${status.state}`} role="status">
              {status.message}
            </p>
          )}
        </form>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="shell footer-main">
        <div className="footer-brand">
          <BrandMark />
          <p>A little more care.<br />A little more you.</p>
        </div>
        <div className="footer-links">
          <span>EXPLORE</span>
          <a href="#services">Our care</a>
          <a href="#about">Our approach</a>
          <a href="#booking">Book a visit</a>
        </div>
        <div className="footer-links footer-contact">
          <span>GET IN TOUCH</span>
          <a href={whatsappLink} target="_blank" rel="noreferrer">WhatsApp: +20 12 0001 8625 <ArrowIcon diagonal /></a>
          <a href="#booking">Send an appointment request <ArrowIcon /></a>
        </div>
        <a className="back-top" href="#home" aria-label="Back to top">
          <ArrowIcon diagonal />
        </a>
      </div>
      <div className="shell footer-bottom">
        <span>© {new Date().getFullYear()} New Life Beauty Clinic. All rights reserved.</span>
        <span>Made with care, for your care.</span>
      </div>
    </footer>
  );
}

function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <IntroStrip />
        <Services />
        <About />
        <Booking />
      </main>
      <Footer />
    </>
  );
}

createRoot(document.getElementById("root")).render(<App />);

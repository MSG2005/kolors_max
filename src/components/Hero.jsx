import React from "react";

/* Lightweight, scalable SVG icons — no additional dependencies. */
function HeroIcon({ name }) {
  return (
    <svg
      className={`hero-icon hero-icon-${name}`}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {name === "calendar" && (
        <>
          <rect x="3" y="5" width="18" height="16" rx="2" />
          <path d="M16 3v4M8 3v4M3 10h18m-13 5 2.5 2.5L16 13" />
        </>
      )}
      {name === "play" && (
        <>
          <circle cx="12" cy="12" r="9.5" />
          <path d="m10 8 6 4-6 4Z" />
        </>
      )}
      {name === "arrow" && <path d="M7 17 17 7M7 7h10v10" />}
    </svg>
  );
}

export default function Hero() {
  return (
    <>
      {/* HERO SECTION */}
      <section id="home" className="hero" aria-labelledby="hero-title">
        <div className="hero-photo">
          <img
            src="/assets/option4-hero.webp"
            alt="Illustrative international patient arriving at a reception"
            fetchPriority="high"
          />
        </div>
        <div className="hero-shade" />

        <div className="hero-inner shell">
          <div className="hero-copy">
            <div className="eyebrow">For International Patients</div>

            <h1 id="hero-title">
              <span className="hero-title-line">Advanced Hair Restoration,</span>{" "}
              <span className="hero-title-line">Non-Invasive Weight Loss</span>{" "}
              <em className="hero-title-line">&amp; Skin Treatments in India</em>
            </h1>

            <p>
              Experience precision-driven hair transplantation, advanced aesthetic
              skin treatments, and doctor-supervised weight loss programs at
              Kolors Luxe India’s trusted destination for safe, affordable and
              result-oriented transformation.
            </p>

            {/* Both actions are now in the same row. */}
            <div className="hero-actions">
              <a className="button light hero-book" href="#contact">
                <HeroIcon name="calendar" />
                <span>Book Your Consultation</span>
              </a>

              <a className="button outline hero-watch" href="#stories">
                <HeroIcon name="play" />
                <span>Client Testimonials</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* TREATMENT NAVIGATION STRIP
      <div className="treatment-strip">
        <div className="shell">
          <div className="eyebrow">Our treatments</div>
          <div className="strip-links">
            <a href="#hair-restoration">
              Hair Restoration <HeroIcon name="arrow" />
            </a>
            <a href="#skin-treatments">
              Skin Treatments <HeroIcon name="arrow" />
            </a>
            <a href="#weight-management">
              Weight Management <HeroIcon name="arrow" />
            </a>
          </div>
        </div>
      </div> */}
    </>
  );
}

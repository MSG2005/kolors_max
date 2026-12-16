import React, { useCallback, useEffect, useRef, useState } from "react";
import "./WhyChoose.css";

const values = [
  {
    "title": "Two Decades of Expertise. A Legacy of Trust. ISO 9001:2015 Certified.",
    "description": "Backed by 20+ years of Kolors Healthcare heritage and expertise, with 55+ centres across four Southern Indian states. Kolors Healthcare holds ISO 9001:2015 certification for its quality management systems across its weight loss, skin and hair care clinics.",
    "image": "/assets/option4-clinician.webp",
    "alt": "Illustrative clinician consultation"
  },
  {
    "title": "Advanced Technology. Personalised Wellness. Clinical Safety.",
    "description": "Advanced treatment technologies, selected US FDA-cleared equipment and personalised wellness programmes supported by qualified healthcare professionals, applicable medical regulatory approvals and clinical safety protocols.",
    "image": "/assets/Dermatology_Skin_Analysis.png",
    "alt": "Illustrative skin assessment"
  },
  {
    "title": "Three Global Gateways. Premium Wellness. Exceptional Value.",
    "description": "Premium clinics in Hyderabad, Bengaluru and Chennai offer excellent international flight connectivity, competitive treatment costs and customised wellness packages. Complemented by optional accommodation, personalised meal arrangements, local transportation and leisure experiences, Kolors Luxe brings together quality wellness care, affordability, travel convenience and the warmth of Indian hospitality.",
    "image": "/assets/journey-06.png",
    "alt": "Illustrative travel planning"
  },
  {
    "title": "Global Standards. Significant Cost Advantage.",
    "description": "Access competitively priced wellness treatments in India, with potential cost savings of 50–70% compared to equivalent treatments in Western countries, subject to procedure-specific pricing comparisons.",
    "image": "/assets/journey-05.png",
    "alt": "Illustrative treatment cost estimation"
  },
  {
    "title": "From Touchdown to Take-off. Care Beyond Borders.",
    "description": "A thoughtfully coordinated wellness journey encompassing pre-travel consultations, personalised treatment planning, arrival assistance, warm hospitality, recovery guidance and continued post-return follow-up.",
    "image": "/assets/journey-10.png",
    "alt": "Illustrative follow-up consultation"
  }
];

function Arrow({ direction = "right" }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"
      aria-hidden="true" focusable="false">
      <path d={direction === "left" ? "M19 12H5m7-7-7 7 7 7" : "M5 12h14m-7-7 7 7-7 7"} />
    </svg>
  );
}

export default function WhyChoose() {
  const track = useRef(null);
  const [position, setPosition] = useState({ first: 1, last: 3, start: true, end: false });

  const sync = useCallback(() => {
    const el = track.current;
    if (!el) return;
    const bounds = el.getBoundingClientRect();
    const visible = Array.from(el.children).map((card, i) => {
      const r = card.getBoundingClientRect();
      const overlap = Math.min(r.right, bounds.right) - Math.max(r.left, bounds.left);
      return overlap >= r.width * 0.5 ? i + 1 : null;
    }).filter(Boolean);
    const next = {
      first: visible[0] || 1,
      last: visible[visible.length - 1] || 1,
      start: el.scrollLeft <= 2,
      end: el.scrollWidth - el.clientWidth - el.scrollLeft <= 2,
    };
    setPosition(prev => Object.keys(next).every(k => prev[k] === next[k]) ? prev : next);
  }, []);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    sync();
    const observer = new ResizeObserver(sync);
    observer.observe(el);
    return () => observer.disconnect();
  }, [sync]);

  const move = direction => {
    const el = track.current;
    if (!el || !el.children.length) return;
    const step = el.children.length > 1
      ? el.children[1].offsetLeft - el.children[0].offsetLeft
      : el.children[0].offsetWidth;
    const max = el.scrollWidth - el.clientWidth;
    const target = Math.max(0, Math.min(max, el.scrollLeft + direction * step));
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollTo({ left: target, behavior: reduce ? "auto" : "smooth" });
  };

  const handleKey = event => {
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.preventDefault();
      move(event.key === "ArrowLeft" ? -1 : 1);
    }
  };

  const format = n => String(n).padStart(2, "0");

  return (
    <section id="why" className="kw-carousel" aria-labelledby="why-heading">
      <div className="kw-shell">
        <header className="kw-header">
          <div>
            <p className="kw-eyebrow">Five Compelling Wellness Values</p>
            <h2 id="why-heading">Why Choose <em>Kolors Luxe?</em></h2>
            <p className="kw-intro">Confirm your clinician, treatment facility, suitability and care plan before booking your visit to India.</p>
          </div>
          <div className="kw-controls" aria-label="Carousel controls">
            <button type="button" onClick={() => move(-1)} disabled={position.start}
              aria-label="Previous wellness value" aria-controls="kw-track"><Arrow direction="left" /></button>
            <button type="button" onClick={() => move(1)} disabled={position.end}
              aria-label="Next wellness value" aria-controls="kw-track"><Arrow /></button>
          </div>
        </header>

        <div id="kw-track" className="kw-track" ref={track} onScroll={sync}
          onKeyDown={handleKey} tabIndex={0} role="group" aria-roledescription="carousel"
          aria-label="Five wellness values. Swipe or use arrow keys to explore.">
          {values.map((value, index) => (
            <article className="kw-card" key={value.title} aria-labelledby={`kw-value-${index + 1}`}>
              <div className="kw-image">
                <img src={value.image} alt={value.alt} loading="lazy" decoding="async" />
              </div>
              <div className="kw-copy">
                <div className="kw-meta"><span>{format(index + 1)}</span><span>Wellness value</span></div>
                <h3 id={`kw-value-${index + 1}`}>{value.title}</h3>
                <p>{value.description}</p>
              </div>
            </article>
          ))}
        </div>

        <div className="kw-bottom">
          <div className="kw-status">
            <span className="kw-count" aria-live="polite">{format(position.first)}{position.last !== position.first ? `–${format(position.last)}` : ""} / 05</span>
            <span className="kw-hint">Swipe or use arrows to explore</span>
          </div>
          <a className="kw-cta" href="#packages">Plan your visit <Arrow /></a>
        </div>
      </div>
    </section>
  );
}

import React, { useRef, useState } from "react";
import { gsap, ScrollTrigger, useGSAP } from "../motion";
import "./Journey.css";

// Source content: all six stages, unchanged.
const journey = [
  [
    "Initial enquiry & video consultation",
    "Share your country, concern and travel dates; request a video call before travel."
  ],
  [
    "Medical eligibility, treatment plan & estimate",
    "Review suitability, risks and alternatives, proposed care, clinician and clinic details, and itemised costs with inclusions and exclusions."
  ],
  [
    "Travel to India",
    "Confirm visa, stay and travel arrangements."
  ],
  [
    "In-clinic assessment & final confirmation",
    "Complete in-person assessment and necessary tests; confirm consent, final treatment plan and fees."
  ],
  [
    "Treatment sessions begin",
    "Treatment if clinically suitable."
  ],
  [
    "Progress review & follow-up",
    "Review recovery, return travel and the follow-up plan before departure."
  ]
];

const journeyImages = {
    0: '/assets/journey-02.png',
    1: '/assets/journey-04.png',
    2: '/assets/journey-06.png',
    3: '/assets/journey-07.png',
    4: '/assets/journey-09.png',
    5: '/assets/journey-10.png',
};
const count = journey.length;
const pad = (value) => String(value).padStart(2, "0");

function JourneyIcon({ name }) {
  const paths = {
    consultation: <g><rect x="3" y="5" width="13" height="14" rx="2"/><path d="m16 10 5-3v10l-5-3"/></g>,
    assessment: <g><rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4V2h6v2M9 11h6m-6 5h6"/></g>,
    travel: <path d="M17 21v-8l4-3V7l-8 4V4a1 1 0 0 0-2 0v7L3 7v3l4 3v8l5-3 5 3Z"/>,
    clinic: <g><rect x="4" y="3" width="16" height="18" rx="2"/><path d="M12 7v8m-4-4h8M9 21v-3h6v3"/></g>,
    treatment: <g><path d="M3 12h5l3-7 3 14 3-7h4"/><circle cx="12" cy="12" r="10"/></g>,
    followup: <g><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4m10-4v4M3 10h18m-13 5 3 3 5-5"/></g>,
    left: <path d="M19 12H5m7-7-7 7 7 7"/>,
    right: <path d="M5 12h14m-7-7 7 7-7 7"/>,
  };
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="1.55" strokeLinecap="round" strokeLinejoin="round"
      aria-hidden="true" focusable="false">
      {paths[name]}
    </svg>
  );
}

const icons = ["consultation", "assessment", "travel", "clinic", "treatment", "followup"];

// The screenshot layout is retained; GSAP handles scroll progression and reveals.
const clamp = (i) => Math.max(0, Math.min(count - 1, i));

export default function Journey() {
  const root = useRef(null);
  const stage = useRef(null);
  const content = useRef(null);
  const imageArea = useRef(null);
  const controller = useRef(null);
  const drag = useRef(null);
  const current = useRef(0);
  const [step, setStep] = useState(0);

  useGSAP(() => {
    const section = root.current;
    const panel = stage.current;
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    let trigger = null;
    let pinned = false;
    let resizeTimer;
    let signature = "";
    let disposed = false;

    const go = (index) => {
      const next = clamp(index);
      if (next === current.current) return;
      current.current = next;
      setStep(next);
    };

    // Use the stable small viewport height, not the changing mobile toolbar height.
    const viewportHeight = () => {
      const probe = document.createElement("div");
      probe.style.cssText = "position:fixed;visibility:hidden;pointer-events:none;width:0;height:100svh";
      document.body.appendChild(probe);
      const height = Math.round(probe.getBoundingClientRect().height || window.innerHeight);
      probe.remove();
      return height;
    };

    const navbar = () => document.getElementById("navbar") || document.querySelector("header.nav");
    const navHeight = () => {
      const nav = navbar();
      return nav && ["fixed", "sticky"].includes(getComputedStyle(nav).position)
        ? Math.ceil(nav.getBoundingClientRect().height) : 0;
    };

    const sync = (self) => go(Math.floor(self.progress * count));

    controller.current = (index) => {
      const next = clamp(index);
      // Clicking a step during a pin must also move the scroll position.
      if (trigger && pinned && trigger.isActive) {
        const target = trigger.start + (trigger.end - trigger.start) * ((next + 0.5) / count);
        window.scrollTo({ top: target, behavior: "instant" });
        ScrollTrigger.update();
      }
      go(next);
    };

    const configure = (force = false) => {
      if (disposed) return;
      const height = viewportHeight();
      const nav = navHeight();
      const nextSignature = [window.innerWidth, height, nav, media.matches].join(":");
      if (!force && signature === nextSignature) return;
      signature = nextSignature;
      const restoreProgress = pinned && trigger?.isActive ? trigger.progress : null;
      trigger?.kill(true);
      trigger = null;
      pinned = false;
      section.classList.remove("kj-pinned", "kj-compact", "kj-scroll-linked");
      if (media.matches) return;

      const available = Math.max(0, height - nav);
      section.style.setProperty("--kj-available", `${available}px`);
      section.classList.add("kj-scroll-linked");
      const fits = () => panel.getBoundingClientRect().height <= available - 2;
      if (!fits() && window.innerWidth > 800) section.classList.add("kj-compact");
      pinned = fits();
      if (!pinned) section.classList.remove("kj-compact");
      section.classList.toggle("kj-pinned", pinned);
      section.classList.toggle("kj-scroll-linked", !pinned);

      // Tall panels stay in normal flow; scroll progress still changes stages.
      // This prevents clipping on phones, short laptops and zoomed layouts.
      const settings = pinned ? {
        pin: panel,
        pinSpacing: true,
        start: () => `top ${navHeight()}px`,
        end: () => `+=${Math.max(200, Math.round(viewportHeight() * 0.42)) * count}`,
        anticipatePin: 1,
      } : {
        start: "top 75%",
        end: "bottom 25%",
      };
      trigger = ScrollTrigger.create({
        trigger: panel,
        ...settings,
        invalidateOnRefresh: true,
        onUpdate: sync,
        onRefresh: (self) => { if (self.isActive) sync(self); },
      });
      ScrollTrigger.sort();
      ScrollTrigger.refresh();
      if (pinned && restoreProgress !== null) {
        window.scrollTo({ top: trigger.start + (trigger.end - trigger.start) * restoreProgress, behavior: "instant" });
        ScrollTrigger.update();
      }
      if (trigger.isActive) sync(trigger);
    };

    const onResize = () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => configure(), 180);
    };
    const onVisualResize = () => {
      if (Math.abs((window.visualViewport?.scale || 1) - 1) < 0.01) onResize();
    };
    const onMotionChange = () => configure(true);
    configure();
    window.addEventListener("resize", onResize);
    window.visualViewport?.addEventListener("resize", onVisualResize);
    media.addEventListener("change", onMotionChange);
    const observer = typeof ResizeObserver !== "undefined" && navbar()
      ? new ResizeObserver(onResize) : null;
    if (observer) observer.observe(navbar());
    document.fonts?.ready.then(() => { if (!disposed) configure(true); });

    return () => {
      disposed = true;
      clearTimeout(resizeTimer);
      observer?.disconnect();
      window.removeEventListener("resize", onResize);
      window.visualViewport?.removeEventListener("resize", onVisualResize);
      media.removeEventListener("change", onMotionChange);
      trigger?.kill(true);
      section.classList.remove("kj-pinned", "kj-compact", "kj-scroll-linked");
      section.style.removeProperty("--kj-available");
      controller.current = null;
    };
  }, { scope: root });

  useGSAP(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const activePanel = content.current?.querySelector('[data-active="true"]');
    const photo = imageArea.current?.querySelector("img");
    if (activePanel) gsap.fromTo(activePanel, { opacity: 0.55, y: 7 }, { opacity: 1, y: 0, duration: 0.32, ease: "power2.out" });
    if (photo) gsap.fromTo(photo, { opacity: 0.7, scale: 1.035 }, { opacity: 1, scale: 1, duration: 0.38, ease: "power2.out" });
  }, { scope: root, dependencies: [step], revertOnUpdate: true });

  const navigate = (index) => {
    if (controller.current) controller.current(index);
    else { current.current = clamp(index); setStep(current.current); }
  };

  const pointerDown = (event) => {
    if (!event.isPrimary || event.button !== 0) return;
    drag.current = { id: event.pointerId, x: event.clientX, y: event.clientY };
    event.currentTarget.setPointerCapture?.(event.pointerId);
  };
  const pointerUp = (event) => {
    const start = drag.current;
    drag.current = null;
    if (!start || start.id !== event.pointerId) return;
    const dx = event.clientX - start.x;
    const dy = event.clientY - start.y;
    if (Math.abs(dx) > 35 && Math.abs(dx) > Math.abs(dy) * 1.3) {
      navigate(current.current + (dx < 0 ? 1 : -1));
    }
  };

    return (
      <section id="journey" className="kj-journey" ref={root} aria-labelledby="kj-title">
        <div className="kj-stage" ref={stage}>
        <div className="kj-shell">
          <header className="kj-header">
            <div>
              <div className="kj-eyebrow">Your journey with Kolors Luxe</div>
              <h2 id="kj-title">Journey to medical treatment <em>in India.</em></h2>
            </div>
            <p>Plan your care from initial enquiry through assessment, treatment and departure review.</p>
          </header>

          <div className="kj-layout">
            {/* All six steps are directly selectable. */}
            <ol className="kj-steps" aria-label="Choose a journey step">
              {journey.map(([title], index) => (
                <li key={title}>
                  <button type="button" className={`kj-step ${index === step ? "is-active" : ""}`}
                    aria-current={index === step ? "step" : undefined}
                    aria-controls="kj-detail" onClick={() => navigate(index)}>
                    <span className="kj-number">{pad(index + 1)}</span>
                    <span className="kj-step-title">{title}</span>
                    <span className="kj-step-icon"><JourneyIcon name={icons[index]} /></span>
                  </button>
                </li>
              ))}
            </ol>

            {/* Selected step: photograph, title, and full source description. */}
            <div className="kj-detail" id="kj-detail">
              <div className="kj-image" ref={imageArea}
                onPointerDown={pointerDown} onPointerUp={pointerUp}
                onPointerCancel={() => { drag.current = null; }}>
                <img key={step} src={journeyImages[step]}
                  alt={`Illustrative ${journey[step][0].toLowerCase()}`}
                  loading="eager" decoding="async" draggable={false} />
                <span className="kj-image-label">STEP {pad(step + 1)} / {pad(count)}</span>
              </div>
              <div className="kj-detail-content">
                <div className="kj-description" ref={content} aria-live="polite" aria-atomic="true">
                  {journey.map(([title, description], index) => (
                    <div key={title} className="kj-panel" data-active={index === step}
                      aria-hidden={index !== step}>
                      <div className="kj-panel-icon"><JourneyIcon name={icons[index]} /></div>
                      <h3>{title}</h3>
                      <p>{description}</p>
                    </div>
                  ))}
                </div>
                <div className="kj-controls">
                  <div className="kj-progress">
                    <span className="kj-counter">{pad(step + 1)} <span>/ {pad(count)}</span></span>
                    <div className="kj-meter" aria-hidden="true">
                      {journey.map((_, index) => <span key={index} className={index <= step ? "is-filled" : ""} />)}
                    </div>
                  </div>
                  <div className="kj-arrows">
                    <button type="button" onClick={() => navigate(current.current - 1)} disabled={step === 0} aria-label="Previous journey step"><JourneyIcon name="left" /></button>
                    <button type="button" onClick={() => navigate(current.current + 1)} disabled={step === count - 1} aria-label="Next journey step"><JourneyIcon name="right" /></button>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <p className="kj-note"><span className="kj-scroll-hint">Scroll through all six steps or use the arrows · </span>Treatment is subject to individual clinical suitability.</p>
        </div>
        </div>
      </section>
    );
}

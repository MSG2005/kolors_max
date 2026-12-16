import React, { useRef, useState } from "react";
import { gsap, ScrollTrigger, useGSAP } from "../motion";
import "./DiagonalGallery.css";

const pad = n => String(n).padStart(2, "0");
const query = "(min-width: 961px) and (min-height: 680px) and (prefers-reduced-motion: no-preference)";

function Arrow() {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14m-7-7 7 7-7 7" /></svg>;
}

function Information({ item }) {
  return <>
    <h3>{item.title}</h3>
    <p>{item.description}</p>
    {item.points?.length > 0 && (
      <ul className="dg-treatment-points">
        {item.points.map(point => <li key={point}>{point}</li>)}
      </ul>
    )}
    {item.precaution && (
      <p className="dg-precaution">{item.precaution}</p>
    )}
    {item.href && <a href={item.href} className="dg-primary" aria-label={`Explore ${item.title}`}>Explore treatment <Arrow /></a>}
  </>;
}

export default function DiagonalGallery({ id, eyebrow, title, intro, items, ctaHref, ctaLabel, skipHref, hint }) {
  const root = useRef(null), pin = useRef(null), cards = useRef([]), copies = useRef([]), number = useRef(null);
  const [active, setActive] = useState(0);
  const [animated, setAnimated] = useState(false);
  const count = items.length;

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add(query, () => {
      const section = root.current;
      section.classList.add("dg-enabled");
      const navbarHeight = () => Math.ceil((document.querySelector("#navbar, header.nav, .luxe-navigation")?.getBoundingClientRect().height || 88));
      const updateHeight = () => section.style.setProperty("--dg-nav-height", `${navbarHeight()}px`);
      updateHeight();
      // Do not pin a panel that is too tall for the current viewport.
      if (pin.current.getBoundingClientRect().height > window.innerHeight - navbarHeight() + 2) {
        section.classList.remove("dg-enabled");
        section.style.removeProperty("--dg-nav-height");
        return;
      }
      setAnimated(true);
      // Original DiagonalTreatments geometry and transition timings.
      const current = { left: "22%", top: "18%", width: "43%", height: "58%", autoAlpha: 1 };
      const previous = { left: "0%", top: "0%", width: "20%", height: "23%", autoAlpha: .75 };
      const next = { left: "76%", top: "80%", width: "23%", height: "18%", autoAlpha: .8 };
      cards.current.forEach((card, i) => gsap.set(card, i === 0 ? current : i === 1 ? next : { ...next, top: "110%", autoAlpha: 0 }));
      copies.current.forEach((copy, i) => gsap.set(copy, { autoAlpha: i === 0 ? 1 : 0, y: i === 0 ? 0 : 18 }));
      gsap.set(number.current, { yPercent: 0 });
      const stops = [0];
      let lastActive = 0;
      const tl = gsap.timeline({
        onUpdate: function () {
          const time = this.time();
          const idx = Math.min(count - 1, Math.max(0, Math.floor((time + .58) / 1.2)));
          if (lastActive !== idx) { lastActive = idx; setActive(idx); }
        },
        scrollTrigger: {
          trigger: section, start: () => `top ${navbarHeight()}px`,
          end: () => `+=${(count - 1) * window.innerHeight * .85}`,
          pin: pin.current, scrub: .65, invalidateOnRefresh: true,
          onRefreshInit: updateHeight,
        },
      });
      for (let i = 0; i < count - 1; i++) {
        const time = i * 1.2 + .12;
        if (i > 0) tl.to(cards.current[i - 1], { left: "-25%", top: "-35%", autoAlpha: 0, duration: .8, ease: "power2.inOut" }, time);
        tl.to(cards.current[i], { ...previous, duration: .9, ease: "power2.inOut" }, time);
        tl.to(cards.current[i + 1], { ...current, duration: .9, ease: "power2.inOut" }, time);
        if (i + 2 < count) tl.fromTo(cards.current[i + 2], { ...next, top: "110%", autoAlpha: 0 }, { ...next, duration: .9, ease: "power2.inOut", immediateRender: false }, time);
        tl.to(copies.current[i], { autoAlpha: 0, y: -20, duration: .3 }, time);
        tl.to(copies.current[i + 1], { autoAlpha: 1, y: 0, duration: .4 }, time + .5);
        tl.to(number.current, { yPercent: -(i + 1) * 100 / count, duration: .9, ease: "power2.inOut" }, time);
        stops.push(time + .9);
      }
      // Retain existing home-page treatment anchors even while the gallery is pinned.
      function goToHash(hash) {
        const index = items.findIndex(item => item.id && `#${item.id}` === hash);
        if (index < 0 || !tl.scrollTrigger) return false;
        const st = tl.scrollTrigger;
        const progress = stops[index] / tl.duration();
        window.scrollTo({ top: st.start + progress * (st.end - st.start), behavior: "instant" });
        ScrollTrigger.update();
        return true;
      }
      const onHash = () => goToHash(window.location.hash);
      const onClick = event => {
        if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        const link = event.target.closest?.('a[href^="#"]');
        if (!link) return;
        const hash = link.getAttribute("href");
        if (goToHash(hash)) {
          event.preventDefault();
          if (window.location.hash !== hash) window.history.pushState(null, "", hash);
        }
      };
      document.addEventListener("click", onClick);
      window.addEventListener("hashchange", onHash);
      // Refresh after the timeline is populated.
      const frame = requestAnimationFrame(() => { ScrollTrigger.sort(); ScrollTrigger.refresh(); });
      return () => {
        cancelAnimationFrame(frame);
        document.removeEventListener("click", onClick);
        window.removeEventListener("hashchange", onHash);
        section.classList.remove("dg-enabled");
        section.style.removeProperty("--dg-nav-height");
        setAnimated(false);
        setActive(0);
      };
    });
    return () => mm.revert();
  }, { scope: root });

  return (
    <section className="dg-luxe" id={id} ref={root} aria-labelledby={`${id}-diagonal-heading`}>
      <div className="dg-pin" ref={pin}>
        <div className="dg-shell">
          <header className="dg-head">
            <div><div className="dg-eyebrow">{eyebrow}</div><h2 id={`${id}-diagonal-heading`}>{title}</h2><p className="dg-intro">{intro}</p></div>
            <a href={ctaHref} className="dg-outline">{ctaLabel} <Arrow /></a>
          </header>
          <div className="dg-desktop">
            <div className="dg-stage">
              {items.map((item, i) => <div key={item.title} ref={el => { cards.current[i] = el; }} className="dg-image" aria-hidden="true">
                <img src={item.image} alt="" width="1000" height="750" loading="lazy" decoding="async" />
                <span>{pad(i + 1)} / {item.title}</span>
              </div>)}
              <div className="dg-copy-slot">
                {items.map((item, i) => <div key={item.title} id={animated ? item.id : undefined} className="dg-copy" ref={el => { copies.current[i] = el; }} aria-hidden={active !== i} inert={active !== i ? true : undefined}>
                  <span className="dg-step">{pad(i + 1)} / {pad(count)}</span>
                  <Information item={item} />
                </div>)}
              </div>
            </div>
            <div className="dg-bottom">
              <div className="dg-counter" aria-label={`Step ${active + 1} of ${count}`}><span className="dg-counter-window" aria-hidden="true"><span ref={number}>{items.map((_, i) => <span key={i}>{pad(i + 1)}</span>)}</span></span><span aria-hidden="true">/ {pad(count)}</span></div>
              <div className="dg-hint"><p>{hint}</p><div className="dg-segments" aria-hidden="true">{items.map((_, i) => <span key={i} className={i === active ? "active" : ""} />)}</div></div>
              <a href={skipHref} className="dg-skip">Skip gallery <Arrow /></a>
            </div>
          </div>
          <div className="dg-static">
            {items.map((item, i) => <article key={item.title} id={!animated ? item.id : undefined} className="dg-static-card">
              <img src={item.image} alt={item.alt} width="1000" height="750" loading="lazy" decoding="async" />
              <div className="dg-static-copy"><span className="dg-step">{pad(i + 1)} / {pad(count)}</span><Information item={item} /></div>
            </article>)}
          </div>
        </div>
      </div>
    </section>
  );
}

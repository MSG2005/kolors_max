import React, { useState, useRef, useEffect } from 'react';
import { homeFaqs } from '../data/homeFaqs.jsx';
import './FAQLayout.css';

const faqs = Object.entries(homeFaqs).flatMap(([category, entries]) => entries.map(({question, answer}) => [category, question, answer]));


function Icon({ type = 'chevron', className = '' }) {
  return (
    <svg className={className} width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      {type === 'arrow' ? <><path d="M7 17 17 7"/><path d="M7 7h10v10"/></> : <path d="m6 9 6 6 6-6"/>}
    </svg>
  );
}

export default function FAQ() {
  const categories = [...new Set(faqs.map(row => row[0]))];
  const [category, setCategory] = useState(categories[0]);
  const [expanded, setExpanded] = useState(false);
  const [active, setActive] = useState(0);
  const tabs = useRef([]);
  const track = useRef(null);
  const drag = useRef(null);
  const suppressClick = useRef(false);
  const [edges, setEdges] = useState({ left: false, right: false, overflow: false });

  function updateEdges() {
    const el = track.current;
    if (!el) return;
    const left = el.scrollLeft > 2;
    const right = el.scrollLeft < el.scrollWidth - el.clientWidth - 2;
    // Compare against the full filter bar, without reserved arrow space.
    const overflow = el.scrollWidth > el.parentElement.clientWidth + 2;
    setEdges(old =>
      old.left === left && old.right === right && old.overflow === overflow
        ? old
        : { left, right, overflow }
    );
  }

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    updateEdges();
    const observer = new ResizeObserver(updateEdges);
    observer.observe(el);
    tabs.current.forEach(tab => { if (tab) observer.observe(tab); });
    return () => observer.disconnect();
  }, []);

  function scrollTrack(direction) {
    const el = track.current;
    if (!el) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.scrollBy({ left: direction * Math.max(100, el.clientWidth * .7), behavior: reduce ? 'instant' : 'smooth' });
  }

  function revealTab(index) {
    const el = track.current;
    const tab = tabs.current[index];
    if (!el || !tab) return;
    const outer = el.getBoundingClientRect();
    const inner = tab.getBoundingClientRect();
    const offset = inner.left < outer.left + 5 ? inner.left - outer.left - 5
      : inner.right > outer.right - 5 ? inner.right - outer.right + 5 : 0;
    if (offset) el.scrollBy({ left: offset, behavior: 'instant' });
  }

  // Touchscreens retain their native swipe and momentum scrolling.
  // Mouse users can grab and drag the same row without selecting a tab.
  function onPointerDown(event) {
    suppressClick.current = false;
    if (event.pointerType !== 'mouse' || event.button !== 0 || !event.isPrimary) return;
    const el = track.current;
    if (!el || el.scrollWidth <= el.clientWidth + 2) return;
    drag.current = { id: event.pointerId, x: event.clientX, y: event.clientY, left: el.scrollLeft, moved: false };
  }

  function onPointerMove(event) {
    const start = drag.current;
    const el = track.current;
    if (!start || !el || start.id !== event.pointerId) return;
    if (!(event.buttons & 1)) { finishDrag(event); return; }
    const dx = event.clientX - start.x;
    if (!start.moved) {
      if (Math.abs(dx) < 7) return;
      if (Math.abs(dx) < Math.abs(event.clientY - start.y)) { drag.current = null; return; }
      start.moved = true;
      suppressClick.current = true;
      el.setPointerCapture(event.pointerId);
      el.classList.add('is-dragging');
    }
    event.preventDefault();
    el.scrollLeft = start.left - dx;
  }

  function finishDrag(event) {
    const el = track.current;
    if (drag.current?.id !== event.pointerId) return;
    drag.current = null;
    el?.classList.remove('is-dragging');
    if (el?.hasPointerCapture(event.pointerId)) el.releasePointerCapture(event.pointerId);
  }

  function onClickCapture(event) {
    if (suppressClick.current && event.detail !== 0) {
      event.preventDefault();
      event.stopPropagation();
    }
    suppressClick.current = false;
  }

  const items = faqs.filter(row => row[0] === category);
  const visible = expanded ? items : items.slice(0, 6);
  function selectCategory(value) {
    setCategory(value);
    setExpanded(false);
    setActive(0);
  }
  function onTabKey(event, index) {
    let next;
    if (event.key === 'ArrowRight') next = (index + 1) % categories.length;
    else if (event.key === 'ArrowLeft') next = (index - 1 + categories.length) % categories.length;
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = categories.length - 1;
    else return;
    event.preventDefault();
    selectCategory(categories[next]);
    tabs.current[next]?.focus({ preventScroll: true });
    revealTab(next);
  }
  return (
    <section id="faq" className="luxe-faq" aria-labelledby="luxe-faq-heading">
      <div className="lf-wrap">
        <header className="lf-header">
          <div className="lf-eyebrow">FAQs</div>
          <h2 id="luxe-faq-heading">Frequently Asked <em>Questions</em></h2>
          <p>Find quick answers about treatments, planning, care and travel.</p>
        </header>

        <div className={`lf-filter-bar${edges.overflow ? " has-overflow" : ""}`}>
          <button type="button" className="lf-filter-arrow lf-filter-prev" aria-label="Scroll FAQ categories left" disabled={!edges.left} onClick={() => scrollTrack(-1)}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m15 6-6 6 6 6" /></svg>
          </button>
          <div
            ref={track}
            className="lf-tabs"
            role="tablist"
            aria-label="FAQ categories"
            aria-orientation="horizontal"
            onScroll={updateEdges}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={finishDrag}
            onPointerCancel={finishDrag}
            onLostPointerCapture={finishDrag}
            onPointerLeave={event => { if (!drag.current?.moved) finishDrag(event); }}
            onClickCapture={onClickCapture}
          >
            {categories.map((name, i) => (
              <button
                key={name}
                ref={el => { tabs.current[i] = el; }}
                type="button"
                role="tab"
                id={`lf-tab-${i}`}
                aria-controls="lf-panel"
                aria-selected={category === name}
                tabIndex={category === name ? 0 : -1}
                onClick={() => { selectCategory(name); revealTab(i); }}
                onKeyDown={e => onTabKey(e, i)}
              >
                {name}
              </button>
            ))}
          </div>
          <button type="button" className="lf-filter-arrow lf-filter-next" aria-label="Scroll FAQ categories right" disabled={!edges.right} onClick={() => scrollTrack(1)}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m9 6 6 6-6 6" /></svg>
          </button>
        </div>

        <div className="lf-panel" id="lf-panel" role="tabpanel" aria-labelledby={`lf-tab-${categories.indexOf(category)}`}>
          <div className="lf-list" id="faq-list">
            {visible.map((row, i) => (
              <article key={`${category}-${i}`} className={`lf-item${active === i ? ' is-open' : ''}`}>
                <h3><button type="button" className="lf-question" id={`lf-q-${i}`} aria-expanded={active === i} aria-controls={`lf-a-${i}`} onClick={() => setActive(active === i ? -1 : i)}><span>{row[1]}</span><Icon className="lf-chevron" /></button></h3>
                <div className="lf-answer" id={`lf-a-${i}`} aria-labelledby={`lf-q-${i}`} hidden={active !== i}>{row[2]}</div>
              </article>
            ))}
          </div>
          {items.length > 6 && <div className="lf-more-wrap"><button type="button" className="lf-more" aria-controls="faq-list" aria-expanded={expanded} onClick={() => { if (expanded && active >= 6) setActive(-1); setExpanded(v => !v); }}>{expanded ? 'Show fewer questions' : 'Show more questions'} <Icon className={expanded ? 'lf-up' : ''} /></button></div>}
          {/* <a className="lf-source" href="https://kolorsluxe.com/#faq">See original website FAQs</a> */}
        </div>

        <aside className="lf-help">
          <img src="/assets/faq-care-team.webp" alt="Illustrative Kolors Luxe reception with flowers and a nameplate" loading="lazy" width="460" height="315" />
          <div className="lf-help-copy">
            <h3>Still have a question?</h3>
            <p>Our care team is here to provide clear and personalised information.</p>
            <a className="lf-contact" href="#contact">Talk to our care team <Icon type="arrow" /></a>
          </div>
        </aside>
      </div>
    </section>
  );
}

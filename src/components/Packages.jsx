import React, { useRef, useState } from 'react';
import { packages } from '../data';

const details = [
  ['Initial consultation', 'Individual treatment assessment', 'Treatment planning and next steps'],
  ['Treatment suitability assessment', 'Clinician-recommended procedures', 'Individual aftercare planning'],
  ['Personalised treatment planning', 'Clinically recommended treatment sessions', 'Recovery and follow-up planning'],
  ['Individual care assessment', 'Planned multi-session treatments where suitable', 'Recovery and continued care planning'],
];
const features = [ ['headset', 'Pre-travel consultation'], ['calendar', 'Appointment planning'], ['clipboard', 'Individual care assessment'], ['heart', 'Aftercare planning'] ];
function Icon({ name }) {
  const paths = {
    headset: <><path d="M3 14v-3a9 9 0 0 1 18 0v3M3 13h2a2 2 0 0 1 2 2v3H5a2 2 0 0 1-2-2zM21 13h-2a2 2 0 0 0-2 2v3h2a2 2 0 0 0 2-2zM19 18c0 3-3 3-6 3"/><circle cx="11" cy="21" r="1"/></>,
    calendar: <><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4m10-4v4M3 10h18m-13 4h1m5 0h1m-7 3h1m5 0h1"/></>,
    clipboard: <><rect x="5" y="5" width="14" height="17" rx="2"/><rect x="9" y="2" width="6" height="5" rx="1"/><path d="m8 14 3 3 5-6"/></>,
    heart: <><path d="M20.8 8.6c0 4.2-8.8 10-8.8 10s-8.8-5.8-8.8-10a4.5 4.5 0 0 1 8.8-1.3 4.5 4.5 0 0 1 8.8 1.3Z"/><path d="M8 12h2l2-4 2 6 2-2h2"/></>,
    info: <><circle cx="12" cy="12" r="9"/><path d="M12 11v5m0-8h.01"/></>,
    check: <path d="m5 12 4 4L19 6"/>,
    arrow: <path d="M7 17 17 7M7 7h10v10"/>,
  };
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>;
}
export default function Packages() {
  const [active, setActive] = useState(0);
  const scope=useRef(null), imageRef=useRef(null), copyRef=useRef(null), tabs=useRef([]);
  const choose = index=>setActive(index);
  const onTabKey = (e, i) => {
    const n = packages.length;
    const next = e.key === 'ArrowRight' ? (i+1)%n : e.key === 'ArrowLeft' ? (i+n-1)%n : e.key === 'Home' ? 0 : e.key === 'End' ? n-1 : null;
    if (next === null) return;
    e.preventDefault(); tabs.current[next]?.focus(); choose(next);
  };
  const plan = packages[active];
  return (
    <section id="packages" className="luxe-visit" ref={scope} aria-labelledby="visit-title">
      <div className="visit-layout">
        <div className="visit-intro">
          <div className="visit-kicker">Designed for global visitors</div>
          <h2 id="visit-title">Plan your treatment<br className="visit-break"/> journey <em>in India.</em></h2>
          <p className="visit-lead">Discuss your concerns, treatment options and individual suitability before arranging travel.</p>
          <div className="visit-features">{features.map(([icon, text]) => <div className="visit-feature" key={icon}><Icon name={icon}/><span>{text}</span></div>)}</div>
          <div className="visit-note"><Icon name="info"/><p>Visit durations are indicative planning options, not guaranteed treatment or result timelines. Treatment eligibility, recovery, fees, inclusions, exclusions and follow-up arrangements will be confirmed individually before booking.</p></div>
        </div>
        <div className="visit-card">
          <div className="visit-kicker visit-card-label"><Icon name="calendar"/>Choose your visit duration</div>
          <div className="visit-tabs" role="tablist" aria-label="Visit duration">{packages.map((p,i) => <button type="button" key={p.days} ref={el => { tabs.current[i] = el; }} id={'pack-tab-'+i} role="tab" aria-selected={i===active} aria-controls="pack-panel" tabIndex={i===active?0:-1} onClick={()=>choose(i)} onKeyDown={e=>onTabKey(e,i)}>{p.days}</button>)}</div>
          <div id="pack-panel" role="tabpanel" aria-labelledby={'pack-tab-'+active}>
            <div className="visit-photo"><img ref={imageRef} src={active===0?'/assets/visit-consultation.webp':plan.image} alt={'Illustrative '+plan.title} loading="lazy" decoding="async" /></div>
            <div className="visit-copy" ref={copyRef}>
              <h3>{plan.name}</h3><p>{plan.title}</p>
              <ul>{details[active].map(text=><li key={text}><Icon name="check"/>{text}</li>)}</ul>
            </div>
            <a className="visit-book" href="#contact">Book now <Icon name="arrow"/></a>
          </div>
          {/* /* <svg className="visit-leaves" viewBox="0 0 180 160" aria-hidden="true"><g fill="#87935d" opacity=".23"><path d="M165 160Q133 68 47 20" fill="none" stroke="#87935d" strokeWidth="2"/><path d="M120 91Q34 92 9 48Q86 37 120 91ZM150 127Q176 55 135 34Q110 88 150 127ZM165 151Q80 153 47 110Q118 97 165 151Z"/></g></svg> */}
        </div>
      </div>
    </section>
  );
}

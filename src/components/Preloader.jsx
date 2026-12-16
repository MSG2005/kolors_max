import React, { useId, useRef } from "react";
import { gsap, ScrollTrigger, useGSAP } from "../motion";
import "./Preloader.css";

// Wait for the actual hero and logo, never lazy-loaded content below the fold.
function imageReady(img) {
  if (!img) return Promise.resolve();
  if (typeof img.decode === "function") return img.decode().catch(() => {});
  if (img.complete) return Promise.resolve();
  return new Promise(resolve => {
    img.addEventListener("load", resolve, { once: true });
    img.addEventListener("error", resolve, { once: true });
  });
}

const clamp = n => Math.max(0, Math.min(1, n));
const smooth = n => { const t = clamp(n); return t * t * (3 - 2 * t); };
const mix = (a, b, t) => a + (b - a) * t;

export default function Preloader({ onComplete }) {
  const root = useRef(null);
  const stage = useRef(null);
  const group = useRef(null);
  const disc = useRef(null);
  const logo = useRef(null);
  const blobs = useRef([]);
  const counter = useRef(null);
  const fill = useRef(null);
  const chrome = useRef([]);
  const skip = useRef(null);
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const gooId = `kl-goo-${uid}`;
  const clipId = `kl-disc-${uid}`;

  useGSAP(() => {
    const el = root.current;
    const html = document.documentElement;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let disposed = false, finished = false, animationReady = false, assetsReady = false;
    let loadingTween, revealTimeline, deadline;
    const hadLock = html.classList.contains("kl-preloader-lock");
    html.classList.add("kl-preloader-lock");
    const unlock = () => { if (!hadLock) html.classList.remove("kl-preloader-lock"); };

    function finish() {
      if (finished || disposed) return;
      finished = true;
      clearTimeout(deadline);
      loadingTween?.kill();
      revealTimeline?.kill();
      unlock();
      onComplete();
      // Recalculate existing pinned sections after the scrollbar is restored.
      requestAnimationFrame(() => ScrollTrigger.refresh());
    }
    skip.current = finish;
    const key = e => { if (e.key === "Escape") finish(); };
    const motionChange = () => { if (motion.matches) finish(); };
    document.addEventListener("keydown", key);
    motion.addEventListener("change", motionChange);

    function setProgress(p) {
      counter.current.textContent = `${p}%`;
      fill.current.style.width = `${p}%`;
    }
    function paint(t) {
      const m = smooth(t / .75), angle = (1 - m) * 1.6;
      const c = Math.cos(angle), s = Math.sin(angle);
      [[-95, -65, 58], [85, -100, 37], [80, 90, 48]].forEach(([x, y, r], i) => {
        const node = blobs.current[i];
        node.setAttribute("cx", 200 + (x*c - y*s)*(1-m));
        node.setAttribute("cy", 200 + (x*s + y*c)*(1-m));
        node.setAttribute("r", mix(r, [143, 104, 112][i], m));
      });
      const d = smooth((t-.65)/.17);
      group.current.setAttribute("opacity", 1-d);
      disc.current.setAttribute("opacity", d);
      const a = smooth((t-.72)/.28);
      logo.current.style.opacity = a;
      logo.current.style.transform = `translate(-50%, -50%) scale(${mix(.94,1,a)})`;
    }
    function reveal() {
      if (disposed || finished || !animationReady || !assetsReady || revealTimeline) return;
      setProgress(100);
      if (motion.matches) { finish(); return; }
      const model = { t: 0 };
      const radius = stage.current.getBoundingClientRect().width * 143 / 400;
      revealTimeline = gsap.timeline({ delay: .22, onComplete: finish });
      revealTimeline.call(() => el.classList.add("kl-preloader-revealing"));
      revealTimeline.to(model, { t: 1, duration: .95, ease: "none", onUpdate() {
        const t = model.t;
        const max = Math.hypot(el.clientWidth/2, el.clientHeight/2)+4;
        const r = t < .32 ? mix(0, radius, smooth(t/.32)) : mix(radius, max, smooth((t-.32)/.68));
        el.style.setProperty("--kl-hole", `${r}px`);
        stage.current.style.opacity = 1-smooth(t/.28);
        chrome.current.forEach(node => { if (node) node.style.opacity = 1-smooth(t/.38); });
      }});
    }
    function markAssetsReady() {
      if (disposed || finished || assetsReady) return;
      assetsReady = true;
      clearTimeout(deadline);
      reveal();
    }

    // Reset the DOM on Strict Mode re-mounts and hot reloads.
    el.classList.remove("kl-preloader-revealing");
    el.style.setProperty("--kl-hole", "0px");
    stage.current.style.opacity = 1;
    chrome.current.forEach(node => { if (node) node.style.opacity = 1; });
    setProgress(0);
    paint(0);
    if (motion.matches) {
      paint(1);
      setProgress(75);
      animationReady = true;
    } else {
      const model = { t: 0 };
      loadingTween = gsap.to(model, {
        t: 1, duration: 2.2, ease: "none",
        onUpdate() {
          const t = model.t;
          paint(t);
          setProgress(t < .22 ? 0 : t < .48 ? 25 : t < .72 ? 50 : 75);
        },
        onComplete() { animationReady = true; reveal(); }
      });
    }
    deadline = setTimeout(markAssetsReady, motion.matches ? 1500 : 4500);
    Promise.allSettled([
      imageReady(document.querySelector("#home .hero-photo img")),
      imageReady(logo.current)
    ]).then(markAssetsReady);

    return () => {
      disposed = true;
      clearTimeout(deadline);
      loadingTween?.kill();
      revealTimeline?.kill();
      document.removeEventListener("keydown", key);
      motion.removeEventListener("change", motionChange);
      el.classList.remove("kl-preloader-revealing");
      skip.current = null;
      unlock();
    };
  }, { scope: root });

  return (
    <div id="kl-preloader" ref={root}>
      <div className="kl-preloader-frame" ref={el => { chrome.current[0] = el; }} aria-hidden="true" />
      <div className="kl-preloader-top" ref={el => { chrome.current[1] = el; }} aria-hidden="true">
        <span>Kolors Luxe</span><span>International wellness</span>
      </div>
      <button type="button" className="kl-preloader-skip" onClick={() => skip.current?.()}>Skip animation</button>
      <div className="kl-preloader-stage" ref={stage} aria-hidden="true">
        <svg viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <filter id={gooId} x="-50%" y="-50%" width="200%" height="200%" colorInterpolationFilters="sRGB">
              <feGaussianBlur in="SourceGraphic" stdDeviation="11" result="blur" />
              <feColorMatrix in="blur" type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 23 -10" />
            </filter>
            <clipPath id={clipId}><circle cx="200" cy="200" r="143" /></clipPath>
          </defs>
          <g filter={`url(#${gooId})`} ref={group}>
            <circle ref={el => { blobs.current[0] = el; }} cx="105" cy="130" r="58" fill="#f7f2e9" />
            <circle ref={el => { blobs.current[1] = el; }} cx="285" cy="100" r="37" fill="#dce1d2" />
            <circle ref={el => { blobs.current[2] = el; }} cx="280" cy="290" r="48" fill="#f7f2e9" />
          </g>
          <g ref={disc} opacity="0">
            <circle cx="200" cy="200" r="143" fill="#f7f2e9" />
            <path clipPath={`url(#${clipId})`} d="M214 54C323 48 362 118 360 208C311 212 266 178 264 132C264 91 233 74 214 54Z" fill="#dce1d2" />
            <circle cx="200" cy="200" r="142.5" fill="none" stroke="#c8ad78" strokeOpacity=".55" strokeWidth="1" />
          </g>
        </svg>
        <img ref={logo} className="kl-preloader-logo" src="/assets/preloader-logo.png" alt="" fetchPriority="high" draggable={false} />
      </div>
      <div className="kl-preloader-footer" ref={el => { chrome.current[2] = el; }}>
        <div>
          <div className="kl-preloader-label" role="status">Preparing your experience</div>
          <div className="kl-preloader-track" aria-hidden="true"><div ref={fill} className="kl-preloader-fill" /></div>
        </div>
        <div className="kl-preloader-counter" ref={counter} aria-hidden="true">0%</div>
      </div>
    </div>
  );
}

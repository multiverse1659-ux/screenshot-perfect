import { useEffect, useRef } from "react";

const glyphs = "01<>/\\{}[]#$%&*+=";

/** Animate only letter overlays, never text metrics or React state. */
export function Scramble({ text, decode = false, className = "" }: { text: string; decode?: boolean; className?: string }) {
  const root = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const element = root.current;
    if (!element || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const slots = Array.from(element.querySelectorAll<HTMLElement>(".scramble-slot"));
    const touch = window.matchMedia("(hover: none)").matches;
    let decoded = false;
    let timer: number | undefined;
    let tick = 0;
    let decoding = false;
    const nearby = new Set<HTMLElement>();
    const restore = (slot: HTMLElement) => { slot.removeAttribute("data-active"); };
    const render = () => {
      tick += 1;
      const resolved = Math.max(0, Math.floor((tick - 3) / 1.2));
      slots.forEach((slot, index) => {
        const active = (decoding && index >= resolved) || nearby.has(slot);
        if (active && slot.textContent?.trim()) {
          slot.dataset['active'] = "true";
          const code = slot.querySelector<HTMLElement>(".scramble-code");
          if (code) code.textContent = glyphs.charAt(Math.floor(Math.random() * glyphs.length));
        } else restore(slot);
      });
      if (resolved >= slots.length) decoding = false;
      if (!decoding && nearby.size === 0 && timer !== undefined) {
        window.clearInterval(timer);
        timer = undefined;
      }
    };
    const start = () => { if (timer === undefined) timer = window.setInterval(render, 45); };
    const runDecode = () => {
      if (decoded) return;
      decoded = true; decoding = true; tick = 0; render(); start();
    };
    const move = (event: PointerEvent) => {
      if (touch || event.pointerType === "touch") return;
      nearby.clear();
      slots.forEach(slot => {
        const rect = slot.getBoundingClientRect();
        if (Math.hypot(event.clientX - (rect.left + rect.width / 2), event.clientY - (rect.top + rect.height / 2)) < 90) nearby.add(slot);
      });
      if (nearby.size) start();
    };
    const leave = () => { nearby.clear(); slots.forEach(restore); };
    const observer = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) { runDecode(); observer.disconnect(); }
    }, { threshold: .2 });
    if (decode || touch) observer.observe(element);
    if (!touch) { document.addEventListener("pointermove", move, { passive: true }); document.addEventListener("pointerleave", leave); }
    return () => {
      observer.disconnect(); document.removeEventListener("pointermove", move); document.removeEventListener("pointerleave", leave);
      if (timer !== undefined) window.clearInterval(timer);
      slots.forEach(restore);
    };
  }, [text, decode]);
  return <span ref={root} className={`scramble ${className}`} aria-label={text}>
    <span aria-hidden="true">{text.split(/(\s+)/).map((word, index) => /^\s+$/.test(word) ? <span key={index}>{word}</span> : <span className="scramble-word" key={index}>{Array.from(word).map((letter, letterIndex) => <span className="scramble-slot" key={letterIndex}><span className="scramble-original">{letter}</span><span className="scramble-code" /></span>)}</span>)}</span>
  </span>;
}
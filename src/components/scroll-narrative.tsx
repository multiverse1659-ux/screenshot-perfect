import { useEffect, useRef, useState, type ReactNode } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";

export function Reveal({ children, className = "" }: { children: ReactNode; className?: string }) {
  const reduced = useReducedMotion();
  return <motion.div className={className} initial={reduced ? false : { opacity: 0, y: 25 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .12 }} transition={{ duration: 1 }}>{children}</motion.div>;
}

export function Typewriter({ text }: { text: string }) {
  const element = useRef<HTMLSpanElement>(null);
  const [visible, setVisible] = useState(false);
  const [count, setCount] = useState(0);
  const reduced = useReducedMotion();
  useEffect(() => {
    const target = element.current;
    if (!target) return;
    const observer = new IntersectionObserver(([entry]) => { if (entry?.isIntersecting) setVisible(true); }, { threshold: .2 });
    observer.observe(target);
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    if (!visible || reduced) return;
    const interval = window.setInterval(() => setCount(c => Math.min(c + 2, text.length)), 25);
    return () => window.clearInterval(interval);
  }, [visible, reduced, text]);
  return <span ref={element} aria-label={text}><span aria-hidden="true">{reduced ? text : text.slice(0, count)}<span className="invisible">{reduced ? "" : text.slice(count)}</span></span></span>;
}

export function ScrollNarrative() {
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], [0, 480]);
  const trail = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const opacity = useTransform(scrollYProgress, [0, .12, .9, 1], [0, .5, .5, 0]);
  const [flash, setFlash] = useState(false);
  const triggered = useRef(false);
  const reduced = useReducedMotion();
  useEffect(() => {
    const target = document.getElementById("trinity");
    if (!target || reduced) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry?.isIntersecting && !triggered.current) { triggered.current = true; setFlash(true); }
    }, { threshold: .35 });
    observer.observe(target);
    return () => observer.disconnect();
  }, [reduced]);
  if (reduced) return null;
  return <>
    <motion.div className="falling-bomb" style={{ opacity }} aria-hidden="true">
      <motion.div className="bomb-trail" style={{ scaleY: trail }} />
      <motion.svg className="bomb-symbol" style={{ y }} viewBox="0 0 20 48" fill="none" stroke="currentColor" strokeWidth="1">
        <path d="M5 2h10l-2 9c5 5 5 18 0 25l-3 7-3-7c-5-7-5-20 0-25L5 2Z" /><path d="M5 2 2 10h16l-3-8M7 15h6M7 34h6M10 2v9" />
      </motion.svg>
    </motion.div>
    {flash && <div className="detonation" aria-hidden="true" onAnimationEnd={() => setFlash(false)} />}
  </>;
}
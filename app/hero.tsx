"use client";

import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
} from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { stats } from "./trek";
import Wordmark from "./wordmark";

const EASE = [0.22, 1, 0.36, 1] as const;

function Navigation({ showGear }: { showGear: () => void }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const nav = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    function outside(e: PointerEvent) {
      if (!nav.current?.contains(e.target as Node)) setOpen(false);
    }
    function escape(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setOpen(false);
        toggle.current?.focus();
      }
    }
    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("keydown", escape);
    };
  }, [open]);

  return (
    <motion.nav
      ref={nav}
      aria-label="Main"
      className={`nav-bar${open ? " is-open" : ""}${scrolled ? " is-scrolled" : ""}`}
      initial={reduce ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6, ease: EASE }}
      onBlur={(e) => {
        if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget))
          setOpen(false);
      }}
    >
      <a href="#top" className="brand" onClick={() => setOpen(false)}>
        Fieldline
      </a>
      <button
        ref={toggle}
        className="toggle"
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        aria-controls="navigation"
        onClick={() => setOpen(!open)}
      >
        <span />
        <span />
      </button>
      <div className="nav-links" id="navigation" onClick={() => setOpen(false)}>
        <a href="#trek">Treks</a>
        <a href="#guide">Guides</a>
        <button onClick={showGear}>Gear list</button>
        <a href="#journal">Journal</a>
      </div>
      <motion.a
        className="nav-plan"
        href="#departures"
        onClick={() => setOpen(false)}
        whileHover={reduce ? undefined : { scale: 1.04 }}
        whileTap={reduce ? undefined : { scale: 0.96 }}
        transition={{ type: "spring", stiffness: 420, damping: 24 }}
      >
        Plan a trek
      </motion.a>
    </motion.nav>
  );
}

export default function Hero({ showGear }: { showGear: () => void }) {
  const hero = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: hero,
    offset: ["start start", "end start"],
  });
  const drift = useTransform(scrollYProgress, [0, 1], ["0%", "12%"]);
  const sink = useTransform(scrollYProgress, [0, 1], ["0%", "36%"]);

  return (
    <header className="hero" id="top" ref={hero}>
      <motion.div
        className="scene"
        style={{ y: reduce ? 0 : drift }}
        initial={reduce ? false : { scale: 1.05 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.35, ease: EASE }}
      >
        <div className="sky-mask">
          <motion.h1 className="hero-title" style={{ y: reduce ? 0 : sink }}>
            <motion.div
              initial={reduce ? false : { opacity: 0, y: "14%" }}
              animate={{ opacity: 1, y: "0%" }}
              transition={{ duration: 0.95, delay: 0.08, ease: EASE }}
            >
              <span className="sr-only">Fieldline</span>
              <Wordmark />
            </motion.div>
          </motion.h1>
        </div>
      </motion.div>
      <Navigation showGear={showGear} />
      <motion.div
        className="marginalia flex justify-between"
        initial={reduce ? false : { opacity: 0, y: 6 }}
        animate={{ opacity: 0.88, y: 0 }}
        transition={{ duration: 0.65, delay: 0.25, ease: EASE }}
      >
        <span>46.4030° N, 9.6950° E</span>
        <span>Val Bregaglia &nbsp; · &nbsp; Switzerland</span>
      </motion.div>
      <div className="hero-foot">
        <div className="intro">
          <motion.p
            initial={reduce ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.28, ease: EASE }}
          >
            Six days on foot, one
            <br />
            guide, and nobody else
            <br />
            past the first ridge.
          </motion.p>
          <motion.div
            className="intro-links flex items-center"
            initial={reduce ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.44, ease: EASE }}
          >
            <motion.a
              href="#departures"
              className="dates-button"
              whileHover={reduce ? undefined : { scale: 1.03 }}
              whileTap={reduce ? undefined : { scale: 0.96 }}
              transition={{ type: "spring", stiffness: 420, damping: 24 }}
            >
              See summer dates
            </motion.a>
            <a href="#itinerary" className="day-link">
              How a day works
            </a>
          </motion.div>
        </div>
        <motion.aside
          className="trek-card"
          aria-labelledby="trek-name"
          initial={reduce ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.36, ease: EASE }}
        >
          <div className="card-meta flex justify-between">
            <span>Trek 04</span>
            <span className="spots-badge">
              <span className="spots-dot" aria-hidden="true" />8 spots left
            </span>
          </div>
          <h2 id="trek-name">The High Bregaglia</h2>
          <dl>
            {stats.map(([term, value], index) => (
              <motion.div
                key={term}
                className="stat flex justify-between items-center"
                initial={reduce ? false : { opacity: 0, x: 8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{
                  duration: 0.45,
                  delay: 0.48 + index * 0.06,
                  ease: EASE,
                }}
              >
                <dt>{term}</dt>
                <dd>{value}</dd>
              </motion.div>
            ))}
          </dl>
        </motion.aside>
      </div>
    </header>
  );
}

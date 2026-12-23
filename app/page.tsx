"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import Image from "next/image";
import {
  MotionConfig,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { departures } from "./trek";
import Hero from "./hero";
import Wordmark from "./wordmark";
import ItinerarySection from "./itinerary-section";
import { Dialog, Enquiry, PackingList } from "./dialogs";

const EASE = [0.22, 1, 0.36, 1] as const;

const CHAPTERS = [
  { id: "top", label: "Top" },
  { id: "trek", label: "Trek" },
  { id: "itinerary", label: "Itinerary" },
  { id: "journal", label: "Journal" },
  { id: "guide", label: "Guide" },
  { id: "departures", label: "Dates" },
] as const;

function ScrollProgress() {
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });
  if (reduce) return null;
  return (
    <motion.div
      aria-hidden="true"
      className="scroll-progress"
      style={{ scaleX }}
    />
  );
}

function ChapterRail() {
  const [active, setActive] = useState<string>("top");
  const [visible, setVisible] = useState(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    function onScroll() {
      setVisible(window.scrollY > window.innerHeight * 0.45);
      let current = "top";
      for (const ch of CHAPTERS) {
        const el = document.getElementById(ch.id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= window.innerHeight * 0.42) current = ch.id;
        }
      }
      setActive(current);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (reduce) return null;

  return (
    <motion.nav
      aria-label="Page sections"
      className="chapter-rail"
      initial={false}
      animate={{ opacity: visible ? 1 : 0, x: visible ? 0 : 12 }}
      transition={{ duration: 0.35, ease: EASE }}
    >
      {CHAPTERS.map((ch) => {
        const isActive = active === ch.id;
        return (
          <a
            key={ch.id}
            href={`#${ch.id}`}
            className={isActive ? "chapter-dot is-active" : "chapter-dot"}
            aria-label={ch.label}
            title={ch.label}
          >
            <span className="chapter-pip" />
            <span className="chapter-label">{ch.label}</span>
          </a>
        );
      })}
    </motion.nav>
  );
}

function Reveal({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -6% 0px" }}
      transition={{ duration: 0.72, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

function MaskHeading({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className="overflow-hidden">
      <motion.div
        className={className}
        initial={{ y: "100%", opacity: 0.25 }}
        whileInView={{ y: "0%", opacity: 1 }}
        viewport={{ once: true, margin: "0px 0px -6% 0px" }}
        transition={{ duration: 0.82, ease: EASE }}
      >
        {children}
      </motion.div>
    </div>
  );
}

function ScrollRule({ light = false }: { light?: boolean }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      aria-hidden="true"
      className={light ? "scroll-rule is-light" : "scroll-rule"}
      initial={reduce ? false : { scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true, margin: "0px 0px -5% 0px" }}
      transition={{ duration: 0.9, ease: EASE }}
    />
  );
}

function ScrollWord({
  word,
  range,
  progress,
}: {
  word: string;
  range: [number, number];
  progress: MotionValue<number>;
}) {
  const opacity = useTransform(progress, range, [0.24, 1]);
  return (
    <motion.span style={{ opacity }} className="inline-block mr-[0.26em]">
      {word}
    </motion.span>
  );
}

function ScrollWords({
  text,
  className,
}: {
  text: string;
  className?: string;
}) {
  const ref = useRef<HTMLParagraphElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 88%", "end 52%"],
  });

  if (reduce) {
    return <p className={className}>{text}</p>;
  }

  const words = text.split(" ");
  return (
    <p ref={ref} className={className}>
      {words.map((word, idx) => {
        const start = idx / words.length;
        const end = Math.min(start + 1.4 / words.length, 1);
        return (
          <ScrollWord
            key={`${word}-${idx}`}
            word={word}
            range={[start, end]}
            progress={scrollYProgress}
          />
        );
      })}
    </p>
  );
}

function ParallaxFrame({
  children,
  className,
  offset = 8,
}: {
  children: ReactNode;
  className?: string;
  offset?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(
    scrollYProgress,
    [0, 1],
    reduce ? ["0%", "0%"] : [`-${offset}%`, `${offset}%`],
  );
  const scale = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    reduce ? [1, 1, 1] : [1.14, 1.04, 1.1],
  );
  return (
    <div ref={ref} className={`overflow-hidden ${className ?? ""}`}>
      <motion.div
        style={{ y, scale }}
        className="relative h-full w-full will-change-transform"
      >
        {children}
      </motion.div>
    </div>
  );
}

function DriftColumn({
  children,
  distance = 22,
}: {
  children: ReactNode;
  distance?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(
    scrollYProgress,
    [0, 1],
    reduce ? [0, 0] : [distance, -distance],
  );
  return (
    <motion.div ref={ref} style={{ y }}>
      {children}
    </motion.div>
  );
}

function CompassMark() {
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const rotate = useTransform(
    scrollYProgress,
    [0, 1],
    reduce ? [0, 0] : [0, 180],
  );
  return (
    <motion.svg
      aria-hidden="true"
      width="30"
      height="30"
      viewBox="0 0 48 48"
      fill="none"
      style={{ rotate }}
      className="shrink-0"
    >
      <circle
        cx="24"
        cy="24"
        r="20"
        stroke="currentColor"
        strokeOpacity="0.35"
        strokeWidth="1.2"
      />
      <path
        d="M24 7L27 24L24 41L21 24L24 7Z"
        fill="currentColor"
        fillOpacity="0.22"
      />
      <path d="M24 7L27 24L24 21L21 24L24 7Z" fill="#feba56" />
    </motion.svg>
  );
}

function Arrow() {
  return (
    <svg
      aria-hidden="true"
      width="18"
      height="18"
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
    >
      <path d="M2 10H18M11 3L18 10L11 17" />
    </svg>
  );
}

export default function Home() {
  const [modal, setModal] = useState<string | null>(null);
  const reduce = useReducedMotion();
  const gear = () => setModal("gear");
  const close = () => setModal(null);

  return (
    <MotionConfig reducedMotion="user">
      <ScrollProgress />
      <ChapterRail />
      <Hero showGear={gear} />
      <main>
        <section className="wrap chapter" id="trek">
          <div className="spread">
            <Reveal delay={0.04}>
              <div className="kicker">Trek 04 &nbsp; / &nbsp; Swiss Alps</div>
            </Reveal>
            <div>
              <MaskHeading>
                <h2 className="display">The High Bregaglia</h2>
              </MaskHeading>
              <ScrollWords
                className="standfirst"
                text="From Maloja to Soglio, a line through larch woods, over granite passes and down into the chestnut groves."
              />
              <div className="columns-copy">
                <Reveal delay={0.08}>
                  <p>
                    We spend six days above the valley road. A guide walks with
                    you the whole way, choosing a route each morning to suit the
                    weather and the group.
                  </p>
                </Reveal>
                <Reveal delay={0.16}>
                  <p>
                    You carry what you need for the day. At night there’s a
                    bunk, a hot meal and a place to hang your socks in one of
                    the mountain huts.
                  </p>
                </Reveal>
              </div>
            </div>
          </div>
        </section>

        <ItinerarySection onOpenGear={gear} />

        <article id="journal">
          <ParallaxFrame className="landscape" offset={9}>
            <Image
              src="/hut.webp"
              unoptimized
              fill
              alt="A stone refuge on a narrow path beneath sunlit granite walls"
              className="object-cover"
            />
          </ParallaxFrame>
          <div className="wrap spread journal-copy journal-copy-noborder">
            <Reveal delay={0.04}>
              <p className="kicker">Journal &nbsp; / &nbsp; Hut life</p>
            </Reveal>
            <div>
              <MaskHeading>
                <h2 className="display">The first kettle.</h2>
              </MaskHeading>
              <ScrollWords
                className="standfirst"
                text="At five, the only light on the mountain comes from the kitchen window."
              />
              <div className="columns-copy">
                <Reveal delay={0.08}>
                  <p>
                    Someone is already slicing yesterday’s bread. We sit at the
                    end of the long table in wool socks, filling flasks and
                    unfolding the map between coffee cups.
                  </p>
                </Reveal>
                <Reveal delay={0.16}>
                  <p>
                    By the time the last pair of boots is laced, a strip of
                    orange has travelled halfway down the granite face opposite.
                    We leave the hut in shade and walk up to meet it.
                  </p>
                </Reveal>
              </div>
            </div>
          </div>
          <div className="wrap">
            <ScrollRule />
          </div>
        </article>

        <section id="guide" className="wrap chapter">
          <div className="guide-grid">
            <ParallaxFrame offset={7}>
              <Image
                src="/guide.webp"
                width={1122}
                height={1402}
                unoptimized
                alt="Mara, the guide, with her pack in the morning sun"
              />
            </ParallaxFrame>
            <DriftColumn distance={20}>
              <Reveal delay={0.04}>
                <p className="kicker">
                  Your guide &nbsp; / &nbsp; Val Bregaglia
                </p>
              </Reveal>
              <MaskHeading>
                <h2 className="display">Mara Costa</h2>
              </MaskHeading>
              <Reveal delay={0.12}>
                <p className="standfirst">
                  “I always leave time for the walk after dinner. Ten minutes
                  from the hut, you can hear the ice moving.”
                </p>
              </Reveal>
              <Reveal delay={0.2}>
                <p className="body-copy">
                  Mara grew up walking the paths above Soglio with her father.
                  She leads the High Bregaglia in summer and spends the quieter
                  autumn months helping to repair the valley trails.
                </p>
              </Reveal>
              <Reveal delay={0.26}>
                <a className="text-link" href="#departures">
                  Walk with Mara <Arrow />
                </a>
              </Reveal>
            </DriftColumn>
          </div>
        </section>

        <section id="departures" className="dark">
          <div className="wrap chapter">
            <div className="spread">
              <Reveal delay={0.04}>
                <p className="kicker">
                  Trek 04 &nbsp; / &nbsp; The High Bregaglia
                </p>
              </Reveal>
              <div>
                <MaskHeading>
                  <h2 className="display">Summer dates</h2>
                </MaskHeading>
                <Reveal delay={0.12}>
                  <p className="body-copy">
                    Six days with a guide and five nights in mountain huts, from
                    CHF 2,350 per person.
                  </p>
                </Reveal>
                <Reveal delay={0.18}>
                  <p className="sample">
                    Sample departures · Dates subject to confirmation
                  </p>
                </Reveal>
                {departures.map((d, index) => (
                  <motion.button
                    key={d.id}
                    onClick={() => setModal(d.id)}
                    className="departure departure-sweep"
                    initial={reduce ? false : { opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "0px 0px -4% 0px" }}
                    transition={{
                      duration: 0.55,
                      delay: index * 0.08,
                      ease: EASE,
                    }}
                    whileTap={reduce ? undefined : { scale: 0.992 }}
                  >
                    <time dateTime={d.id}>{d.dates}</time>
                    <span>
                      Enquire <Arrow />
                    </span>
                  </motion.button>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>
      <footer className="dark">
        <div className="wrap">
          <ScrollRule light />
          <div className="flex flex-wrap justify-between items-center gap-5 py-7 text-sm">
            <span className="flex items-center gap-3">
              <CompassMark />
              Fieldline &nbsp; / &nbsp; Switzerland
            </span>
            <motion.a
              href="#top"
              className="flex items-center gap-2"
              whileHover={reduce ? undefined : { y: -2 }}
              transition={{ type: "spring", stiffness: 400, damping: 24 }}
            >
              Back to top{" "}
              <span className="-rotate-90">
                <Arrow />
              </span>
            </motion.a>
          </div>
          <Reveal>
            <a href="#top" className="block pb-6" aria-label="Fieldline home">
              <Wordmark />
            </a>
          </Reveal>
        </div>
      </footer>
      {modal && (
        <Dialog close={close}>
          {modal === "gear" ? (
            <PackingList />
          ) : (
            <Enquiry start={modal} close={close} />
          )}
        </Dialog>
      )}
    </MotionConfig>
  );
}

"use client";

import { useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
} from "framer-motion";
import { itinerary } from "./trek";

const EASE = [0.22, 1, 0.36, 1] as const;

type DayMeta = {
  terrain: string;
  distance: string;
  elevation: string;
  altitude: string;
  x: number;
  y: number;
};

const dayMeta: DayMeta[] = [
  {
    terrain: "Stone path & larch forest",
    distance: "11 km",
    elevation: "+690 m",
    altitude: "2,110 m",
    x: 24,
    y: 90,
  },
  {
    terrain: "High pastures & saddle",
    distance: "13 km",
    elevation: "+980 m",
    altitude: "2,440 m",
    x: 112,
    y: 62,
  },
  {
    terrain: "Granite basin & cairns",
    distance: "14 km",
    elevation: "+1,120 m",
    altitude: "2,640 m",
    x: 204,
    y: 40,
  },
  {
    terrain: "North faces & boulder pass",
    distance: "12 km",
    elevation: "+1,040 m",
    altitude: "2,780 m",
    x: 296,
    y: 22,
  },
  {
    terrain: "Grassy ridge & hut terrace",
    distance: "13 km",
    elevation: "+820 m",
    altitude: "2,410 m",
    x: 388,
    y: 48,
  },
  {
    terrain: "Chestnut groves into Soglio",
    distance: "11 km",
    elevation: "+560 m",
    altitude: "1,090 m",
    x: 476,
    y: 102,
  },
];

const rhythm = [
  { time: "05:00", label: "First kettle", detail: "Coffee & maps at the long table" },
  { time: "07:00", label: "Leave the hut", detail: "Walk up in shade to meet the sun" },
  { time: "12:30", label: "High pass", detail: "Bread, cheese & glacial lake views" },
  { time: "17:30", label: "Next refuge", detail: "Hot meal, bunks & drying socks" },
  { time: "20:30", label: "Dusk walk", detail: "Ten minutes out, listen to the ice" },
];

const TRAIL_PATH =
  "M 24 90 C 60 78, 82 68, 112 62 C 148 54, 170 46, 204 40 C 240 34, 264 25, 296 22 C 330 20, 358 40, 388 48 C 424 58, 448 82, 476 102";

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

export default function ItinerarySection({ onOpenGear }: { onOpenGear: () => void }) {
  const sectionRef = useRef<HTMLElement>(null);
  const timelineRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const [activeDay, setActiveDay] = useState(0);
  const [openDays, setOpenDays] = useState<number[]>([0]);

  const { scrollYProgress: routeProgress } = useScroll({
    target: sectionRef,
    offset: ["start 78%", "end 55%"],
  });
  const pathLength = useSpring(routeProgress, {
    stiffness: 140,
    damping: 28,
    restDelta: 0.001,
  });

  const { scrollYProgress: lineProgress } = useScroll({
    target: timelineRef,
    offset: ["start 85%", "end 60%"],
  });
  const timelineScale = useSpring(lineProgress, {
    stiffness: 160,
    damping: 28,
  });

  const current = dayMeta[activeDay];
  const currentTitle = itinerary[activeDay][0];

  function toggleDay(index: number) {
    setActiveDay(index);
    setOpenDays((prev) =>
      prev.includes(index) ? prev.filter((d) => d !== index) : [...prev, index],
    );
  }

  function selectFromMap(index: number) {
    setActiveDay(index);
    setOpenDays((prev) => (prev.includes(index) ? prev : [...prev, index]));
    const el = document.getElementById(`itinerary-day-${index + 1}`);
    el?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "center" });
  }

  return (
    <section className="wrap" id="itinerary" ref={sectionRef}>
      <div className="itinerary-shell">
        <div className="itinerary-rail">
          <div className="itinerary-sticky">
            <motion.h2
              className="kicker"
              initial={reduce ? false : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "0px 0px -6% 0px" }}
              transition={{ duration: 0.6, ease: EASE }}
            >
              Itinerary &nbsp; / &nbsp; 06 days
            </motion.h2>

            <motion.div
              className="ele-card"
              initial={reduce ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "0px 0px -6% 0px" }}
              transition={{ duration: 0.7, delay: 0.08, ease: EASE }}
            >
              <div className="ele-card-head">
                <span>Maloja → Soglio</span>
                <span>74 km · +5,210 m</span>
              </div>

              <svg
                viewBox="0 0 500 128"
                className="ele-svg"
                role="img"
                aria-label="Interactive six-day elevation profile from Maloja to Soglio"
              >
                <defs>
                  <linearGradient id="itineraryEleFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#7d5129" stopOpacity="0.22" />
                    <stop offset="100%" stopColor="#7d5129" stopOpacity="0.01" />
                  </linearGradient>
                </defs>

                <path
                  d={`${TRAIL_PATH} L 476 118 L 24 118 Z`}
                  fill="url(#itineraryEleFill)"
                />
                <path
                  d={TRAIL_PATH}
                  fill="none"
                  stroke="rgb(36 36 36 / 0.16)"
                  strokeWidth="1.5"
                  strokeDasharray="4 4"
                />
                <motion.path
                  d={TRAIL_PATH}
                  fill="none"
                  stroke="#7d5129"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  style={{ pathLength: reduce ? 1 : pathLength }}
                />

                {dayMeta.map((pt, idx) => {
                  const isActive = idx === activeDay;
                  return (
                    <g
                      key={pt.terrain}
                      className="ele-node"
                      onClick={() => selectFromMap(idx)}
                      onMouseEnter={() => setActiveDay(idx)}
                    >
                      {isActive && !reduce && (
                        <motion.circle
                          cx={pt.x}
                          cy={pt.y}
                          r="11"
                          fill="#feba56"
                          initial={{ scale: 0.6, opacity: 0.55 }}
                          animate={{ scale: 1.5, opacity: 0 }}
                          transition={{
                            duration: 1.6,
                            repeat: Infinity,
                            ease: "easeOut",
                          }}
                        />
                      )}
                      <circle
                        cx={pt.x}
                        cy={pt.y}
                        r={isActive ? 5.5 : 3.8}
                        fill={isActive ? "#feba56" : "#f7f2e8"}
                        stroke={isActive ? "#242424" : "#7d5129"}
                        strokeWidth={isActive ? 2 : 1.7}
                      />
                      <text
                        x={pt.x}
                        y={idx === 5 ? pt.y + 18 : pt.y + 19}
                        textAnchor={
                          idx === 0 ? "start" : idx === 5 ? "end" : "middle"
                        }
                        className={isActive ? "ele-label is-active" : "ele-label"}
                      >
                        0{idx + 1}
                      </text>
                    </g>
                  );
                })}
              </svg>

              <div className="ele-readout">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeDay}
                    initial={reduce ? false : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reduce ? undefined : { opacity: 0, y: -6 }}
                    transition={{ duration: 0.25, ease: EASE }}
                  >
                    <p className="ele-day-title">
                      Day 0{activeDay + 1} — {currentTitle}
                    </p>
                    <p className="ele-terrain">{current.terrain}</p>
                    <dl className="ele-stats">
                      <div>
                        <dt>Distance</dt>
                        <dd>{current.distance}</dd>
                      </div>
                      <div>
                        <dt>Climb</dt>
                        <dd>{current.elevation}</dd>
                      </div>
                      <div>
                        <dt>High point</dt>
                        <dd>{current.altitude}</dd>
                      </div>
                    </dl>
                  </motion.div>
                </AnimatePresence>
              </div>
            </motion.div>
          </div>
        </div>

        <div className="itinerary-days">
          {itinerary.map(([title, copy], index) => {
            const meta = dayMeta[index];
            const isOpen = openDays.includes(index);
            const isActive = activeDay === index;
            return (
              <motion.div
                key={title}
                id={`itinerary-day-${index + 1}`}
                className={`day-wrap${isActive ? " is-active" : ""}`}
                initial={reduce ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "0px 0px -4% 0px" }}
                transition={{
                  duration: 0.58,
                  delay: Math.min(index * 0.05, 0.25),
                  ease: EASE,
                }}
                onMouseEnter={() => setActiveDay(index)}
              >
                <motion.div
                  aria-hidden="true"
                  className="day-rule"
                  initial={reduce ? false : { scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true, margin: "0px 0px -4% 0px" }}
                  transition={{
                    duration: 0.75,
                    delay: index * 0.04,
                    ease: EASE,
                  }}
                />
                <details
                  open={isOpen}
                  className="day day-upgraded"
                >
                  <summary
                    onClick={(e) => {
                      e.preventDefault();
                      toggleDay(index);
                    }}
                  >
                    <span className="day-num">Day 0{index + 1}</span>
                    <div className="day-heading">
                      <h3>{title}</h3>
                      <span className="day-meta-inline">
                        {meta.distance} · {meta.elevation} · {meta.altitude}
                      </span>
                    </div>
                    <span aria-hidden="true" className="plus" />
                  </summary>
                  <p>{copy}</p>
                </details>
              </motion.div>
            );
          })}

          <div className="day-rule-end" aria-hidden="true" />

          <motion.button
            className="text-link"
            onClick={onOpenGear}
            whileTap={reduce ? undefined : { scale: 0.97 }}
          >
            Open the gear list <Arrow />
          </motion.button>
        </div>
      </div>

      <div className="rhythm-block" ref={timelineRef}>
        <div className="rhythm-head">
          <span className="kicker">How a day works</span>
          <span className="rhythm-sub">Five hut nights · Flexible daily pace</span>
        </div>
        <div className="rhythm-track-wrap">
          <div className="rhythm-line-bg" aria-hidden="true" />
          <motion.div
            className="rhythm-line-fill"
            aria-hidden="true"
            style={{ scaleX: reduce ? 1 : timelineScale }}
          />
          <ol className="rhythm-grid">
            {rhythm.map((stop, idx) => (
              <motion.li
                key={stop.time}
                className="rhythm-stop"
                initial={reduce ? false : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "0px 0px -6% 0px" }}
                transition={{
                  duration: 0.52,
                  delay: idx * 0.08,
                  ease: EASE,
                }}
              >
                <span className="rhythm-dot" aria-hidden="true" />
                <time>{stop.time}</time>
                <strong>{stop.label}</strong>
                <span>{stop.detail}</span>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

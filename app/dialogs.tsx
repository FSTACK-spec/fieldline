"use client";

import {
  useEffect,
  useRef,
  useState,
  type FormEvent,
  type ReactNode,
} from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { gear, departures } from "./trek";

const EASE = [0.22, 1, 0.36, 1] as const;

export function Dialog({
  close,
  children,
}: {
  close: () => void;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const reduce = useReducedMotion();
  useEffect(() => {
    const dialog = ref.current!;
    dialog.showModal();
    return () => dialog.close();
  }, []);
  return (
    <dialog
      ref={ref}
      aria-labelledby="dialog-heading"
      onCancel={close}
      onClick={(event) => {
        if (event.target === ref.current) close();
      }}
    >
      <motion.div
        className="panel"
        initial={reduce ? false : { opacity: 0, y: 18, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.32, ease: EASE }}
      >
        <motion.button
          className="dismiss"
          aria-label="Close"
          onClick={close}
          whileHover={reduce ? undefined : { rotate: 90, scale: 1.06 }}
          whileTap={reduce ? undefined : { scale: 0.92 }}
          transition={{ duration: 0.24, ease: EASE }}
        >
          <svg
            width="19"
            height="19"
            viewBox="0 0 20 20"
            stroke="currentColor"
            strokeWidth="1.6"
          >
            <path d="M3 3L17 17M17 3L3 17" />
          </svg>
        </motion.button>
        {children}
      </motion.div>
    </dialog>
  );
}

export function PackingList() {
  const [packed, setPacked] = useState<string[]>([]);
  const reduce = useReducedMotion();
  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem("fieldline-gear") || "[]");
      if (Array.isArray(saved))
        setPacked(gear.filter((g) => saved.includes(g)));
    } catch {
      /* The list still works without storage. */
    }
  }, []);
  function update(list: string[]) {
    setPacked(list);
    try {
      localStorage.setItem("fieldline-gear", JSON.stringify(list));
    } catch {}
  }
  const progress = gear.length ? packed.length / gear.length : 0;
  const complete = packed.length === gear.length;

  return (
    <>
      <p className="kicker">Trek 04 &nbsp; / &nbsp; The High Bregaglia</p>
      <h2 id="dialog-heading">Gear list</h2>
      <div className="flex justify-between mb-2 text-sm">
        <span aria-live="polite">
          {packed.length} of {gear.length} packed
        </span>
        <button
          onClick={() => update([])}
          className="underline underline-offset-4"
        >
          Reset list
        </button>
      </div>
      <div className="gear-progress-track" aria-hidden="true">
        <motion.div
          className="gear-progress-fill"
          initial={false}
          animate={{
            scaleX: progress,
            backgroundColor: complete ? "#2f6b47" : "#7d5129",
          }}
          transition={reduce ? { duration: 0 } : { duration: 0.4, ease: EASE }}
        />
      </div>
      {gear.map((item, idx) => (
        <motion.label
          key={item}
          className="gear-item"
          initial={reduce ? false : { opacity: 0, x: -6 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.25, delay: Math.min(idx * 0.02, 0.2) }}
        >
          <input
            type="checkbox"
            checked={packed.includes(item)}
            onChange={(event) =>
              update(
                event.target.checked
                  ? [...packed, item]
                  : packed.filter((i) => i !== item),
              )
            }
          />
          <span>{item}</span>
        </motion.label>
      ))}
    </>
  );
}

export function Enquiry({
  start,
  close,
}: {
  start: string;
  close: () => void;
}) {
  const [date, setDate] = useState(start);
  const [people, setPeople] = useState(1);
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);
  const [receipt, setReceipt] = useState("");
  const reduce = useReducedMotion();

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;
    const data = new FormData(event.currentTarget);
    setPending(true);
    setError("");
    try {
      const response = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.get("name"),
          email: data.get("email"),
          people,
          date,
        }),
      });
      const result = await response.json();
      if (response.ok && result.id)
        setReceipt(result.id.slice(0, 8).toUpperCase());
      else
        setError(
          result.error || "Your request could not be saved. Please try again.",
        );
    } catch {
      setError(
        "Couldn’t reach Fieldline. Check your connection and try again.",
      );
    } finally {
      setPending(false);
    }
  }

  const totalLabel = `CHF ${(2350 * people).toLocaleString("en-US")}`;

  return (
    <>
      <p className="kicker">Trek 04 &nbsp; / &nbsp; The High Bregaglia</p>
      <AnimatePresence mode="wait">
        {receipt ? (
          <motion.div
            key="receipt"
            role="status"
            initial={reduce ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: 0.35, ease: EASE }}
          >
            <h2 id="dialog-heading">Enquiry saved.</h2>
            <p>
              {departures.find((d) => d.id === date)?.dates} · {people}{" "}
              {people === 1 ? "trekker" : "trekkers"}
            </p>
            <p className="mt-2">Reference {receipt}</p>
            <p className="my-6 text-sm">
              This is a sample departure. Your request was saved on this site.
              No email was sent, no payment was taken and no places are
              reserved.
            </p>
            <motion.button
              className="action"
              onClick={close}
              whileHover={reduce ? undefined : { scale: 1.02 }}
              whileTap={reduce ? undefined : { scale: 0.97 }}
            >
              Done
            </motion.button>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            onSubmit={submit}
            initial={reduce ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: 0.25, ease: EASE }}
          >
            <h2 id="dialog-heading">Plan a trek</h2>
            <label>
              Departure
              <select value={date} onChange={(e) => setDate(e.target.value)}>
                {departures.map((d) => (
                  <option key={d.id} value={d.id}>
                    {d.dates}
                  </option>
                ))}
              </select>
            </label>
            <label>
              Number of trekkers
              <select
                value={people}
                onChange={(e) => setPeople(Number(e.target.value))}
              >
                {Array.from({ length: 8 }, (_, i) => (
                  <option key={i}>{i + 1}</option>
                ))}
              </select>
            </label>
            <label>
              Full name
              <input
                required
                autoComplete="name"
                name="name"
                maxLength={100}
                pattern=".*\S.*"
              />
            </label>
            <label>
              Email address
              <input
                required
                type="email"
                name="email"
                autoComplete="email"
                maxLength={254}
              />
            </label>
            <p className="flex justify-between font-semibold mt-5 overflow-hidden">
              <span>Total from</span>
              <AnimatePresence mode="wait">
                <motion.span
                  key={totalLabel}
                  initial={reduce ? false : { opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduce ? undefined : { opacity: 0, y: -6 }}
                  transition={{ duration: 0.2, ease: EASE }}
                >
                  {totalLabel}
                </motion.span>
              </AnimatePresence>
            </p>
            <p className="my-5 text-sm text-neutral-600">
              Sample departures. This saves an enquiry on the site without
              reserving a spot or taking payment.
            </p>
            {error && (
              <p role="alert" className="text-red-800 mb-3">
                {error}
              </p>
            )}
            <motion.button
              disabled={pending}
              className="action w-full"
              whileHover={reduce ? undefined : { scale: 1.015 }}
              whileTap={reduce ? undefined : { scale: 0.98 }}
            >
              {pending ? "Saving…" : "Submit enquiry"}
            </motion.button>
          </motion.form>
        )}
      </AnimatePresence>
    </>
  );
}

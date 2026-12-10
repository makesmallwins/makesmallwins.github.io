"use client";

import { useState } from "react";
import styles from "./page.module.css";

const sizes = [
  { id: "small", label: "Small", note: "under ¼ acre", price: 35 },
  { id: "medium", label: "Medium", note: "¼ – ½ acre", price: 50 },
  { id: "large", label: "Large", note: "½ – 1 acre", price: 75 },
];

const addons = [
  { id: "edging", label: "Edging & trimming", price: 8 },
  { id: "beds", label: "Bed weeding", price: 15 },
  { id: "leaves", label: "Leaf cleanup (fall)", price: 20 },
];

export default function QuoteCalculator() {
  const [size, setSize] = useState("medium");
  const [freq, setFreq] = useState("weekly");
  const [extras, setExtras] = useState({ edging: true });
  const [sent, setSent] = useState(false);

  const base = sizes.find((s) => s.id === size).price;
  const extra = addons
    .filter((a) => extras[a.id])
    .reduce((total, a) => total + a.price, 0);
  const perVisit = Math.round((base + extra) * (freq === "weekly" ? 1 : 1.15));
  const perMonth = perVisit * (freq === "weekly" ? 4 : 2);

  return (
    <form
      className={styles.quote}
      onSubmit={(event) => {
        event.preventDefault();
        setSent(true);
      }}
    >
      <h2 className={styles.quoteTitle}>Instant quote</h2>

      <fieldset>
        <legend>Yard size</legend>
        <div className={styles.chips}>
          {sizes.map((s) => (
            <label key={s.id} className={styles.chip}>
              <input
                type="radio"
                name="size"
                checked={size === s.id}
                onChange={() => setSize(s.id)}
              />
              <span>
                {s.label}
                <small>{s.note}</small>
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset>
        <legend>How often?</legend>
        <div className={styles.chips}>
          {["weekly", "biweekly"].map((f) => (
            <label key={f} className={styles.chip}>
              <input
                type="radio"
                name="freq"
                checked={freq === f}
                onChange={() => setFreq(f)}
              />
              <span>{f === "weekly" ? "Every week" : "Every other week"}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset>
        <legend>Extras</legend>
        <div className={styles.extras}>
          {addons.map((a) => (
            <label key={a.id} className={styles.extra}>
              <input
                type="checkbox"
                checked={Boolean(extras[a.id])}
                onChange={(event) =>
                  setExtras({ ...extras, [a.id]: event.target.checked })
                }
              />
              {a.label}
              <span>+${a.price}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className={styles.total} aria-live="polite">
        <span className={styles.totalPrice}>${perVisit}</span>
        <span>
          per visit
          <small>about ${perMonth} a month</small>
        </span>
      </div>

      <button type="submit" className={styles.button}>
        {sent ? "Request noted ✓" : "Request this quote"}
      </button>
      <p className={styles.fine}>
        {sent
          ? "On a real site, this would text the owner your details and send you a confirmation."
          : "Estimates only. A real site would confirm your address and send a firm quote."}
      </p>
    </form>
  );
}

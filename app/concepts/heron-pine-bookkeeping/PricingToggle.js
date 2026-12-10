"use client";

import { useState } from "react";
import styles from "./page.module.css";

const plans = [
  {
    name: "Tidy Up",
    price: "$250",
    note: "one-time",
    body: "A clean-slate cleanup so you know exactly where you stand.",
    perks: ["Catch up on past months", "Fix miscategorized items", "Plain-English summary"],
  },
  {
    name: "Monthly",
    monthly: 350,
    note: "",
    body: "Ongoing bookkeeping so your numbers are ready before you ask.",
    perks: ["Reconciled accounts", "Monthly profit & loss", "Quick questions answered", "Tax-ready year-end"],
    featured: true,
  },
  {
    name: "Year-end",
    price: "$450",
    note: "per year",
    body: "Everything your tax preparer needs, organized and handed over.",
    perks: ["Year-end review", "Preparer-ready reports", "1099 preparation"],
  },
];

export default function PricingToggle() {
  const [annual, setAnnual] = useState(false);

  return (
    <div>
      <div className={styles.toggle} role="group" aria-label="Billing period">
        <button
          type="button"
          aria-pressed={!annual}
          className={!annual ? styles.on : ""}
          onClick={() => setAnnual(false)}
        >
          Monthly
        </button>
        <button
          type="button"
          aria-pressed={annual}
          className={annual ? styles.on : ""}
          onClick={() => setAnnual(true)}
        >
          Annual <span>save 10%</span>
        </button>
      </div>

      <div className={styles.plans}>
        {plans.map((p) => {
          const monthlyPrice = annual ? Math.round(p.monthly * 0.9) : p.monthly;
          return (
            <article
              key={p.name}
              className={`${styles.plan} ${p.featured ? styles.featured : ""}`}
            >
              {p.featured && <span className={styles.badge}>Most popular</span>}
              <h3>{p.name}</h3>
              <p className={styles.price}>
                {p.monthly ? `$${monthlyPrice}` : p.price}
                <span>
                  {p.monthly ? " per month" : ` ${p.note}`}
                </span>
              </p>
              {p.monthly && annual && (
                <p className={styles.billed}>
                  Billed ${monthlyPrice * 12} per year
                </p>
              )}
              <p className={styles.planBody}>{p.body}</p>
              <ul>
                {p.perks.map((perk) => (
                  <li key={perk}>{perk}</li>
                ))}
              </ul>
            </article>
          );
        })}
      </div>
    </div>
  );
}

import Link from "next/link";
import styles from "./page.module.css";

export const metadata = {
  title: "Heron & Pine Bookkeeping (concept)",
  description:
    "A concept website for a fictional bookkeeping firm, built by Make Small Wins.",
  robots: { index: false, follow: false },
};

const packages = [
  {
    name: "Tidy Up",
    price: "$250",
    note: "one-time",
    body: "A clean-slate cleanup of your books so you know where you stand.",
    perks: ["Catch up on past months", "Fix miscategorized items", "Plain-English summary"],
  },
  {
    name: "Monthly",
    price: "$350",
    note: "per month",
    body: "Ongoing bookkeeping so your numbers are ready before you ask.",
    perks: ["Reconciled accounts", "Monthly profit & loss", "Quick questions answered", "Tax-ready year-end"],
    featured: true,
  },
  {
    name: "Year-end",
    price: "$450",
    note: "per year",
    body: "Everything your tax preparer needs, organized and handed over.",
    perks: ["Year-end review", "Preparer-ready reports", "1099 prep"],
  },
];

const steps = [
  {
    title: "Free 20-minute call",
    body: "Tell me how you track money today. No pitch, just a plan.",
  },
  {
    title: "Secure setup",
    body: "I connect to your accounts read-only and set up simple, repeatable routines.",
  },
  {
    title: "Calm, on-time books",
    body: "You get clear reports each month, and a person who answers your emails.",
  },
];

const faqs = [
  {
    q: "Do I need special software?",
    a: "No. I work with whatever you already use, and I can recommend something simple if you're still on spreadsheets.",
  },
  {
    q: "How do you keep my information safe?",
    a: "Read-only access where possible, two-factor authentication, and nothing stored on personal devices.",
  },
  {
    q: "Can you work with my tax preparer?",
    a: "Yes. I hand over organized, preparer-ready reports, and I'm happy to answer their questions directly.",
  },
];

export default function HeronPine() {
  return (
    <div className={styles.page}>
      <div className={styles.banner}>
        Concept project for a fictional business, built by{" "}
        <Link href="/">Make Small Wins</Link>. Prices and contact details are
        made up.
      </div>

      <header className={styles.header}>
        <div className={styles.container}>
          <span className={styles.logo}>
            <span className={styles.mark} aria-hidden="true">
              H&amp;P
            </span>
            Heron &amp; Pine
          </span>
          <nav aria-label="Concept site">
            <a href="#packages">Packages</a>
            <a href="#process">Process</a>
            <a href="#faq">FAQ</a>
            <a href="#call" className={styles.navCta}>
              Book a call
            </a>
          </nav>
        </div>
      </header>

      <main>
        <section className={styles.hero}>
          <div className={styles.container}>
            <p className={styles.kicker}>Bookkeeping for small businesses</p>
            <h1>
              Books you can stop <em>worrying about.</em>
            </h1>
            <p className={styles.lead}>
              Clear numbers, on time, from someone who explains them in plain
              English. Built for owners who&apos;d rather run the business than
              chase receipts.
            </p>
            <a href="#call" className={styles.button}>
              Book a free call
            </a>
            <ul className={styles.trust}>
              <li>Fixed monthly fees</li>
              <li>Read-only account access</li>
              <li>Replies within a day</li>
            </ul>
          </div>
        </section>

        <section id="packages" className={styles.section}>
          <div className={styles.container}>
            <h2>Simple packages</h2>
            <div className={styles.grid}>
              {packages.map((p) => (
                <article
                  key={p.name}
                  className={`${styles.card} ${p.featured ? styles.featured : ""}`}
                >
                  {p.featured && <span className={styles.badge}>Most popular</span>}
                  <h3>{p.name}</h3>
                  <p className={styles.price}>
                    {p.price} <span>{p.note}</span>
                  </p>
                  <p className={styles.body}>{p.body}</p>
                  <ul>
                    {p.perks.map((perk) => (
                      <li key={perk}>{perk}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="process" className={`${styles.section} ${styles.alt}`}>
          <div className={styles.container}>
            <h2>How we work together</h2>
            <ol className={styles.steps}>
              {steps.map((s, i) => (
                <li key={s.title}>
                  <span className={styles.stepNumber}>{i + 1}</span>
                  <div>
                    <h3>{s.title}</h3>
                    <p>{s.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="faq" className={styles.section}>
          <div className={styles.container}>
            <h2>Good questions</h2>
            <div className={styles.faqs}>
              {faqs.map((f) => (
                <details key={f.q}>
                  <summary>{f.q}</summary>
                  <p>{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section id="call" className={`${styles.section} ${styles.cta}`}>
          <div className={styles.container}>
            <h2>Let&apos;s look at your books together</h2>
            <p>
              Email <strong>hello@heronpine.example</strong> or call{" "}
              <strong>(555) 010-0789</strong>
            </p>
            <p className={styles.small}>
              A real site would embed a booking calendar here, so clients pick a
              time without a single back-and-forth email.
            </p>
          </div>
        </section>
      </main>

      <footer className={styles.footer}>
        <div className={styles.container}>
          © Heron &amp; Pine Bookkeeping (fictional) · Concept by{" "}
          <Link href="/">Make Small Wins</Link>
        </div>
      </footer>
    </div>
  );
}

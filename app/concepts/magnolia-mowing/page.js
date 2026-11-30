import Link from "next/link";
import styles from "./page.module.css";

export const metadata = {
  title: "Magnolia Mowing Co. (concept)",
  description:
    "A concept website for a fictional lawn care business, built by Make Small Wins.",
  robots: { index: false, follow: false },
};

const services = [
  {
    title: "Weekly mowing",
    body: "Crisp stripes, clean edges, and clippings gone before you get home.",
  },
  {
    title: "Edging & trimming",
    body: "Sidewalks, beds, and fence lines tidied every visit.",
  },
  {
    title: "Seasonal cleanup",
    body: "Leaves in fall, pine straw in spring, and a fresh start every season.",
  },
  {
    title: "Mulch & beds",
    body: "New mulch, weeded beds, and plants that survive a Mississippi summer.",
  },
];

const plans = [
  {
    name: "Tidy",
    price: "$40",
    note: "per visit, every other week",
    perks: ["Mow & blow", "Edging", "Text before we arrive"],
  },
  {
    name: "Weekly",
    price: "$35",
    note: "per visit, every week",
    perks: ["Mow & blow", "Edging & trimming", "Text before we arrive", "Rain-day make-up"],
    featured: true,
  },
  {
    name: "Full care",
    price: "$60",
    note: "per visit, every week",
    perks: ["Everything in Weekly", "Bed weeding", "Seasonal cleanup included"],
  },
];

const steps = [
  "Text us your address",
  "Get a flat quote within a day",
  "We show up. You enjoy the yard.",
];

export default function MagnoliaMowing() {
  return (
    <div className={styles.page}>
      <div className={styles.banner}>
        Concept project for a fictional business, built by{" "}
        <Link href="/">Make Small Wins</Link>. Prices and contact details are made up.
      </div>

      <header className={styles.header}>
        <div className={styles.container}>
          <span className={styles.logo}>
            <span className={styles.leaf} aria-hidden="true">
              ❦
            </span>
            Magnolia Mowing Co.
          </span>
          <nav aria-label="Concept site">
            <a href="#services">Services</a>
            <a href="#pricing">Pricing</a>
            <a href="#quote" className={styles.navCta}>
              Get a quote
            </a>
          </nav>
        </div>
      </header>

      <main>
        <section className={styles.hero}>
          <div className={styles.container}>
            <p className={styles.kicker}>Lawn care in Madison County</p>
            <h1>
              Your yard, <em>handled.</em>
            </h1>
            <p className={styles.lead}>
              Reliable weekly mowing and yard care for busy homeowners. Flat
              prices, friendly crew, and a text when we&apos;re on the way.
            </p>
            <a href="#quote" className={styles.button}>
              Get a free quote
            </a>
          </div>
        </section>

        <section id="services" className={styles.section}>
          <div className={styles.container}>
            <h2>What we do</h2>
            <div className={styles.grid}>
              {services.map((s) => (
                <article key={s.title} className={styles.card}>
                  <h3>{s.title}</h3>
                  <p>{s.body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="pricing" className={`${styles.section} ${styles.alt}`}>
          <div className={styles.container}>
            <h2>Simple, flat pricing</h2>
            <div className={styles.grid3}>
              {plans.map((p) => (
                <article
                  key={p.name}
                  className={`${styles.card} ${p.featured ? styles.featured : ""}`}
                >
                  {p.featured && <span className={styles.badge}>Most popular</span>}
                  <h3>{p.name}</h3>
                  <p className={styles.price}>{p.price}</p>
                  <p className={styles.note}>{p.note}</p>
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

        <section className={styles.section}>
          <div className={styles.container}>
            <h2>How it works</h2>
            <ol className={styles.steps}>
              {steps.map((s, i) => (
                <li key={s}>
                  <span className={styles.stepNumber}>{i + 1}</span>
                  {s}
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="quote" className={`${styles.section} ${styles.cta}`}>
          <div className={styles.container}>
            <h2>Ready for a better Saturday?</h2>
            <p>
              Text <strong>(555) 010-0123</strong> or email{" "}
              <strong>hello@magnoliamowing.example</strong>
            </p>
            <p className={styles.small}>
              On a real site, this is where a quote form and scheduling tool
              would live.
            </p>
          </div>
        </section>
      </main>

      <footer className={styles.footer}>
        <div className={styles.container}>
          © Magnolia Mowing Co. (fictional) · Concept by{" "}
          <Link href="/">Make Small Wins</Link>
        </div>
      </footer>
    </div>
  );
}

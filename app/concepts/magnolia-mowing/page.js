import ConceptBadge from "../ConceptBadge";
import QuoteCalculator from "./QuoteCalculator";
import styles from "./page.module.css";

export const metadata = {
  title: "Magnolia Mowing Co. (concept)",
  description:
    "A concept website for a fictional lawn care business, built by Make Small Wins.",
  robots: { index: false, follow: false },
};

const services = [
  {
    icon: "🌿",
    title: "Weekly mowing",
    body: "Crisp stripes, clean edges, and clippings gone before you get home.",
  },
  {
    icon: "✂️",
    title: "Edging & trimming",
    body: "Sidewalks, beds, and fence lines tidied every single visit.",
  },
  {
    icon: "🍂",
    title: "Seasonal cleanup",
    body: "Leaves in fall, pine straw in spring, a fresh start every season.",
  },
  {
    icon: "🪴",
    title: "Mulch & beds",
    body: "New mulch, weeded beds, and plants that survive a Mississippi summer.",
  },
];

const seasons = [
  { name: "Spring", icon: "🌱", body: "First mow, aeration, and fresh mulch.", color: "#7bbf6a" },
  { name: "Summer", icon: "☀️", body: "Weekly mowing, edging, and watering tips.", color: "#f6c453" },
  { name: "Fall", icon: "🍂", body: "Leaf cleanup and overseeding.", color: "#e08a3c" },
  { name: "Winter", icon: "❄️", body: "Dormant cleanup and spring planning.", color: "#7fa8c9" },
];

const towns = ["Madison", "Ridgeland", "Flora", "Canton", "Brandon", "Pearl"];

// Jagged blade-of-grass edge for the bottom of the hero
function grassPoints() {
  const points = ["0,100"];
  for (let i = 0; i <= 72; i += 1) {
    points.push(`${i * 20},${i % 2 === 0 ? 34 : 6 + ((i * 7) % 5) * 5}`);
  }
  points.push("1440,100");
  return points.join(" ");
}

export default function MagnoliaMowing() {
  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <div className={styles.container}>
          <span className={styles.logo}>
            <span aria-hidden="true">❦</span> Magnolia Mowing Co.
          </span>
          <nav aria-label="Concept site">
            <a href="#services">Services</a>
            <a href="#seasons">Year-round</a>
            <a href="#area">Service area</a>
          </nav>
        </div>
      </header>

      <main>
        <section className={styles.hero}>
          <div className={`${styles.container} ${styles.heroGrid}`}>
            <div>
              <p className={styles.kicker}>Lawn care · Madison County, MS</p>
              <h1>
                Your yard, <em>handled.</em>
              </h1>
              <p className={styles.lead}>
                Weekly mowing and yard care for busy homeowners. Flat prices, a
                friendly crew, and a text when we&apos;re on the way.
              </p>
              <ul className={styles.promises}>
                <li>Flat, honest pricing</li>
                <li>Text before we arrive</li>
                <li>Free rain-day make-up</li>
              </ul>
            </div>
            <QuoteCalculator />
          </div>
          <svg
            className={styles.grass}
            viewBox="0 0 1440 100"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <polygon points={grassPoints()} />
          </svg>
        </section>

        <section id="services" className={styles.section}>
          <div className={styles.container}>
            <h2>
              What we <em>do</em>
            </h2>
            <div className={styles.services}>
              {services.map((s) => (
                <article key={s.title} className={styles.service}>
                  <span className={styles.icon} aria-hidden="true">
                    {s.icon}
                  </span>
                  <div>
                    <h3>{s.title}</h3>
                    <p>{s.body}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="seasons" className={`${styles.section} ${styles.tint}`}>
          <div className={styles.container}>
            <h2>
              Every season, <em>covered</em>
            </h2>
            <div className={styles.seasons}>
              {seasons.map((s) => (
                <article
                  key={s.name}
                  className={styles.season}
                  style={{ "--season": s.color }}
                >
                  <span aria-hidden="true">{s.icon}</span>
                  <h3>{s.name}</h3>
                  <p>{s.body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="area" className={styles.section}>
          <div className={`${styles.container} ${styles.area}`}>
            <div>
              <h2>
                Close to <em>home</em>
              </h2>
              <p>
                We keep our routes tight so we can show up on time, every week.
                Right now we mow in:
              </p>
            </div>
            <ul className={styles.towns}>
              {towns.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </div>
        </section>

        <section className={styles.cta}>
          <div className={styles.container}>
            <h2>Ready for a better Saturday?</h2>
            <p>
              Text <strong>(555) 010-0123</strong> or email{" "}
              <strong>hello@magnoliamowing.example</strong>
            </p>
          </div>
        </section>
      </main>

      <footer className={styles.footer}>
        <div className={styles.container}>
          © Magnolia Mowing Co. (a fictional business). Prices, phone number, and
          email are made up.
        </div>
      </footer>
      <ConceptBadge />
    </div>
  );
}

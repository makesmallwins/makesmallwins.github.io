import Link from "next/link";
import styles from "./page.module.css";

export const metadata = {
  title: "Delta Smoke BBQ (concept)",
  description:
    "A concept website for a fictional BBQ food truck, built by Make Small Wins.",
  robots: { index: false, follow: false },
};

const stops = [
  { day: "Thu", where: "Downtown Square", time: "11am – 2pm" },
  { day: "Fri", where: "Riverfront Brewery Lot", time: "5pm – 9pm" },
  { day: "Sat", where: "Farmers Market", time: "9am – 1pm" },
  { day: "Sun", where: "Closed, we're smoking", time: "Pre-orders only" },
];

const menu = [
  {
    name: "Pulled pork plate",
    price: "$13",
    body: "Twelve hours over hickory, two sides, and a slice of white bread (tradition).",
  },
  {
    name: "Brisket sandwich",
    price: "$15",
    body: "Peppery bark, tender middle, pickles, and our house sauce.",
  },
  {
    name: "Smoked wings",
    price: "$11",
    body: "Dry rub, finished on the grill. Sauce on the side, like a gentleman.",
  },
  {
    name: "Mac & cheese",
    price: "$5",
    body: "Three cheeses and a crispy top. Yes, it's a main dish.",
  },
];

export default function DeltaSmoke() {
  return (
    <div className={styles.page}>
      <div className={styles.banner}>
        Concept project for a fictional business, built by{" "}
        <Link href="/">Make Small Wins</Link>. Menu, times, and contact details
        are made up.
      </div>

      <header className={styles.header}>
        <div className={styles.container}>
          <span className={styles.logo}>
            Delta <span>Smoke</span> BBQ
          </span>
          <nav aria-label="Concept site">
            <a href="#menu">Menu</a>
            <a href="#stops">Find us</a>
            <a href="#catering" className={styles.navCta}>
              Catering
            </a>
          </nav>
        </div>
      </header>

      <main>
        <section className={styles.hero}>
          <div className={styles.container}>
            <p className={styles.kicker}>Food truck · Mississippi Delta</p>
            <h1>
              Low, slow, <em>and loud.</em>
            </h1>
            <p className={styles.lead}>
              Hickory-smoked pork, brisket, and wings, served out of a truck with
              a very strong opinion about sauce.
            </p>
            <div className={styles.actions}>
              <a href="#stops" className={styles.button}>
                Where we&apos;re parked
              </a>
              <a href="#menu" className={styles.ghost}>
                See the menu
              </a>
            </div>
          </div>
        </section>

        <section id="menu" className={styles.section}>
          <div className={styles.container}>
            <h2>The menu</h2>
            <ul className={styles.menu}>
              {menu.map((m) => (
                <li key={m.name}>
                  <div className={styles.menuTop}>
                    <h3>{m.name}</h3>
                    <span className={styles.dots} aria-hidden="true" />
                    <span className={styles.price}>{m.price}</span>
                  </div>
                  <p>{m.body}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="stops" className={`${styles.section} ${styles.alt}`}>
          <div className={styles.container}>
            <h2>This week&apos;s stops</h2>
            <ul className={styles.stops}>
              {stops.map((s) => (
                <li key={s.day}>
                  <span className={styles.day}>{s.day}</span>
                  <span className={styles.where}>{s.where}</span>
                  <span className={styles.time}>{s.time}</span>
                </li>
              ))}
            </ul>
            <p className={styles.small}>
              On a real site, this list would update itself from a shared
              calendar, so you never edit the website to change a stop.
            </p>
          </div>
        </section>

        <section id="catering" className={`${styles.section} ${styles.cta}`}>
          <div className={styles.container}>
            <h2>Feeding a crowd?</h2>
            <p>
              Graduations, tailgates, weddings, and office lunches. Text{" "}
              <strong>(555) 010-0456</strong> or email{" "}
              <strong>eat@deltasmoke.example</strong>
            </p>
            <p className={styles.small}>
              A real site would have a catering request form that lands in your
              inbox with the date, headcount, and budget already organized.
            </p>
          </div>
        </section>
      </main>

      <footer className={styles.footer}>
        <div className={styles.container}>
          © Delta Smoke BBQ (fictional) · Concept by{" "}
          <Link href="/">Make Small Wins</Link>
        </div>
      </footer>
    </div>
  );
}

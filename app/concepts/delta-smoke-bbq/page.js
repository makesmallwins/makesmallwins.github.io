import ConceptBadge from "../ConceptBadge";
import TruckStatus from "./TruckStatus";
import styles from "./page.module.css";

export const metadata = {
  title: "Delta Smoke BBQ (concept)",
  description:
    "A concept website for a fictional BBQ food truck, built by Make Small Wins.",
  robots: { index: false, follow: false },
};

const plates = [
  { name: "Pulled pork plate", price: "13", body: "Twelve hours over hickory. Two sides and a slice of white bread (tradition)." },
  { name: "Brisket sandwich", price: "15", body: "Peppery bark, tender middle, pickles, house sauce." },
  { name: "Half rack ribs", price: "18", body: "Dry rub, glazed at the end. Fall-off-the-bone is a lie; these have bite." },
  { name: "Smoked wings (8)", price: "11", body: "Dry rub, finished on the grill. Sauce on the side, like a gentleman." },
];

const sides = [
  { name: "Mac & cheese", price: "5" },
  { name: "Collard greens", price: "4" },
  { name: "Smoked baked beans", price: "4" },
  { name: "Slaw", price: "3" },
  { name: "Banana pudding", price: "5" },
  { name: "Sweet tea", price: "2" },
];

const packs = [
  { feeds: "10", price: "$140", body: "Pulled pork, 2 sides, rolls, sauce" },
  { feeds: "25", price: "$325", body: "Pork + brisket, 3 sides, rolls, sauce", pick: true },
  { feeds: "50", price: "$600", body: "Full spread with dessert and tea" },
];

const tickerItems = ["Pulled pork", "Brisket", "Ribs", "Wings", "Mac & cheese", "Banana pudding"];

export default function DeltaSmoke() {
  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <div className={styles.container}>
          <span className={styles.logo}>Delta Smoke</span>
          <nav aria-label="Concept site">
            <a href="#where">Find the truck</a>
            <a href="#menu">Menu</a>
            <a href="#catering">Catering</a>
          </nav>
        </div>
      </header>

      <main>
        <section className={styles.hero}>
          <div className={`${styles.container} ${styles.heroInner}`}>
            <p className={styles.tag}>Mississippi Delta · Food truck</p>
            <h1>
              <span>Delta</span>
              <span className={styles.smoke}>Smoke</span>
            </h1>
            <p className={styles.heroCopy}>
              Hickory-smoked pork, brisket, and ribs. Served out of a truck with
              a very strong opinion about sauce.
            </p>
            <a href="#where" className={styles.button}>
              Where we&apos;re parked
            </a>

            <svg
              className={styles.stamp}
              viewBox="0 0 200 200"
              aria-hidden="true"
            >
              <defs>
                <path
                  id="stampCircle"
                  d="M100,100 m-74,0 a74,74 0 1,1 148,0 a74,74 0 1,1 -148,0"
                />
              </defs>
              <circle cx="100" cy="100" r="96" className={styles.stampRing} />
              <text className={styles.stampText}>
                <textPath href="#stampCircle">
                  HICKORY SMOKED ✦ NO SHORTCUTS ✦ HICKORY SMOKED ✦ NO SHORTCUTS ✦
                </textPath>
              </text>
              <text x="100" y="118" textAnchor="middle" className={styles.stampBig}>
                BBQ
              </text>
            </svg>
          </div>
        </section>

        <div className={styles.ticker} aria-hidden="true">
          <div className={styles.track}>
            {[0, 1].map((n) => (
              <span key={n}>
                {tickerItems.map((t) => (
                  <b key={`${n}-${t}`}>
                    {t} <i>✦</i>{" "}
                  </b>
                ))}
              </span>
            ))}
          </div>
        </div>

        <section id="where" className={styles.section}>
          <div className={styles.container}>
            <h2>Find the truck</h2>
            <TruckStatus />
          </div>
        </section>

        <section id="menu" className={styles.boardSection}>
          <div className={styles.container}>
            <div className={styles.board}>
              <h2 className={styles.boardTitle}>Today&apos;s board</h2>
              <div className={styles.boardCols}>
                <div>
                  <h3>Plates</h3>
                  <ul>
                    {plates.map((p) => (
                      <li key={p.name}>
                        <div className={styles.row}>
                          <span>{p.name}</span>
                          <span className={styles.leader} aria-hidden="true" />
                          <span>${p.price}</span>
                        </div>
                        <p>{p.body}</p>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3>Sides &amp; extras</h3>
                  <ul>
                    {sides.map((s) => (
                      <li key={s.name}>
                        <div className={styles.row}>
                          <span>{s.name}</span>
                          <span className={styles.leader} aria-hidden="true" />
                          <span>${s.price}</span>
                        </div>
                      </li>
                    ))}
                  </ul>
                  <p className={styles.chalkNote}>
                    Sold out is sold out. Come early, stay for seconds.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="catering" className={styles.section}>
          <div className={styles.container}>
            <h2>Feeding a crowd?</h2>
            <p className={styles.sectionLead}>
              Graduations, tailgates, weddings, and office lunches. Pick a size,
              we show up hot.
            </p>
            <div className={styles.packs}>
              {packs.map((p) => (
                <article
                  key={p.feeds}
                  className={`${styles.pack} ${p.pick ? styles.pick : ""}`}
                >
                  {p.pick && <span className={styles.sticker}>Crowd favorite</span>}
                  <p className={styles.feeds}>
                    Feeds <strong>{p.feeds}</strong>
                  </p>
                  <p className={styles.packPrice}>{p.price}</p>
                  <p className={styles.packBody}>{p.body}</p>
                </article>
              ))}
            </div>
            <p className={styles.contact}>
              Text <strong>(555) 010-0456</strong> or email{" "}
              <strong>eat@deltasmoke.example</strong>
            </p>
          </div>
        </section>
      </main>

      <footer className={styles.footer}>
        <div className={styles.container}>
          © Delta Smoke BBQ (a fictional business). Menu, prices, and contact
          details are made up.
        </div>
      </footer>
      <ConceptBadge />
    </div>
  );
}

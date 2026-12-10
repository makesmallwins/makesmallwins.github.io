import ConceptBadge from "../ConceptBadge";
import PricingToggle from "./PricingToggle";
import styles from "./page.module.css";

export const metadata = {
  title: "Heron & Pine Bookkeeping (concept)",
  description:
    "A concept website for a fictional bookkeeping firm, built by Make Small Wins.",
  robots: { index: false, follow: false },
};

const months = [
  { m: "Jan", revenue: 62, expenses: 48 },
  { m: "Feb", revenue: 55, expenses: 44 },
  { m: "Mar", revenue: 71, expenses: 50 },
  { m: "Apr", revenue: 68, expenses: 52 },
  { m: "May", revenue: 80, expenses: 55 },
  { m: "Jun", revenue: 88, expenses: 58 },
];

const steps = [
  {
    title: "A free 20-minute call",
    body: "Tell me how you track money today. No pitch, just a plan you can follow.",
  },
  {
    title: "Secure setup",
    body: "I connect to your accounts with read-only access and set up simple, repeatable routines.",
  },
  {
    title: "Clear reports, every month",
    body: "You get a one-page report you can actually read, and a person who answers your emails.",
  },
];

const faqs = [
  {
    q: "Do I need special software?",
    a: "No. I work with whatever you already use, and I can recommend something simple if you're still on spreadsheets.",
  },
  {
    q: "How do you keep my information safe?",
    a: "Read-only access where possible, two-factor authentication everywhere, and nothing stored on personal devices.",
  },
  {
    q: "Can you work with my tax preparer?",
    a: "Yes. I hand over organized, preparer-ready reports, and I'm happy to answer their questions directly.",
  },
];

export default function HeronPine() {
  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <div className={styles.container}>
          <span className={styles.logo}>
            <span className={styles.mark} aria-hidden="true">
              H&amp;P
            </span>
            Heron &amp; Pine
          </span>
          <nav aria-label="Concept site">
            <a href="#report">Sample report</a>
            <a href="#pricing">Pricing</a>
            <a href="#process">Process</a>
            <a href="#faq">FAQ</a>
          </nav>
        </div>
      </header>

      <main>
        <section className={styles.hero}>
          <div className={`${styles.container} ${styles.heroGrid}`}>
            <div>
              <p className={styles.kicker}>Bookkeeping for small businesses</p>
              <h1>
                Books you can stop <em>worrying about.</em>
              </h1>
              <p className={styles.lead}>
                Clear numbers, on time, from someone who explains them in plain
                English. For owners who&apos;d rather run the business than chase
                receipts.
              </p>
              <a href="#call" className={styles.button}>
                Book a free call
              </a>
              <ul className={styles.trust}>
                <li>Fixed monthly fees</li>
                <li>Read-only access</li>
                <li>Replies within a day</li>
              </ul>
            </div>

            <figure id="report" className={styles.report}>
              <figcaption>
                <span>Monthly report · sample</span>
                <span className={styles.ok}>✓ Reconciled</span>
              </figcaption>
              <div className={styles.kpis}>
                <div>
                  <small>Revenue</small>
                  <strong>$88,400</strong>
                </div>
                <div>
                  <small>Expenses</small>
                  <strong>$58,100</strong>
                </div>
                <div>
                  <small>Net profit</small>
                  <strong className={styles.net}>$30,300</strong>
                </div>
              </div>
              <div className={styles.chart} role="img" aria-label="Revenue and expenses by month, January to June">
                {months.map((x) => (
                  <div key={x.m} className={styles.bars}>
                    <div className={styles.barPair}>
                      <span style={{ height: `${x.revenue}%` }} className={styles.rev} />
                      <span style={{ height: `${x.expenses}%` }} className={styles.exp} />
                    </div>
                    <small>{x.m}</small>
                  </div>
                ))}
              </div>
              <div className={styles.legend}>
                <span>
                  <i className={styles.rev} /> Revenue
                </span>
                <span>
                  <i className={styles.exp} /> Expenses
                </span>
              </div>
            </figure>
          </div>
        </section>

        <section id="pricing" className={styles.section}>
          <div className={styles.container}>
            <h2>
              Simple, <em>honest</em> pricing
            </h2>
            <PricingToggle />
          </div>
        </section>

        <section id="process" className={`${styles.section} ${styles.tint}`}>
          <div className={`${styles.container} ${styles.processGrid}`}>
            <h2>
              How we work <em>together</em>
            </h2>
            <ol className={styles.timeline}>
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
            <h2>
              Good <em>questions</em>
            </h2>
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

        <section id="call" className={styles.cta}>
          <div className={styles.container}>
            <h2>Let&apos;s look at your books together.</h2>
            <p>
              Email <strong>hello@heronpine.example</strong> or call{" "}
              <strong>(555) 010-0789</strong>
            </p>
          </div>
        </section>
      </main>

      <footer className={styles.footer}>
        <div className={styles.container}>
          © Heron &amp; Pine Bookkeeping (a fictional business). Prices, figures,
          and contact details are made up.
        </div>
      </footer>
      <ConceptBadge />
    </div>
  );
}

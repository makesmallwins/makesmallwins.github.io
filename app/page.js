import Image from "next/image";
import ContactForm from "@/components/ContactForm";

const CONTACT_EMAIL = "tmillsdev@gmail.com";

const services = [
  {
    icon: "⟳",
    title: "Automations",
    body: "Reconciling spreadsheets by hand, chasing approvals over email, copy-pasting between systems? I build Power Automate and SharePoint workflows that do the boring parts for you, reliably, every time.",
  },
  {
    icon: "▤",
    title: "Websites",
    body: "Fast, clean, mobile-friendly sites that explain what you do and make it easy to reach you. No bloat, no mystery monthly fees, and you own it.",
  },
  {
    icon: "{ }",
    title: "Custom tools & software",
    body: "When off-the-shelf software almost fits, I build the small, focused tool that actually does: dashboards, internal apps, integrations, and glue between the things you already use.",
  },
];

const signs = [
  "Someone on your team spends hours a week moving data from one place to another.",
  "Your \"system\" is a spreadsheet with a name like final_v7_REAL.xlsx.",
  "You know there's a better way, but nobody has time to build it.",
];

const steps = [
  {
    title: "Tell me what's annoying",
    body: "Describe the task that eats your time. No technical vocabulary required.",
  },
  {
    title: "We pick the first win",
    body: "I suggest a small, clear starting point with a fixed scope and price, so there are no surprises.",
  },
  {
    title: "I build it, you enjoy it",
    body: "You get something working quickly, plus a plain-English walkthrough. Then we decide what to tackle next, if anything.",
  },
];

const wins = [
  { done: true, text: "Invoice reconciliation", note: "automated" },
  { done: true, text: "Approval email chains", note: "retired" },
  { done: true, text: "Copy-paste Fridays", note: "cancelled" },
  { done: false, text: "Your first win", note: "up next" },
];

const projects = [
  {
    name: "Mississippi BrewHouse",
    description:
      "A place to explore Mississippi breweries, share comments, and keep track of your visits.",
    tags: "React / Ruby on Rails / PostgreSQL",
    image: "/images/brewhouse.jpg",
    alt: "Mississippi BrewHouse home page with friends toasting on a rooftop",
    github: "https://github.com/tmills5/MississippiBrewHouse",
    demo: "https://www.youtube.com/watch?v=7QCDnaLYCTQ",
  },
  {
    name: "ParkIt",
    description:
      "An application for discovering national parks and finding information for your next adventure.",
    tags: "React / Ruby on Rails / PostgreSQL",
    image: "/images/parkit.jpg",
    alt: "ParkIt national parks application home page",
    github: "https://github.com/tmills5/parkIt",
    demo: "https://www.youtube.com/watch?v=eBRX8kT4M68",
  },
  {
    name: "The Fire Sphere",
    description:
      "A fire department management application built around schedules, assignments, and time-off requests.",
    tags: "React / Ruby on Rails / PostgreSQL",
    image: "/images/fire-sphere.jpg",
    alt: "The Fire Sphere management application sign-in screen",
    github: "https://github.com/tmills5/fire-sphere-1",
  },
];

const concepts = [
  {
    name: "Magnolia Mowing Co.",
    description:
      "A concept site for a fictional lawn care business: clear services, flat pricing, and one obvious next step.",
    tags: "Concept / Next.js",
    image: "/images/concept-magnolia.jpg",
    alt: "Magnolia Mowing Co. concept website hero reading 'Your yard, handled.'",
    href: "/concepts/magnolia-mowing/",
  },
];

// Fill this in once you've built a demo automation on sample data, then it
// appears automatically. `metrics` and `videoUrl` are optional.
// Example:
// {
//   title: "Weekly invoice reconciliation",
//   problem: "Matching invoices to a spreadsheet by hand every week.",
//   build: "A Power Automate flow that matches records and flags mismatches.",
//   result: "A clean report lands in the inbox with no copy-paste.",
//   videoUrl: "https://www.youtube.com/watch?v=...",
//   metrics: [{ label: "Weekly time", before: "3 hours", after: "5 minutes" }],
// }
const automationDemo = null;

// Add real quotes (with permission) and a "What people say" section appears.
// Example: { quote: "...", name: "Jane Doe", role: "Owner, Doe Landscaping" }
const testimonials = [];

const flow = [
  {
    title: "Data shows up",
    body: "A form, an email, or a spreadsheet drops in new information.",
  },
  {
    title: "One tidy home",
    body: "It lands in a SharePoint list, your single source of truth.",
  },
  {
    title: "The flow does the work",
    body: "Power Automate matches records, flags mismatches, and routes approvals.",
  },
  {
    title: "You get the answer",
    body: "A clean report or a nudge in your inbox. No copy-paste required.",
  },
];

function Brand() {
  return (
    <a href="#top" className="brand">
      <span className="brand-mark">
        S<span>W</span>
      </span>
      Make Small Wins
    </a>
  );
}

export default function Home() {
  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <header className="site-header">
        <div className="container header-inner">
          <Brand />
          <nav aria-label="Primary">
            <a href="#services">What I do</a>
            <a href="#work">Work</a>
            <a href="#how">How it works</a>
            <a href="#about">About</a>
          </nav>
          <a href="#contact" className="header-cta">
            Get in touch <span aria-hidden="true">→</span>
          </a>
        </div>
      </header>

      <main id="main">
        <section id="top" className="hero">
          <div className="container hero-grid">
            <div>
              <p className="eyebrow">
                <span className="dot" />
                Automation, websites &amp; custom software
              </p>
              <h1>
                Less busywork. More <em>small wins.</em>
              </h1>
              <p className="hero-description">
                I build automations, websites, and custom tools for small
                businesses, so the repetitive stuff takes care of itself and you
                can get back to the work only you can do.
              </p>
              <div className="hero-actions">
                <a href="#contact" className="button button-dark">
                  Let&apos;s find your first win <span aria-hidden="true">→</span>
                </a>
                <a href="#services" className="text-link">
                  See what I do <span aria-hidden="true">→</span>
                </a>
              </div>
            </div>

            <div className="win-card" aria-label="Example list of automated wins">
              <p className="win-card-label">WIN TRACKER</p>
              <ul>
                {wins.map((w) => (
                  <li key={w.text} className={w.done ? "done" : "next"}>
                    <span className="check" aria-hidden="true">
                      {w.done ? "✓" : ""}
                    </span>
                    <span className="win-text">{w.text}</span>
                    <span className="win-note">{w.note}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section id="services" className="section">
          <div className="container">
            <div className="section-heading">
              <h2>
                What I <em>do</em>
              </h2>
              <p>
                Three ways I can give you hours back. Start with one, add more
                later.
              </p>
            </div>
            <div className="service-grid">
              {services.map((s, i) => (
                <article key={s.title} className="service-card">
                  <span className="service-number">0{i + 1}</span>
                  <div className="service-icon" aria-hidden="true">
                    {s.icon}
                  </div>
                  <h3>{s.title}</h3>
                  <p>{s.body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="work" className="section section-alt">
          <div className="container">
            <div className="section-heading">
              <h2>
                Things I&apos;ve <em>built</em>
              </h2>
              <p>
                A few apps and websites I&apos;ve built from scratch, with code
                and demos you can poke at.
              </p>
            </div>
            <div className="projects">
              {projects.map((p, i) => (
                <article key={p.name} className="project-card">
                  <div className="project-image">
                    <Image src={p.image} alt={p.alt} width={1000} height={625} />
                  </div>
                  <div className="project-content">
                    <p className="project-meta">
                      <span>Project / 0{i + 1}</span>
                      <span>{p.tags}</span>
                    </p>
                    <h3>{p.name}</h3>
                    <p>{p.description}</p>
                    <div className="project-links">
                      <a href={p.github} target="_blank" rel="noreferrer">
                        View code <span aria-hidden="true">↗</span>
                      </a>
                      {p.demo && (
                        <a href={p.demo} target="_blank" rel="noreferrer">
                          Watch demo <span aria-hidden="true">↗</span>
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>
            <div className="subhead">
              <h3>Concept sites</h3>
              <p>
                Sample websites for fictional businesses, built to show how I&apos;d
                approach yours. Click through, they&apos;re live.
              </p>
            </div>
            <div className="projects">
              {concepts.map((c) => (
                <article key={c.name} className="project-card">
                  <div className="project-image">
                    <Image src={c.image} alt={c.alt} width={1000} height={625} />
                  </div>
                  <div className="project-content">
                    <p className="project-meta">
                      <span>Concept</span>
                      <span>{c.tags}</span>
                    </p>
                    <h3>{c.name}</h3>
                    <p>{c.description}</p>
                    <div className="project-links">
                      <a href={c.href}>
                        View live concept <span aria-hidden="true">→</span>
                      </a>
                    </div>
                  </div>
                </article>
              ))}
              <a href="#contact" className="project-card project-card-cta">
                <span className="project-cta-plus" aria-hidden="true">
                  +
                </span>
                <h3>Your business here</h3>
                <p>
                  Tell me what you do and I&apos;ll sketch how your site or
                  automation could look.
                </p>
                <span className="project-links">
                  Start a project <span aria-hidden="true">→</span>
                </span>
              </a>
            </div>
            <a
              className="text-link more-work"
              href="https://github.com/tmills5"
              target="_blank"
              rel="noreferrer"
            >
              More on GitHub <span aria-hidden="true">↗</span>
            </a>
          </div>
        </section>

        <section className="section">
          <div className="container">
            <div className="section-heading">
              <h2>
                What an <em>automation</em> looks like
              </h2>
              <p>
                A typical reconciliation flow, simplified. The tools change, the
                idea doesn&apos;t: hand the boring parts to a robot.
              </p>
            </div>
            <ol className="flow">
              {flow.map((f, i) => (
                <li key={f.title} className="flow-step">
                  <span className="step-number" aria-hidden="true">
                    {i + 1}
                  </span>
                  <h3>{f.title}</h3>
                  <p>{f.body}</p>
                </li>
              ))}
            </ol>
            <p className="flow-note">
              Illustrative example. The real automations I&apos;ve built at my day
              job stay confidential, but I&apos;m happy to walk you through how I
              would approach yours.
            </p>

            {automationDemo && (
              <div className="demo">
                <p className="eyebrow">
                  <span className="dot" />
                  Demo project · sample data
                </p>
                <h3>{automationDemo.title}</h3>
                <div className="demo-grid">
                  <div>
                    <h4>The problem</h4>
                    <p>{automationDemo.problem}</p>
                  </div>
                  <div>
                    <h4>What I built</h4>
                    <p>{automationDemo.build}</p>
                  </div>
                  <div>
                    <h4>The result</h4>
                    <p>{automationDemo.result}</p>
                  </div>
                </div>
                {automationDemo.metrics?.length > 0 && (
                  <ul className="metrics">
                    {automationDemo.metrics.map((m) => (
                      <li key={m.label}>
                        <span className="metric-label">{m.label}</span>
                        <span className="metric-values">
                          <s>{m.before}</s> → <strong>{m.after}</strong>
                        </span>
                      </li>
                    ))}
                  </ul>
                )}
                {automationDemo.videoUrl && (
                  <a
                    className="button button-dark"
                    href={automationDemo.videoUrl}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Watch the demo <span aria-hidden="true">↗</span>
                  </a>
                )}
              </div>
            )}
          </div>
        </section>

        <section className="section section-alt">
          <div className="container">
            <h2>
              Sound <em>familiar?</em>
            </h2>
            <ul className="signs">
              {signs.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
            <p className="signs-outro">
              If you nodded at any of those, we should talk. It&apos;s usually a
              smaller fix than you think.
            </p>
          </div>
        </section>

        <section id="how" className="section">
          <div className="container">
            <div className="section-heading">
              <h2>
                How it <em>works</em>
              </h2>
            </div>
            <ol className="service-grid steps">
              {steps.map((s, i) => (
                <li key={s.title} className="service-card">
                  <span className="step-number" aria-hidden="true">
                    {i + 1}
                  </span>
                  <h3>{s.title}</h3>
                  <p>{s.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="about" className="section section-alt">
          <div className="container about-grid">
            <div className="about">
              <p className="eyebrow">
                <span className="dot" />
                About
              </p>
              <h2>
                About <em>me</em>
              </h2>
              <p>
                By day I&apos;m an enterprise software developer, building and
                automating systems that real people depend on. By night I bring
                that same discipline to small businesses, minus the committee
                meetings.
              </p>
              <p>
                The name is the philosophy: big projects are just small wins
                stacked up. I take the work seriously, just not myself.
              </p>
            </div>
            <figure className="polaroid">
              <span className="tape" aria-hidden="true" />
              <Image
                src="/images/desk.jpg"
                alt="Smiling developer in a ball cap at a desk with two monitors"
                width={600}
                height={800}
              />
              <figcaption>me, automating something</figcaption>
            </figure>
          </div>
        </section>

        {testimonials.length > 0 && (
          <section className="section">
            <div className="container">
              <h2>
                What people <em>say</em>
              </h2>
              <div className="quotes">
                {testimonials.map((t) => (
                  <figure key={t.name} className="quote">
                    <blockquote>&ldquo;{t.quote}&rdquo;</blockquote>
                    <figcaption>
                      <strong>{t.name}</strong>
                      <span>{t.role}</span>
                    </figcaption>
                  </figure>
                ))}
              </div>
            </div>
          </section>
        )}

        <section id="contact" className="section contact">
          <div className="container contact-grid">
            <div>
              <p className="eyebrow">
                <span className="dot" />
                Contact
              </p>
              <h2>
                Let&apos;s <em>talk</em>
              </h2>
              <p className="contact-copy">
                Tell me what&apos;s eating your time. I&apos;ll reply with honest
                thoughts on whether (and how) it can be automated. No pressure, no
                jargon.
              </p>
              <div className="person">
                <Image
                  src="/images/avatar.jpg"
                  alt="Portrait of the developer"
                  width={381}
                  height={622}
                />
                <p>
                  <strong>You&apos;ll hear back from me.</strong>
                  <span>An actual human, not a chatbot.</span>
                </p>
              </div>
              <p className="contact-detail">
                OR EMAIL{" "}
                <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
              </p>
            </div>
            <ContactForm />
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer-inner">
          <Brand />
          <p>© {new Date().getFullYear()} Make Small Wins</p>
        </div>
      </footer>
    </>
  );
}

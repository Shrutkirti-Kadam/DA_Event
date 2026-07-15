const services = [
  {
    number: "01",
    title: "Event strategy & production",
    text: "One clear plan from first brief to final cue—concept, budgets, logistics, vendors and on-ground delivery.",
  },
  {
    number: "02",
    title: "Stage & spatial design",
    text: "Purpose-built environments, sets and audience journeys that turn every venue into a branded experience.",
  },
  {
    number: "03",
    title: "Show technology",
    text: "LED, light, sound, projection and show control composed as one seamless live system.",
  },
  {
    number: "04",
    title: "Brand experiences",
    text: "Launches, annual days, conferences and culture moments designed to be felt—and remembered.",
  },
];

const projects = [
  {
    image: "/events/logitech-stage-01.jpeg",
    alt: "Logitech anniversary event stage with warm orange architectural panels",
    client: "Logitech",
    title: "A decade, brought to life",
    type: "Anniversary experience",
    className: "project-wide",
  },
  {
    image: "/events/values-day.jpeg",
    alt: "Curved blue LED stage for Values Day 2024",
    client: "Values Day 2024",
    title: "One room. One shared direction.",
    type: "Corporate experience",
    className: "project-tall",
  },
  {
    image: "/events/fuel-anniversary.jpeg",
    alt: "Blue Logitech Fuel 15 year celebration stage and runway",
    client: "Logitech Fuel",
    title: "Fifteen years of energy",
    type: "Celebration & live show",
    className: "project-standard",
  },
  {
    image: "/events/airtel-team-01.jpeg",
    alt: "Airtel Team 23 stage glowing in gold and purple",
    client: "Airtel Team 23",
    title: "The team takes centre stage",
    type: "Annual team event",
    className: "project-wide",
  },
  {
    image: "/events/logitech-stage-02.jpeg",
    alt: "Wide view of a Logitech corporate event stage",
    client: "Logitech",
    title: "Built from every angle",
    type: "Stage & spatial design",
    className: "project-standard",
  },
  {
    image: "/events/airtel-team-02.jpeg",
    alt: "Airtel Team 23 stage viewed through rows of audience seating",
    client: "Airtel Team 23",
    title: "Ready for the room",
    type: "Production & technology",
    className: "project-tall",
  },
];

const navItems = ["About", "Services", "Portfolio", "Clients", "Contact"];

export default function Home() {
  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#home" aria-label="DA Events home">
          <span className="brand-mark">DA</span>
          <span className="brand-divider" aria-hidden="true" />
          <span className="brand-label">EVENTS</span>
        </a>

        <nav className="desktop-nav" aria-label="Primary navigation">
          {navItems.map((item) => (
            <a href={`#${item.toLowerCase()}`} key={item}>
              {item}
            </a>
          ))}
        </nav>

        <a className="header-cta" href="#contact">
          Start a project <span aria-hidden="true">↗</span>
        </a>

        <details className="mobile-menu">
          <summary aria-label="Open navigation menu">
            <span>Menu</span>
            <i aria-hidden="true" />
          </summary>
          <nav aria-label="Mobile navigation">
            {navItems.map((item) => (
              <a href={`#${item.toLowerCase()}`} key={item}>
                {item} <span aria-hidden="true">↘</span>
              </a>
            ))}
          </nav>
        </details>
      </header>

      <section className="hero" id="home" aria-label="DA Events introduction">
        <div className="hero-photo" aria-hidden="true" />
        <div className="hero-noise" aria-hidden="true" />
        <div className="hero-content">
          <p className="eyebrow"><span /> Events · Environments · Experiences</p>
          <h1>
            We build
            <span>the moment.</span>
          </h1>
          <div className="hero-foot">
            <p>
              From the first sketch to the final spotlight, we create live
              experiences people carry with them.
            </p>
            <a className="circle-link" href="#portfolio" aria-label="Explore selected work">
              <span>Explore<br />our work</span>
              <b aria-hidden="true">↓</b>
            </a>
          </div>
        </div>
        <p className="hero-index" aria-hidden="true">EST. / INDIA / LIVE</p>
      </section>

      <section className="about section" id="about">
        <div className="section-kicker">
          <span>01</span>
          <p>Who we are</p>
        </div>
        <div className="about-grid">
          <h2>
            A live experience should do more than fill a room.
            <em> It should move it.</em>
          </h2>
          <div className="about-copy">
            <p>
              DA Events is an experience-led event studio. We bring strategy,
              design, production and technology under one roof to make ambitious
              ideas feel effortless in the room.
            </p>
            <p>
              Corporate stage or culture-defining celebration, we sweat every
              sightline, transition and cue—because the smallest details create
              the biggest feeling.
            </p>
            <a className="text-link" href="#services">How we work <span>↘</span></a>
          </div>
        </div>
        <div className="principles" aria-label="Our approach">
          <div><strong>End-to-end</strong><span>One accountable team</span></div>
          <div><strong>Experience first</strong><span>Designed around people</span></div>
          <div><strong>Built to scale</strong><span>From intimate to iconic</span></div>
        </div>
      </section>

      <section className="services section" id="services">
        <div className="section-kicker light">
          <span>02</span>
          <p>What we do</p>
        </div>
        <div className="services-heading">
          <h2>Every moving part.<br /><em>One clear vision.</em></h2>
          <p>We shape the idea, build the world around it and run the room when it matters.</p>
        </div>
        <div className="service-list">
          {services.map((service) => (
            <article className="service-card" key={service.number}>
              <span className="service-number">{service.number}</span>
              <h3>{service.title}</h3>
              <p>{service.text}</p>
              <span className="service-arrow" aria-hidden="true">↗</span>
            </article>
          ))}
        </div>
      </section>

      <section className="portfolio section" id="portfolio">
        <div className="section-kicker">
          <span>03</span>
          <p>Selected work</p>
        </div>
        <div className="portfolio-heading">
          <h2>Spaces that<br /><em>became stories.</em></h2>
          <p>Selected stages, celebrations and brand moments created for teams that wanted the room to feel different.</p>
        </div>
        <div className="project-grid">
          {projects.map((project, index) => (
            <figure className={`project ${project.className}`} key={`${project.client}-${index}`}>
              <div className="project-image">
                <img src={project.image} alt={project.alt} loading={index < 2 ? "eager" : "lazy"} />
                <span className="project-count">0{index + 1}</span>
              </div>
              <figcaption>
                <div>
                  <p>{project.client}</p>
                  <h3>{project.title}</h3>
                </div>
                <span>{project.type}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="clients" id="clients">
        <div className="client-intro">
          <div className="section-kicker light">
            <span>04</span>
            <p>Clients</p>
          </div>
          <h2>Built with teams<br />who think <em>forward.</em></h2>
          <p>Trusted to translate brand stories into rooms people remember.</p>
        </div>
        <div className="client-marquee" aria-label="Selected clients">
          <div>
            <span>LOGITECH</span><i>✦</i><span>AIRTEL</span><i>✦</i><span>LOGITECH</span><i>✦</i><span>AIRTEL</span><i>✦</i>
          </div>
        </div>
        <div className="client-note">
          <p>Technology</p><p>Telecom</p><p>Culture</p><p>Leadership</p>
        </div>
      </section>

      <section className="contact section" id="contact">
        <div className="contact-top">
          <div className="section-kicker">
            <span>05</span>
            <p>Contact</p>
          </div>
          <p className="contact-aside">Have a date in mind?<br />Let&apos;s make it count.</p>
        </div>
        <h2>Let&apos;s make<br /><em>it happen.</em></h2>
        <a className="email-link" href="mailto:hello@daevents.in">
          <span>hello@daevents.in</span>
          <b aria-hidden="true">↗</b>
        </a>
        <div className="contact-details">
          <p><span>Based in</span>India · Producing everywhere</p>
          <p><span>Project enquiries</span>Corporate · Brand · Live</p>
          <p><span>Follow</span><a href="#portfolio">Instagram</a> · <a href="#portfolio">LinkedIn</a></p>
        </div>
      </section>

      <footer>
        <a className="brand footer-brand" href="#home" aria-label="Back to top">
          <span className="brand-mark">DA</span>
          <span className="brand-divider" aria-hidden="true" />
          <span className="brand-label">EVENTS</span>
        </a>
        <p>© 2026 DA Events. Made for the moment.</p>
        <a href="#home">Back to top ↑</a>
      </footer>
    </main>
  );
}

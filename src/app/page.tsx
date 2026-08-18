import Link from "next/link";
import SiteHeader from "./components/SiteHeader";
import SiteFooter from "./components/SiteFooter";

const approach = [
  {
    number: "01",
    title: "Discover",
    text: "Start with the work as it actually happens — the pressure, the handoffs, and the information people need at the counter.",
  },
  {
    number: "02",
    title: "Design",
    text: "Turn proven methods into software that is clear, honest, and usable in a live operation — not a pile of extra screens to manage.",
  },
  {
    number: "03",
    title: "Build",
    text: "Ship tools that reduce repetitive work and keep the system of record in place. TekBox is the product currently in development.",
  },
];

export default function Home() {
  return (
    <main className="theme-bt">
      <SiteHeader variant="studio" />

      <section className="page-hero" id="top" style={{ backgroundImage: "url(/images/heroes/studio/network.jpg)" }}>
        <div className="page-hero__shade" aria-hidden="true" />
        <div className="page-hero__copy">
          <p className="eyebrow">
            <i /> Blind Teknologis / Development studio
          </p>
          <h1>
            Software built from
            <br />
            the work itself.
          </h1>
          <p className="hero-lede">
            Blind Teknologis is a software development studio. We design and build custom tools for people who run
            demanding operations — starting with TekBox, a digital toolbox for automotive service advisors.
          </p>
          <div className="hero-actions">
            <Link className="button button--accent" href="/contact">
              Start a conversation <span>→</span>
            </Link>
            <Link className="text-link" href="/tekbox">
              Explore TekBox
            </Link>
          </div>
        </div>
      </section>

      <section className="band band--ink" id="work">
        <div className="section-heading section-heading--center">
          <p className="eyebrow eyebrow--on-dark">
            <i /> What we build
          </p>
          <h2>
            Development with an
            <br />
            operator’s perspective.
          </h2>
          <p>
            The studio exists to turn real working methods into software. We do not replace the systems shops already
            run. We build the layer that makes the work clearer, faster, and more consistent.
          </p>
        </div>
      </section>

      <section className="process" id="approach">
        <div className="section-heading section-heading--center">
          <p className="eyebrow eyebrow--on-light">
            <i /> Approach
          </p>
          <h2>
            Discover. Design.
            <br />
            <span>Build what is needed.</span>
          </h2>
        </div>
        <div className="process-grid">
          {approach.map((step) => (
            <article className="process-card" key={step.number}>
              <span>{step.number}</span>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="featured" id="featured">
        <Link className="featured-card" href="/tekbox">
          <img src="/images/heroes/studio/workstation.jpg" alt="Technical vehicle diagnostics workspace in development" />
          <div className="featured-card__shade" />
          <div className="featured-card__copy">
            <span>Featured product / in development</span>
            <h3>TekBox</h3>
            <p>
              The first toolbox designed for service advisors — built from more than two decades on independent and
              dealership service drives. One product. Still in development.
            </p>
            <b>
              Explore TekBox <i>→</i>
            </b>
          </div>
        </Link>
      </section>

      <section className="split-band">
        <div className="split-band__media">
          <img src="/images/heroes/studio/hub.jpg" alt="Dark technical systems illustration" />
        </div>
        <div className="split-band__copy">
          <p className="eyebrow">
            <i /> Why this studio
          </p>
          <h2>
            Built from the
            <br />
            service drive
            <br />
            <em>outward.</em>
          </h2>
          <p>
            The founder spent more than twenty years in quick-lube, independent repair, franchise, and dealership
            environments — leading teams, improving process, and turning inspections into information customers could
            actually use.
          </p>
          <p>
            TekBox is how that experience becomes software: practical tools for advisors, developed by Blind Teknologis,
            sitting on top of shop management systems rather than replacing them.
          </p>
          <Link className="text-link" href="/tekbox#story">
            Read the founder’s story
          </Link>
        </div>
      </section>

      <section className="closing-cta">
        <span>Blind Teknologis / Software development</span>
        <h2>
          Start with the product
          <br />
          we are building now.
        </h2>
        <div>
          <Link className="button button--accent" href="/tekbox">
            Explore TekBox <span>→</span>
          </Link>
          <Link className="button button--ghost" href="/contact">
            Talk to the studio <span>→</span>
          </Link>
        </div>
      </section>

      <SiteFooter variant="studio" />
    </main>
  );
}

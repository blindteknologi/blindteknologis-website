import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "../components/SiteHeader";
import SiteFooter from "../components/SiteFooter";

export const metadata: Metadata = {
  title: "TekBox | The First Toolbox Designed for Service Advisors",
  description:
    "TekBox transforms proven service-lane methods into practical digital tools for advisors. Built by Blind Teknologis. In development.",
};

const bands = [
  {
    id: "performance",
    kicker: "Performance",
    title: "Real service-drive methods. Built into the workflow.",
    copy: "TekBox is being built around the same daily processes behind a year-to-date average repair order of more than $1,400 — results from the founder’s service-drive work, not a promised shop outcome. The aim is to make those methods faster, easier, and more consistent once the product is in advisors’ hands.",
    image: "/images/heroes/tekbox/workstation.jpg",
    alt: "Diagnostic workstation and wireframe vehicle",
  },
  {
    id: "productivity",
    kicker: "Productivity",
    title: "Take hours of work off your day",
    copy: "TekBox is designed to help advisors stay ahead by reducing repetitive administrative work, organizing critical information, and placing the tools they need within immediate reach. The product is in development; that workload reduction is the design target, not a live feature claim.",
    image: "/images/heroes/tekbox/systems.jpg",
    alt: "Connected systems and tools illustration",
  },
  {
    id: "car-count",
    kicker: "Car count",
    title: "Spend the end of your day building tomorrow",
    copy: "Stop spending the final hours of the day trying to catch up. The intent is to free that time to follow up with customers, increase car count, and prepare the service drive for what comes next.",
    image: "/images/heroes/tekbox/suv.jpg",
    alt: "Vehicle with floating diagnostic panels",
  },
  {
    id: "advisor",
    kicker: "For advisors",
    title: "Created by an advisor, for advisors",
    copy: "TekBox is being built around the real demands of the service drive — to help advisors stay organized, reduce their workload, serve customers more effectively, and leave work on time more often.",
    image: "/images/heroes/tekbox/gears.jpg",
    alt: "Mechanical gears with digital circuit overlay",
  },
];

export default function TekBoxPage() {
  return (
    <main className="theme-tekbox">
      <SiteHeader variant="tekbox" />

      <section className="page-hero" id="product" style={{ backgroundImage: "url(/images/heroes/tekbox/car.jpg)" }}>
        <div className="page-hero__shade" aria-hidden="true" />
        <div className="page-hero__copy">
          <p className="status-chip">In development</p>
          <p className="eyebrow">
            <i /> Built for service advisors
          </p>
          <h1>
            The first toolbox
            <br />
            designed for
            <br />
            <em>service advisors.</em>
          </h1>
          <p className="hero-lede">
            Built from more than two decades of experience across independent repair shops and dealership service
            drives, TekBox transforms proven service-lane methods into practical digital tools advisors can use every
            day.
          </p>
          <div className="hero-actions">
            <a className="button button--accent" href="mailto:sales@blindteknologis.com?subject=TekBox%20availability">
              Ask about availability <span>→</span>
            </a>
            <a className="text-link" href="#story">
              From the service drive
            </a>
          </div>
        </div>
      </section>

      <section className="band band--ink" id="experience">
        <div className="section-heading">
          <p className="eyebrow eyebrow--on-dark">
            <i /> Experience
          </p>
          <h2>
            Built from experience.
            <br />
            Designed for results.
          </h2>
          <p>
            TekBox was created by a service advisor who spent a career setting new sales records, strengthening customer
            relationships, and improving service-drive performance. Those proven methods are being built into one
            digital toolbox for advisors who want to do the same work with less friction.
          </p>
        </div>
      </section>

      <section className="story" id="story">
        <div className="story__media">
          <img src="/assets/underhood-tablet.webp" alt="Service work supported by connected tools" />
        </div>
        <div className="story__copy">
          <p className="eyebrow">
            <i /> Founder story
          </p>
          <h2>
            From the service drive
            <br />
            <em>to software.</em>
          </h2>
          <p>
            I entered the automotive industry at 20 years old, starting in a quick-lube shop before moving into
            independent auto repair and quickly advancing into management. My career later took me through dealership
            environments, an independent franchise, and finally an ambitious, fast-growing repair shop that became my
            professional home.
          </p>
          <p>
            Over more than two decades, I have worked with three national dealership chains and four independent repair
            shops. Along the way, I was recognized for setting multiple year-over-year and individual sales records —
            some of which remain unbroken today. More importantly, I became known for consistently exceeding customer
            expectations and transforming vehicle inspections into transparent, understandable information that helped
            customers make confident decisions.
          </p>
          <p>
            My career has centered on improving shop profitability through high-performance service advising, operational
            leadership, and process improvement. I have led teams, increased revenue, improved efficiency and customer
            retention, and delivered record-setting results across both dealership and independent repair environments.
          </p>
          <p>
            Technology has always been one of my greatest interests, and much of my free time has been spent working
            with computers and software. Eventually, my two worlds naturally came together. I began developing tools for
            my own use alongside Tekmetric, and before long, those tools were removing hours of repetitive work from my
            day.
          </p>
          <p>
            As passionate as I have always been about the service drive, the opportunity to give back to an industry I
            have loved for more than 20 years was one I could not pass up. TekBox was created to place the experience,
            processes, and practical tools I developed throughout my career directly into the hands of other service
            advisors — helping them reduce their workload, strengthen customer relationships, and achieve results they
            can be proud of.
          </p>
        </div>
      </section>

      <section className="band band--navy" id="approach">
        <div className="section-heading section-heading--center">
          <p className="eyebrow eyebrow--on-dark">
            <i /> How it sits in the shop
          </p>
          <h2>
            On top of the systems
            <br />
            you already run.
          </h2>
          <p>
            TekBox is a knowledge platform that sits on top of shop management systems. It does not replace them.
            Tekmetric is the first integration path, and that connectivity is in development — not a live production
            claim.
          </p>
        </div>
      </section>

      <div className="detail-stack">
        {bands.map((band, index) => (
          <section className={`detail-band${index % 2 ? " detail-band--flip" : ""}`} id={band.id} key={band.id}>
            <div className="detail-band__copy">
              <p className="eyebrow">
                <i /> {band.kicker}
              </p>
              <h2>{band.title}</h2>
              <p>{band.copy}</p>
            </div>
            <div className="detail-band__media">
              <img src={band.image} alt={band.alt} />
            </div>
          </section>
        ))}
      </div>

      <section className="two-up">
        <article>
          <p className="eyebrow">
            <i /> Benefits
          </p>
          <h2>Reduce the workload. Strengthen relationships. Build the future.</h2>
          <p>
            Give advisors more time to communicate with customers, make informed recommendations, and create the
            long-term relationships that drive sustainable shop growth.
          </p>
        </article>
        <article>
          <p className="eyebrow">
            <i /> Values
          </p>
          <h2>Built on transparency. Earned through trust.</h2>
          <p>
            Every TekBox tool is designed around one standard: help advisors provide clear information, make honest
            recommendations, and exceed customer expectations — every single time.
          </p>
        </article>
      </section>

      <section className="closing-cta">
        <span>TekBox / A Blind Teknologis product</span>
        <h2>
          Built for advisors who
          <br />
          want to stay ahead.
        </h2>
        <div>
          <a className="button button--accent" href="mailto:sales@blindteknologis.com?subject=TekBox%20availability">
            Ask about availability <span>→</span>
          </a>
          <Link className="button button--ghost" href="/">
            Blind Teknologis studio <span>→</span>
          </Link>
        </div>
      </section>

      <SiteFooter variant="tekbox" />
    </main>
  );
}

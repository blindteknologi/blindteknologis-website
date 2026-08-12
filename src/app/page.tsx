import SiteHeader from "./components/SiteHeader";
import SiteFooter from "./components/SiteFooter";

const installSteps = [
  { number: "01", title: "Choose", text: "Pick the extension that solves the problem slowing your shop down today." },
  { number: "02", title: "Download", text: "Add only what your team needs—without replacing the systems already running your business." },
  { number: "03", title: "Open", text: "Launch it inside your normal workflow and put the capability to work immediately." },
];

const modules = [
  { name: "ViNTECH", label: "Vehicle intelligence", text: "Turn a VIN into usable vehicle context without sending your team through another research maze.", image: "/assets/vin-capture.webp" },
  { name: "Part-Tech", label: "Parts intelligence", text: "Bring parts research, fitment context, and clearer next actions closer to the repair order.", image: "/assets/maintenance-parts.webp" },
  { name: "TyreTECH", label: "Tire intelligence", text: "Make tire information easier to identify, explain, and act on while the customer is still engaged.", image: "/assets/drivetrain-hologram.webp" },
  { name: "TECHWriter", label: "Service writing", text: "Help advisors create clear, consistent service communication with less repetitive typing and fewer missed details.", image: "/assets/advisor-tablet.webp" },
  { name: "MaintTECH", label: "Maintenance intelligence", text: "Surface relevant maintenance opportunities while the repair order is active—not after the moment has passed.", image: "/assets/inspection-tablet.webp" },
];

export default function Home() {
  return (
    <main>
      <SiteHeader />

      <section className="dev-hero" id="top">
        <div className="dev-hero__texture" aria-hidden="true" />
        <div className="dev-hero__copy">
          <p className="eyebrow"><i /> AUTOMOTIVE SOFTWARE INTEGRATIONS</p>
          <h1>Build less friction<br />into every<br /><em>repair order.</em></h1>
          <p className="hero-lede">Blind Teknologis develops focused extensions for auto repair shops—practical tools that add capability to the software your team already uses.</p>
          <div className="hero-actions">
            <a className="button button--red" href="#products">Explore the extensions <span>→</span></a>
            <a className="text-link" href="/contact">Talk to Blind Teknologis</a>
          </div>
          <div className="hero-proof" aria-label="Blind Teknologis product approach">
            <span>NO SYSTEM REPLACEMENT</span>
            <span>FOCUSED MODULES</span>
            <span>SHOP-FIRST DEVELOPMENT</span>
          </div>
        </div>

        <div className="dev-hero__media">
          <video autoPlay muted loop controls playsInline preload="metadata" poster="/assets/vehicle-toolbox.webp">
            <source src="/assets/tekbox-autonomous-maintenance.mp4" type="video/mp4" />
            Your browser does not support embedded video.
          </video>
          <div className="media-frame" aria-hidden="true" />
          <div className="media-label media-label--top"><span>BLIND TEKNOLOGIS / DEVELOPMENT</span><strong>EXTENSIONS IN PROGRESS</strong></div>
          <div className="media-label media-label--bottom"><span>MODULAR BY DESIGN</span><strong>ONE PROBLEM. ONE PURPOSE-BUILT TOOL.</strong></div>
        </div>
      </section>

      <section className="three-clicks section-shell" id="how-it-works">
        <div className="section-heading section-heading--center">
          <p className="eyebrow eyebrow--dark"><i /> SMALL TOOLS. IMMEDIATE VALUE.</p>
          <h2>Improve your shop<br /><span>in three clicks.</span></h2>
          <p>Start with one capability. Add another when it earns its place. Move to the full TekBox suite when you want everything working together.</p>
        </div>
        <div className="click-track">
          {installSteps.map((step) => (
            <article className="click-step" key={step.number}>
              <span>{step.number}</span><div className="click-icon" aria-hidden="true"><i /></div>
              <h3>{step.title}</h3><p>{step.text}</p>
            </article>
          ))}
        </div>
        <p className="click-note">CHOOSE <i /> DOWNLOAD <i /> OPEN</p>
      </section>

      <section className="products" id="products">
        <div className="products-intro">
          <p className="eyebrow"><i /> THE BLIND TEKNOLOGIS PRODUCT LINE</p>
          <h2>One complete suite.<br /><em>Five focused extensions.</em></h2>
          <p>Buy the capability your shop needs now, or bring the entire system together with TekBox.</p>
        </div>

        <a className="suite-card" href="/tekbox">
          <img src="/assets/system-map.webp" alt="Connected automotive data modules" />
          <div className="suite-card__shade" />
          <div className="suite-card__copy">
            <span>THE COMPLETE SUITE / ALL MODULES</span><h3>TekBox</h3>
            <p>ViNTECH, Part-Tech, TyreTECH, TECHWriter, and MaintTECH—combined into one connected automotive intelligence suite.</p>
            <b>Explore TekBox <i>→</i></b>
          </div>
        </a>

        <div className="module-grid">
          {modules.map((module, index) => (
            <article className="module-card" key={module.name}>
              <div className="module-card__image"><img src={module.image} alt="" /><span>0{index + 1}</span></div>
              <div className="module-card__copy">
                <small>{module.label}</small><h3>{module.name}</h3><p>{module.text}</p>
                <a href={`mailto:sales@blindteknologis.com?subject=${encodeURIComponent(module.name + " availability")}`}>Ask about this module <span>→</span></a>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="company-story" id="company">
        <div className="company-story__image"><img src="/assets/underhood-tablet.webp" alt="Automotive professional using connected technology in a repair shop" /><span>BUILT AROUND REAL SHOP PRESSURE</span></div>
        <div className="company-story__copy">
          <p className="eyebrow"><i /> BLIND TEKNOLOGIS</p>
          <h2>Development with<br /><em>a service advisor’s perspective.</em></h2>
          <p>We build from the counter outward. Every extension begins with repetitive work, lost attention, or overlooked opportunity inside a real service department.</p>
          <p>The goal is not more software to manage. It is less work to carry, more confidence in every recommendation, and more profit captured from the work already in front of the shop.</p>
          <a className="text-link" href="/contact">Start a conversation</a>
        </div>
      </section>

      <section className="closing-cta">
        <span>BLIND TEKNOLOGIS / AUTOMOTIVE SOFTWARE DEVELOPMENT</span>
        <h2>Choose one extension.<br />Or unlock the whole box.</h2>
        <div>
          <a className="button button--red" href="/tekbox">Explore TekBox <span>→</span></a>
          <a className="button button--ghost" href="mailto:sales@blindteknologis.com?subject=Blind%20Teknologis%20Product%20Availability">Ask about availability <span>→</span></a>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}

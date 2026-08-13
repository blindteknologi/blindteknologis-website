import SiteHeader from "./components/SiteHeader";
import SiteFooter from "./components/SiteFooter";

const advisorWorkflow = [
  { number: "01", title: "Know", text: "Bring useful vehicle and service context forward while the repair order is still active." },
  { number: "02", title: "Explain", text: "Turn complex information into clear recommendations customers can understand and trust." },
  { number: "03", title: "Act", text: "Move from information to the next best action without bouncing between disconnected tools." },
];

export default function Home() {
  return (
    <main>
      <SiteHeader />

      <section className="dev-hero" id="top">
        <div className="dev-hero__texture" aria-hidden="true" />
        <div className="dev-hero__copy">
          <p className="eyebrow"><i /> TEKBOX / BUILT FOR THE SERVICE DRIVE</p>
          <h1>The first tool box<br />designed for<br /><em>advisors.</em></h1>
          <p className="hero-lede">TekBox is one connected workspace built around the people at the counter—helping advisors reduce repetitive work, make stronger recommendations, and capture more of the opportunity already inside every repair order.</p>
          <div className="hero-actions">
            <a className="button button--red" href="#tekbox">Explore TekBox <span>→</span></a>
            <a className="text-link" href="/contact">Talk to Blind Teknologis</a>
          </div>
          <div className="hero-proof" aria-label="Blind Teknologis product approach">
            <span>ONE CONNECTED PRODUCT</span>
            <span>BUILT FOR SERVICE ADVISORS</span>
            <span>DESIGNED AROUND REAL SHOP PRESSURE</span>
          </div>
        </div>

        <div className="dev-hero__media">
          <video autoPlay muted loop controls playsInline preload="metadata" poster="/assets/vehicle-toolbox.webp">
            <source src="/assets/tekbox-autonomous-maintenance.mp4" type="video/mp4" />
            Your browser does not support embedded video.
          </video>
          <div className="media-frame" aria-hidden="true" />
          <div className="media-label media-label--top"><span>BLIND TEKNOLOGIS / DEVELOPMENT</span><strong>TEKBOX IN DEVELOPMENT</strong></div>
          <div className="media-label media-label--bottom"><span>BUILT FOR THE COUNTER</span><strong>ONE TOOL BOX. A BETTER SERVICE DRIVE.</strong></div>
        </div>
      </section>

      <section className="three-clicks section-shell" id="how-it-works">
        <div className="section-heading section-heading--center">
          <p className="eyebrow eyebrow--dark"><i /> THE ADVISOR WORKFLOW</p>
          <h2>Know more. Explain it clearly.<br /><span>Move work forward.</span></h2>
          <p>TekBox is designed around the way service advisors actually work—from the first conversation to the final recommendation.</p>
        </div>
        <div className="click-track">
          {advisorWorkflow.map((step) => (
            <article className="click-step" key={step.number}>
              <span>{step.number}</span><div className="click-icon" aria-hidden="true"><i /></div>
              <h3>{step.title}</h3><p>{step.text}</p>
            </article>
          ))}
        </div>
        <p className="click-note">KNOW <i /> EXPLAIN <i /> ACT</p>
      </section>

      <section className="products" id="tekbox">
        <div className="products-intro">
          <p className="eyebrow"><i /> ONE PRODUCT / BUILT FOR ADVISORS</p>
          <h2>Meet the service advisor’s<br /><em>digital tool box.</em></h2>
          <p>TekBox brings the information, guidance, and workflow support an advisor needs into one connected experience.</p>
        </div>

        <a className="suite-card" href="/tekbox">
          <img src="/assets/system-map.webp" alt="TekBox connected automotive service workspace" />
          <div className="suite-card__shade" />
          <div className="suite-card__copy">
            <span>THE FIRST TOOL BOX DESIGNED FOR ADVISORS</span><h3>TekBox</h3>
            <p>One product designed to reduce workload, strengthen every recommendation, and help service advisors turn shop knowledge into action.</p>
            <b>Explore TekBox <i>→</i></b>
          </div>
        </a>
      </section>

      <section className="company-story" id="company">
        <div className="company-story__image"><img src="/assets/underhood-tablet.webp" alt="Automotive professional using connected technology in a repair shop" /><span>BUILT AROUND REAL SHOP PRESSURE</span></div>
        <div className="company-story__copy">
          <p className="eyebrow"><i /> BLIND TEKNOLOGIS</p>
          <h2>Development with<br /><em>a service advisor’s perspective.</em></h2>
          <p>We build from the counter outward. TekBox begins with the repetitive work, lost attention, and overlooked opportunity inside a real service department.</p>
          <p>The goal is not more software to manage. It is less work to carry, more confidence in every recommendation, and more profit captured from the work already in front of the shop.</p>
          <a className="text-link" href="/contact">Start a conversation</a>
        </div>
      </section>

      <section className="closing-cta">
        <span>BLIND TEKNOLOGIS / AUTOMOTIVE SOFTWARE DEVELOPMENT</span>
        <h2>Give your service advisors<br />a tool box built for them.</h2>
        <div>
          <a className="button button--red" href="/tekbox">Explore TekBox <span>→</span></a>
          <a className="button button--ghost" href="mailto:sales@blindteknologis.com?subject=TekBox%20availability">Ask about availability <span>→</span></a>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}

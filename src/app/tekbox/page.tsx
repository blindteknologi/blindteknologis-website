import SiteHeader from "../components/SiteHeader";
import SiteFooter from "../components/SiteFooter";

const outcomes = [
  "Less repetitive work",
  "Clearer customer conversations",
  "Stronger service recommendations",
  "More opportunity captured",
];

export default function TekBoxPage() {
  return (
    <main className="tekbox-page">
      <SiteHeader />
      <section className="tekbox-hero">
        <div className="tekbox-hero__copy">
          <p className="eyebrow"><i /> BUILT FOR SERVICE ADVISORS</p>
          <h1>The first tool box<br />designed for <em>advisors.</em></h1>
          <p>TekBox is one connected product built to help service advisors work with more confidence, less friction, and better information at the moment it matters.</p>
          <a className="button button--red" href="mailto:sales@blindteknologis.com?subject=TekBox%20availability">Ask about TekBox <span>→</span></a>
        </div>
        <div className="tekbox-hero__media">
          <video autoPlay muted loop controls playsInline poster="/assets/vehicle-toolbox.webp"><source src="/assets/tekbox-autonomous-maintenance.mp4" type="video/mp4" /></video>
        </div>
      </section>
      <section className="tekbox-included">
        <div>
          <p className="eyebrow eyebrow--dark"><i /> WHAT TEKBOX IS BUILT TO CHANGE</p>
          <h2>Less time chasing details.<br /><span>More time advising.</span></h2>
          <p>TekBox is being developed around the work service advisors carry every day—not around another list of software features to manage.</p>
        </div>
        <ol>{outcomes.map((outcome, index) => <li key={outcome}><span>0{index + 1}</span><strong>{outcome}</strong><i>TEKBOX</i></li>)}</ol>
      </section>
      <section className="tekbox-preview">
        <img src="/assets/system-map.webp" alt="TekBox connected automotive software system" />
        <div>
          <span>TEKBOX IS IN DEVELOPMENT</span><h2>One product for the people who keep the service drive moving.</h2>
          <p>For development, integration, early access, and availability questions, contact Blind Teknologis directly.</p>
          <a className="text-link" href="mailto:info@blindteknologis.com?subject=TekBox%20information">info@blindteknologis.com</a>
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}

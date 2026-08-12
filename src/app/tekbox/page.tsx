import SiteHeader from "../components/SiteHeader";
import SiteFooter from "../components/SiteFooter";

const included = ["ViNTECH", "Part-Tech", "TyreTECH", "TECHWriter", "MaintTECH"];

export default function TekBoxPage() {
  return (
    <main className="tekbox-page">
      <SiteHeader />
      <section className="tekbox-hero">
        <div className="tekbox-hero__copy">
          <p className="eyebrow"><i /> THE COMPLETE BLIND TEKNOLOGIS SUITE</p>
          <h1>Every extension.<br />One <em>TekBox.</em></h1>
          <p>TekBox brings every Blind Teknologis module together for shops that want the complete connected experience.</p>
          <a className="button button--red" href="mailto:sales@blindteknologis.com?subject=TekBox%20availability">Ask about TekBox <span>→</span></a>
        </div>
        <div className="tekbox-hero__media">
          <video autoPlay muted loop controls playsInline poster="/assets/vehicle-toolbox.webp"><source src="/assets/tekbox-autonomous-maintenance.mp4" type="video/mp4" /></video>
        </div>
      </section>
      <section className="tekbox-included">
        <div>
          <p className="eyebrow eyebrow--dark"><i /> INCLUDED IN THE SUITE</p>
          <h2>Five focused tools.<br /><span>Designed to work as one.</span></h2>
          <p>This temporary product page will be expanded as final product imagery, release details, and module specifications are approved.</p>
        </div>
        <ol>{included.map((name, index) => <li key={name}><span>0{index + 1}</span><strong>{name}</strong><i>INCLUDED</i></li>)}</ol>
      </section>
      <section className="tekbox-preview">
        <img src="/assets/system-map.webp" alt="TekBox connected automotive software system" />
        <div>
          <span>PRODUCT PAGE IN DEVELOPMENT</span><h2>The full TekBox experience is being assembled.</h2>
          <p>For current development, integration, and availability questions, contact the Blind Teknologis team directly.</p>
          <a className="text-link" href="mailto:info@blindteknologis.com?subject=TekBox%20information">info@blindteknologis.com</a>
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}

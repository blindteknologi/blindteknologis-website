import SiteHeader from "./components/SiteHeader";
import SiteFooter from "./components/SiteFooter";

const capabilities = [
  { index: "01", title: "Web experiences", text: "Focused websites and portals that turn complicated automotive services into clear next steps.", image: "/assets/bt/web-experiences-original.webp" },
  { index: "02", title: "Connected workflows", text: "Practical integrations that move information where your team needs it without adding another burden.", image: "/assets/bt/connected-workflows-original.webp" },
  { index: "03", title: "Purpose-built software", text: "Tools designed from the real pressure, habits, and opportunities found inside a working repair shop.", image: "/assets/bt/purpose-built-software-original.webp" },
];

export default function Home() {
  return (
    <main className="bt-site bt-v2">
      <SiteHeader />
      <section className="bt2-hero" id="top">
        <div className="bt2-hero__rule"><span>01</span><b>BLIND TEKNOLOGIS</b><small>WEB + SOFTWARE DEVELOPMENT</small></div>
        <div className="bt2-hero__copy">
          <p className="eyebrow"><i /> BUILT INSIDE THE INDUSTRY WE SERVE</p>
          <h1>Web development with <em>service-drive instincts.</em></h1>
          <p>We create sharp digital experiences, connected workflows, and practical software for automotive businesses—built by people who understand the work behind the screen.</p>
          <div className="hero-actions"><a className="button button--red" href="/contact">Start a project <span>→</span></a><a className="bt2-outline-link" href="#story">Read our story</a></div>
        </div>
        <div className="bt2-hero__visual" aria-hidden="true"><div className="bt2-orbit"><span>WEB</span><span>FLOW</span><span>BUILD</span></div><img src="/assets/bt/development-platform-original.webp" alt="" /></div>
        <div className="bt2-hero__footer"><span>AUTOMOTIVE EXPERIENCE</span><span>DIGITAL PRODUCT DESIGN</span><span>CONNECTED SYSTEMS</span></div>
      </section>

      <section className="bt2-manifesto"><p>NOT AN OUTSIDE AGENCY LEARNING YOUR INDUSTRY.</p><h2>Twenty years of automotive operations—translated into digital products people will actually use.</h2></section>

      <section className="bt2-capabilities section-shell" id="services">
        <div className="bt2-section-index"><span>02</span><b>WHAT WE BUILD</b></div>
        <div className="bt2-capability-grid">{capabilities.map((item) => <article key={item.index}><div className="bt2-card-image"><img src={item.image} alt="" /><span>{item.index}</span></div><h3>{item.title}</h3><p>{item.text}</p></article>)}</div>
      </section>

      <section className="bt2-process" id="approach">
        <div className="bt2-process__title"><span>03 / HOW WE WORK</span><h2>Find the friction.<br />Design the answer.<br /><em>Build the advantage.</em></h2></div>
        <div className="bt2-process__steps"><article><b>01</b><div><h3>Listen inside the operation</h3><p>Understand the people, pressure, bottlenecks, and business goal before deciding what to build.</p></div></article><article><b>02</b><div><h3>Make the complex feel obvious</h3><p>Shape the experience around adoption, clarity, and the fewest possible steps.</p></div></article><article><b>03</b><div><h3>Release something useful</h3><p>Deliver a dependable product that earns its place in the daily workflow.</p></div></article></div>
      </section>

      <section className="bt2-story" id="story">
        <div className="bt2-story__media"><div className="bt2-story__proof"><strong>20+</strong><span>YEARS ON THE SERVICE DRIVE</span><p>3 NATIONAL DEALERSHIP CHAINS<br />4 INDEPENDENT REPAIR SHOPS<br />ONE INDUSTRY-FIRST PERSPECTIVE</p></div></div>
        <div className="bt2-story__copy"><p className="eyebrow eyebrow--dark"><i /> FROM THE SERVICE DRIVE TO SOFTWARE</p><h2>Experience became the blueprint.</h2><p>I entered the automotive industry at 20, beginning in quick lube before advancing through independent repair, management, dealership environments, an independent franchise, and an ambitious growing repair shop.</p><p>Across three national dealership chains and four independent shops, my career centered on setting sales records, improving profitability, leading teams, and turning inspections into transparent information customers could trust.</p><p>When the tools I built for myself began removing hours of repetitive work from the day, automotive experience and a lifelong interest in technology became Blind Teknologis.</p><div className="bt2-story__signature"><b>TYSON OLSEN</b><span>FOUNDER &amp; PRODUCT DIRECTOR</span></div></div>
      </section>

      <section className="bt2-tekbox" id="tekbox"><div className="bt2-tekbox__copy"><span>A BLIND TEKNOLOGIS PRODUCT / 01</span><h2>The first Tool Box designed for advisors.</h2><p>Meet TekBox: proven service-lane methods transformed into one digital toolbox that helps advisors reduce workload, strengthen relationships, and build the shop’s future.</p><a className="button button--orange" href="/tekbox">Enter TekBox <b>→</b></a></div><div className="bt2-tekbox__image"><img src="/assets/tekbox/tekbox-logo.png" alt="TekBox" /><img src="/assets/tekbox/advisor-consultation.webp" alt="A service advisor using TekBox to guide a customer" /></div></section>
      <section className="bt2-closing"><p>TRANSPARENCY / TRUST / BETTER WORK</p><h2>Build something your team is glad to open.</h2><a href="/contact">START A PROJECT <span>↗</span></a></section>
      <SiteFooter />
    </main>
  );
}

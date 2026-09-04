import Link from "next/link";

const shifts = [
  { number: "01", title: "Stay ahead", copy: "Reduce repetitive administrative work and bring the next useful action into immediate reach.", image: "/assets/tekbox/advisor-workflow.webp" },
  { number: "02", title: "Advise clearly", copy: "Organize service history and repair intelligence into information customers can understand.", image: "/assets/tekbox/advisor-technician-review.webp" },
  { number: "03", title: "Build tomorrow", copy: "Use the end of the day for customer follow-up and car count instead of trying to catch up.", image: "/assets/tekbox/advisor-follow-up.webp" },
];

export default function TekBoxPage() {
  return (
    <main className="tb-site tb-v2">
      <header className="tb2-header">
        <Link className="tb2-back" href="/">BLIND TEKNOLOGIS <span>↗</span></Link>
        <Link className="tb2-logo" href="/tekbox"><img src="/assets/tekbox/tekbox-logo.png" alt="TekBox" /></Link>
        <nav><a href="#why">Why TekBox</a><a href="#workflow">Workflow</a><a href="#story">The Story</a></nav>
        <a className="tb2-pilot" href="mailto:sales@blindteknologis.com?subject=TekBox%20Early%20Access">Early access</a>
      </header>

      <section className="tb2-hero">
        <div className="tb2-hero__copy"><div className="tb2-serial"><span>TBX / 001</span><b>ADVISOR PRODUCTIVITY SYSTEM</b></div><h1>The First Tool Box Designed for <em>Advisors.</em></h1><p>Built from more than two decades across independent repair shops and dealership service drives, TekBox turns proven service-lane methods into practical digital tools advisors can use every day.</p><div className="hero-actions"><a className="button button--orange" href="mailto:sales@blindteknologis.com?subject=TekBox%20Early%20Access">Reserve early access <span>→</span></a><a className="tb2-text-link" href="#why">See what changes</a></div></div>
        <div className="tb2-hero__machine"><img src="/assets/tekbox/advisor-checkin.webp" alt="A service advisor guiding a customer through vehicle check-in" /><div className="tb2-data tb2-data--one"><b>20+</b><span>YEARS OF EXPERIENCE</span></div><div className="tb2-data tb2-data--two"><b>$1,400+</b><span>YTD ARO BEHIND THE METHODS</span></div><div className="tb2-data tb2-data--three"><i /> API INTEGRATION IN DEVELOPMENT</div></div>
        <div className="tb2-hero__ticker"><span>LESS ADMINISTRATIVE WORK</span><span>STRONGER CUSTOMER RELATIONSHIPS</span><span>MORE TIME TO ADVISE</span></div>
      </section>

      <section className="tb2-statement" id="why"><div className="tb2-statement__number">01</div><div><p>BUILT FROM EXPERIENCE. DESIGNED FOR RESULTS.</p><h2>Real service-drive methods. Available at the click of a button.</h2></div><p>TekBox takes the daily processes behind a year-to-date average repair order of more than $1,400 and brings them directly into the advisor’s workflow—making proven methods faster, easier, and more consistent.</p></section>

      <section className="tb2-shifts section-shell" id="workflow"><header><span>02 / THE OPERATIONAL SHIFT</span><h2>More time for the work that moves the shop forward.</h2></header><div className="tb2-shift-grid">{shifts.map((shift) => <article key={shift.number}><div className="tb2-shift-image"><img src={shift.image} alt="" /><b>{shift.number}</b></div><h3>{shift.title}</h3><p>{shift.copy}</p></article>)}</div></section>

      <section className="tb2-control"><div className="tb2-control__copy"><span>03 / FROM PRESSURE TO CONTROL</span><h2>Give advisors more time to advise.</h2><p>Bring the useful information forward. Make recommendations easier to explain. Keep the service day moving without adding another disconnected system to manage.</p><ul><li>Reduce repetitive work</li><li>Organize critical information</li><li>Communicate with confidence</li><li>Leave work on time more often</li></ul></div><div className="tb2-control__media"><img src="/assets/tekbox/advisor-consultation.webp" alt="A service advisor explaining vehicle information to a customer" /><div className="tb2-control__stamp"><span>DESIGNED TO WORK</span><strong>ALONGSIDE TEKMETRIC</strong><small>Integration currently in development</small></div></div></section>

      <section className="tb2-film"><div><span>04 / THE PRODUCT VISION</span><h2>See how TekBox changes the advisor’s day.</h2></div><video controls playsInline preload="metadata" poster="/assets/tekbox/advisor-workflow.webp"><source src="/assets/tekbox-autonomous-maintenance-orange.mp4" type="video/mp4" />Your browser does not support embedded video.</video></section>

      <section className="tb2-origin" id="story"><div className="tb2-origin__visual"><div className="tb2-origin__proof"><b>20+</b><strong>YEARS ON THE SERVICE DRIVE</strong><p>DEALERSHIP EXPERIENCE<br />INDEPENDENT SHOP EXPERIENCE<br />ADVISOR-BUILT WORKFLOWS</p></div><span>CREATED BY AN ADVISOR / FOR ADVISORS</span></div><div className="tb2-origin__copy"><p>05 / WHY IT EXISTS</p><h2>Built from the other side of the counter.</h2><p>TekBox was created after more than twenty years of setting records, improving service-drive performance, and building customer trust across dealership and independent repair environments.</p><p>The opportunity is simple: remove hours of repetitive work, place proven methods inside the workflow, and give advisors more time to serve customers and build tomorrow.</p><blockquote>Reduce the workload. Strengthen relationships. Build the future.</blockquote></div></section>

      <section className="tb2-access"><div><span>LIMITED EARLY ACCESS</span><h2>Help shape the first Tool Box designed for advisors.</h2><p>Enhanced features will be available to a limited number of early-access clients.</p></div><a href="mailto:sales@blindteknologis.com?subject=TekBox%20Early%20Access">RESERVE YOUR PLACE <b>↗</b></a></section>
      <footer className="tb2-footer"><img src="/assets/tekbox/tekbox-logo.png" alt="TekBox" /><p>A product of <Link href="/">Blind Teknologis</Link></p><nav><Link href="/contact">Contact</Link><Link href="/privacy-policy">Privacy</Link><Link href="/terms-and-conditions">Terms</Link></nav></footer>
    </main>
  );
}

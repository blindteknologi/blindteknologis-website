import SiteHeader from "../components/SiteHeader";
import SiteFooter from "../components/SiteFooter";

const contacts = [
  ["Sales & Early Access", "sales@blindteknologis.com"],
  ["Product Support", "support@blindteknologis.com"],
  ["General Information", "info@blindteknologis.com"],
];

export default function ContactPage() {
  return (
    <main className="theme-bt subpage">
      <SiteHeader variant="studio" />
      <section className="subpage-hero">
        <p className="eyebrow"><i /> CONTACT BLIND TEKNOLOGIS</p>
        <h1>Start the right<br /><em>conversation.</em></h1>
        <p>Choose the address that best matches what you need. These are the only official contact addresses listed by Blind Teknologis.</p>
      </section>
      <section className="contact-grid" aria-label="Blind Teknologis email contacts">
        {contacts.map(([label, email], index) => (
          <a href={`mailto:${email}`} className="contact-card" key={email}>
            <span>0{index + 1}</span>
            <small>{label}</small>
            <strong>{email}</strong>
            <b>EMAIL US →</b>
          </a>
        ))}
      </section>
      <SiteFooter variant="studio" />
    </main>
  );
}

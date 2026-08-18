import SiteHeader from "../components/SiteHeader";
import SiteFooter from "../components/SiteFooter";

export default function TermsPage() {
  return (
    <main className="theme-bt subpage">
      <SiteHeader variant="studio" />
      <section className="legal-page">
        <p className="eyebrow"><i /> TERMS &amp; CONDITIONS</p>
        <h1>Clear terms for an<br /><em>early-stage product.</em></h1>
        <p className="legal-date">Effective August 8, 2026</p>
        <article>
          <h2>Website use</h2>
          <p>This website provides general information about Blind Teknologis and TekBox, which is currently in development. You may use the site for lawful informational and business inquiry purposes.</p>
          <h2>Development status</h2>
          <p>TekBox concepts, integrations, enhanced features, pilot availability, designs, descriptions, timelines, and functionality may change before release. Website content is not a guarantee that any specific capability or integration will become generally available.</p>
          <h2>Early access</h2>
          <p>Submitting an early access inquiry does not guarantee acceptance, availability, pricing, functionality, or a release date. Any pilot participation will be governed by separate written terms agreed to by the participant and Blind Teknologis.</p>
          <h2>Intellectual property</h2>
          <p>Blind Teknologis names, branding, site content, designs, and original product concepts are protected by applicable intellectual property laws. Third-party names and trademarks belong to their respective owners.</p>
          <h2>No implied affiliation</h2>
          <p>References to third-party platforms describe intended interoperability or development direction. They do not imply endorsement, sponsorship, partnership, or approval unless expressly stated in writing by the relevant party.</p>
          <h2>Contact</h2>
          <p>Questions about these terms may be sent to <a href="mailto:info@blindteknologis.com">info@blindteknologis.com</a>.</p>
        </article>
      </section>
      <SiteFooter variant="studio" />
    </main>
  );
}

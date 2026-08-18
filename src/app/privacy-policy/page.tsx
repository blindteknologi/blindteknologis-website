import SiteHeader from "../components/SiteHeader";
import SiteFooter from "../components/SiteFooter";

export default function PrivacyPolicyPage() {
  return (
    <main className="theme-bt subpage">
      <SiteHeader variant="studio" />
      <section className="legal-page">
        <p className="eyebrow"><i /> PRIVACY POLICY</p>
        <h1>Privacy, without<br /><em>the fine-print fog.</em></h1>
        <p className="legal-date">Effective August 8, 2026</p>
        <article>
          <h2>Information we receive</h2>
          <p>Blind Teknologis may receive information you choose to send by email, including your name, email address, company details, and the content of your message. We may also receive basic technical information produced when you visit this site, such as browser type, device type, and general usage data.</p>
          <h2>How we use information</h2>
          <p>We use information to respond to inquiries, evaluate TekBox early access interest, provide requested support, improve our website and TekBox, maintain security, and meet legal obligations. We do not sell personal information.</p>
          <h2>Sharing and retention</h2>
          <p>Information may be handled by service providers that support website hosting, communications, security, or business operations. We retain information only as long as reasonably necessary for the purpose for which it was collected or as required by law.</p>
          <h2>Your choices</h2>
          <p>You may ask about, correct, or request deletion of personal information you have sent us, subject to applicable legal exceptions. Contact <a href="mailto:info@blindteknologis.com">info@blindteknologis.com</a>.</p>
          <h2>Updates</h2>
          <p>We may update this policy as Blind Teknologis and TekBox develop. The effective date above identifies the current version.</p>
        </article>
      </section>
      <SiteFooter variant="studio" />
    </main>
  );
}

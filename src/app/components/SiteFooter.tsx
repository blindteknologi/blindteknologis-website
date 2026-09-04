import Link from "next/link";
import BrandLogo from "./BrandLogo";

export default function SiteFooter() {
  return (
    <footer>
      <Link href="/" aria-label="Blind Teknologis home"><BrandLogo footer /></Link>
      <div className="footer-center">
        <p>Web and software development built around real automotive operations.</p>
        <nav aria-label="Legal and contact">
          <Link href="/tekbox">TekBox</Link>
          <Link href="/contact">Contact Us</Link>
          <Link href="/privacy-policy">Privacy Policy</Link>
          <Link href="/terms-and-conditions">Terms &amp; Conditions</Link>
        </nav>
      </div>
      <small>© 2026 Blind Teknologis. TekBox and its integrations are in development. Third-party names and trademarks belong to their respective owners.</small>
    </footer>
  );
}

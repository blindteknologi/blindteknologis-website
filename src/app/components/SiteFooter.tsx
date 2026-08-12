import Link from "next/link";
import BrandLogo from "./BrandLogo";

export default function SiteFooter() {
  return (
    <footer>
      <Link href="/" aria-label="Blind Teknologis home"><BrandLogo footer /></Link>
      <div className="footer-center">
        <p>Focused automotive software integrations built for the people who keep the service drive moving.</p>
        <nav aria-label="Legal and contact">
          <Link href="/#products">Products</Link>
          <Link href="/tekbox">TekBox</Link>
          <Link href="/contact">Contact Us</Link>
          <Link href="/privacy-policy">Privacy Policy</Link>
          <Link href="/terms-and-conditions">Terms &amp; Conditions</Link>
        </nav>
      </div>
      <small>Blind Teknologis products and integrations are in development. Third-party names and trademarks belong to their respective owners. No endorsement or official partnership is implied unless stated in writing.</small>
    </footer>
  );
}

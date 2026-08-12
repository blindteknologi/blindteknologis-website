import Link from "next/link";
import BrandLogo from "./BrandLogo";

export default function SiteHeader() {
  return (
    <header className="site-header" aria-label="Primary navigation">
      <Link href="/" aria-label="Blind Teknologis home"><BrandLogo /></Link>
      <nav>
        <Link href="/#how-it-works">How It Works</Link>
        <Link href="/#products">Products</Link>
        <Link href="/#company">Company</Link>
        <Link href="/contact">Contact</Link>
      </nav>
      <Link className="nav-cta" href="/#products">View products</Link>
    </header>
  );
}

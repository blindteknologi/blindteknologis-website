import Link from "next/link";
import BrandLogo from "./BrandLogo";

export default function SiteHeader() {
  return (
    <header className="site-header" aria-label="Primary navigation">
      <Link href="/" aria-label="Blind Teknologis home"><BrandLogo /></Link>
      <nav>
        <Link href="/#services">Services</Link>
        <Link href="/#approach">Approach</Link>
        <Link href="/#story">Our Story</Link>
        <Link href="/tekbox">TekBox</Link>
        <Link href="/contact">Contact</Link>
      </nav>
      <Link className="nav-cta" href="/contact">Start a Project</Link>
    </header>
  );
}

import Link from "next/link";
import BrandLogo from "./BrandLogo";

type SiteHeaderProps = {
  variant?: "studio" | "tekbox";
};

export default function SiteHeader({ variant = "studio" }: SiteHeaderProps) {
  const isTekBox = variant === "tekbox";

  return (
    <header className={`site-header site-header--${variant}`} aria-label="Primary navigation">
      <Link href={isTekBox ? "/tekbox" : "/"} aria-label={isTekBox ? "TekBox home" : "Blind Teknologis home"}>
        <BrandLogo variant={variant} />
      </Link>
      {isTekBox ? (
        <>
          <nav>
            <Link href="/tekbox#product">Product</Link>
            <Link href="/tekbox#story">Story</Link>
            <Link href="/tekbox#approach">Approach</Link>
            <Link href="/contact">Contact</Link>
          </nav>
          <div className="header-end">
            <Link className="parent-lockup" href="/">
              A Blind Teknologis product
            </Link>
            <a className="nav-cta" href="mailto:sales@blindteknologis.com?subject=TekBox%20availability">
              Ask about availability
            </a>
          </div>
        </>
      ) : (
        <>
          <nav>
            <Link href="/#approach">Approach</Link>
            <Link href="/tekbox">TekBox</Link>
            <Link href="/contact">Contact</Link>
          </nav>
          <Link className="nav-cta" href="/contact">
            Start a conversation
          </Link>
        </>
      )}
    </header>
  );
}

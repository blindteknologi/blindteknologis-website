import Link from "next/link";
import BrandLogo from "./BrandLogo";

type SiteFooterProps = {
  variant?: "studio" | "tekbox";
};

export default function SiteFooter({ variant = "studio" }: SiteFooterProps) {
  const isTekBox = variant === "tekbox";

  return (
    <footer className={`site-footer site-footer--${variant}`}>
      <Link href={isTekBox ? "/tekbox" : "/"} aria-label={isTekBox ? "TekBox home" : "Blind Teknologis home"}>
        <BrandLogo variant={variant} footer />
      </Link>
      <div className="footer-center">
        <p>
          {isTekBox
            ? "TekBox is a digital toolbox for service advisors, built by Blind Teknologis. It sits on top of shop management systems and is in development."
            : "Blind Teknologis is a software development studio. TekBox is the product we are building for the service drive."}
        </p>
        <nav aria-label="Legal and contact">
          <Link href="/">Studio</Link>
          <Link href="/tekbox">TekBox</Link>
          <Link href="/contact">Contact</Link>
          <Link href="/privacy-policy">Privacy Policy</Link>
          <Link href="/terms-and-conditions">Terms &amp; Conditions</Link>
        </nav>
      </div>
      <small>
        TekBox and its integrations are in development. Third-party names belong to their respective owners. No
        endorsement or official partnership is implied unless stated in writing.
      </small>
    </footer>
  );
}

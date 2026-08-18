type BrandLogoProps = {
  variant?: "studio" | "tekbox";
  footer?: boolean;
};

export default function BrandLogo({ variant = "studio", footer = false }: BrandLogoProps) {
  if (variant === "tekbox") {
    return (
      <span className={`brand-logo brand-logo--tekbox${footer ? " brand-logo--footer" : ""}`}>
        <img src="/logos/tekbox-toolbox.png" alt="" />
        <span className="tekbox-word" aria-label="TekBox">
          <b>Tek</b>
          <em>Box</em>
        </span>
      </span>
    );
  }

  return (
    <span className={`brand-logo brand-logo--studio${footer ? " brand-logo--footer" : ""}`}>
      <img src="/logos/blind-teknologis.png" alt="Blind Teknologis" />
    </span>
  );
}

type BrandLogoProps = {
  footer?: boolean;
};

export default function BrandLogo({ footer = false }: BrandLogoProps) {
  return (
    <span className={`brand-logo${footer ? " brand-logo--footer" : ""}`}>
      <img src="/assets/blind-teknologis-logo-transparent.png" alt="Blind Teknologis" />
    </span>
  );
}

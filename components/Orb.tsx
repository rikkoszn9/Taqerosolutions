/** The assistant's face: a slowly turning ball of light that speeds up while it thinks. */
export function Orb({ className = "", thinking = false }: { className?: string; thinking?: boolean }) {
  return <span aria-hidden="true" className={`orb ${thinking ? "orb-thinking" : ""} ${className}`} />;
}

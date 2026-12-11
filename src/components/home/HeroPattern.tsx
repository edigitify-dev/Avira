import Image from "next/image";

type HeroPatternProps = {
  variant: "companion" | "diamond";
  className?: string;
};

const artwork = {
  companion: { src: "/patterns/hero-companion.png", width: 1268, height: 1241 },
  diamond: { src: "/patterns/hero-diamond.png", width: 1268, height: 1241 },
} as const;

/** Bespoke architectural artwork, kept decorative for assistive technology. */
export function HeroPattern({ variant, className = "" }: HeroPatternProps) {
  // Compensate for the companion artwork's wider transparent side margins.
  const visibleSize = variant === "companion" ? "scale-x-[1.171] scale-y-[0.988]" : "";

  return (
    <Image
      {...artwork[variant]}
      alt=""
      aria-hidden="true"
      sizes="(min-width: 1024px) 288px, (min-width: 640px) 240px, 192px"
      className={`pattern-engraving pointer-events-none select-none object-contain ${visibleSize} ${className}`}
    />
  );
}

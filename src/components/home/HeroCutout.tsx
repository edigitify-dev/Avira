type HeroCutoutProps = {
  variant: "arch" | "sweep";
  className?: string;
};

/** Abstract, layered cut-paper shapes for the homepage hero. */
export function HeroCutout({ variant, className = "" }: HeroCutoutProps) {
  return (
    <svg
      viewBox="0 0 280 280"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      {variant === "arch" ? (
        <g>
          <path
            d="M140 24C76 24 24 76 24 140v116h232V140C256 76 204 24 140 24Zm0 26c50 0 90 40 90 90v74H50v-74c0-50 40-90 90-90Z"
            fill="currentColor"
            fillRule="evenodd"
            opacity=".18"
          />
          <path
            d="M140 77c-35 0-63 28-63 63v48h126v-48c0-35-28-63-63-63Zm0 24c22 0 39 17 39 39v22h-78v-22c0-22 17-39 39-39Z"
            fill="currentColor"
            fillRule="evenodd"
            opacity=".26"
          />
        </g>
      ) : (
        <g>
          <path
            d="M140 24a116 116 0 1 0 0 232 116 116 0 0 0 0-232Zm0 27a89 89 0 1 1 0 178 89 89 0 0 1 0-178Z"
            fill="currentColor"
            fillRule="evenodd"
            opacity=".18"
          />
          <path
            d="M140 75a65 65 0 1 0 0 130 65 65 0 0 0 0-130Zm0 24a41 41 0 1 1 0 82 41 41 0 0 1 0-82Z"
            fill="currentColor"
            fillRule="evenodd"
            opacity=".27"
          />
          <path
            d="M140 118a22 22 0 1 0 0 44 22 22 0 0 0 0-44Z"
            fill="var(--color-cream)"
          />
        </g>
      )}
    </svg>
  );
}

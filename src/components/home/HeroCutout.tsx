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
            d="M140 20C70 20 14 76 14 146v110h252V146c0-70-56-126-126-126Zm0 17c60 0 109 49 109 109v67H31v-67C31 86 80 37 140 37Z"
            fill="currentColor"
            fillRule="evenodd"
            opacity=".14"
          />
          <path
            d="M140 59c-48 0-87 39-87 87v67h174v-67c0-48-39-87-87-87Zm0 17c39 0 70 31 70 70v50H70v-50c0-39 31-70 70-70Z"
            fill="currentColor"
            fillRule="evenodd"
            opacity=".22"
          />
          <path
            d="M140 98c-27 0-48 21-48 48v34h96v-34c0-27-21-48-48-48Zm0 17c17 0 31 14 31 31v17h-62v-17c0-17 14-31 31-31Z"
            fill="currentColor"
            fillRule="evenodd"
            opacity=".3"
          />
        </g>
      ) : (
        <g>
          <path
            d="M35 151c0-59 47-106 106-106 35 0 68 18 87 48 23 3 41 23 41 47 0 15-7 29-19 38-8 44-47 77-94 77-20 0-39-6-55-17-38-3-66-35-66-73 0-5 0-10 1-14Zm27 0c0 28 20 51 47 54 14 13 32 21 52 21 35 0 65-25 70-59 10-5 17-15 17-27 0-16-13-29-29-30-14-25-39-40-67-40-44 0-80 36-80 81Z"
            fill="currentColor"
            fillRule="evenodd"
            opacity=".17"
          />
          <path
            d="M70 151c0-39 32-71 71-71 23 0 45 12 58 31 22 2 39 21 39 43 0 10-4 20-11 28-8 27-33 46-62 46-17 0-32-6-44-17-29-2-51-27-51-56 0-1 0-3 0-4Zm24 4c0 18 14 33 33 34 9 10 22 15 36 15 22 0 41-15 44-37 6-4 10-11 10-18 0-12-10-22-22-22-9-17-26-27-45-27-31 0-56 25-56 56v-1Z"
            fill="currentColor"
            fillRule="evenodd"
            opacity=".3"
          />
        </g>
      )}
    </svg>
  );
}

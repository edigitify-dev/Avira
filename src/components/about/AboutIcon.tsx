type AboutIconProps = {
  variant: "foundation" | "legacy";
  className?: string;
};

/** About-page artwork, drawn as fine architectural and signet engravings. */
export function AboutIcon({ variant, className = "" }: AboutIconProps) {
  return (
    <svg
      viewBox="0 0 240 240"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.7}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      {variant === "foundation" ? (
        <g>
          {/* An Ionic capital with individually drawn scrolls and a fluted shaft. */}
          <path d="M70 33H170V41H70ZM89 50H151M91 75H149V85H91ZM96 85H144V96H96Z" />
          <path d="M89 62C91 48 78 42 68 47C55 53 59 73 72 75C83 77 90 70 86 61C83 54 72 54 70 61C68 67 74 71 79 67" strokeWidth={1.3} />
          <path d="M151 62C149 48 162 42 172 47C185 53 181 73 168 75C157 77 150 70 154 61C157 54 168 54 170 61C172 67 166 71 161 67" strokeWidth={1.3} />
          <path d="M120 49C111 54 112 63 120 67C128 63 129 54 120 49ZM96 69H106M134 69H144" strokeWidth={1} />
          <path d="M98 96L92 188H148L142 96M106 101L102 182M113 101L112 182M127 101L128 182M134 101L138 182" strokeWidth={1.25} />
          <path d="M92 188H148V196H92ZM84 196H156V204H84ZM76 204H164V212H76Z" />
          <path d="M99 192H141M91 200H149M83 208H157" strokeWidth={0.9} />
        </g>
      ) : (
        <g>
          {/* A turned signet handle and its separate, lightly embossed wax impression. */}
          <g transform="rotate(-18 120 95)">
            <path d="M102 43C102 25 138 25 138 43C138 55 128 65 128 76V100C128 108 138 116 145 121H95C102 116 112 108 112 100V76C112 65 102 55 102 43Z" />
            <path d="M110 43C110 35 130 35 130 43M112 79H128M112 85H128M114 94V104" strokeWidth={1} />
            <path d="M89 121H151L160 140V151H80V140L89 121ZM81 143H159M88 151V157H152V151" />
            <path d="M94 127H146M91 133H149M94 154H146" strokeWidth={1} />
          </g>
          <path d="M56 195C54 189 64 184 73 183C80 177 91 180 97 181C108 178 120 184 121 189C130 193 127 202 118 204C113 211 103 213 96 211C88 216 77 212 73 209C62 210 53 203 56 195Z" />
          <ellipse cx="91" cy="196" rx="25" ry="10" strokeWidth={1} />
          <path d="M79 200L104 191M86 197C80 189 89 189 91 195M94 194C96 186 103 188 100 192M91 196C92 204 100 202 98 194" strokeWidth={1} />
        </g>
      )}
    </svg>
  );
}

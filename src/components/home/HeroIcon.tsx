type HeroIconProps = {
  variant: "balance" | "advocacy" | "counsel";
  className?: string;
};

/** Bespoke legal emblems with the fine strokes of an engraved stationery mark. */
export function HeroIcon({ variant, className = "" }: HeroIconProps) {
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
      {variant === "balance" ? (
        <g>
          {/* A gently bowed, double-edged beam meets a turned central spindle. */}
          <path d="M40 100C73 99 96 86 120 80C144 86 167 99 200 100" />
          <path d="M44 105C78 104 100 92 120 87C140 92 162 104 196 105" strokeWidth={1.1} />
          <circle cx="120" cy="44" r="4" />
          <path d="M120 48V72M115 60H125M116 73H124" />
          <circle cx="120" cy="84" r="9" />
          <circle cx="120" cy="84" r="2" fill="currentColor" stroke="none" />
          <path d="M113 94V179C113 191 107 197 98 201H142C133 197 127 191 127 179V94" />
          <path d="M120 102V183M110 194H130" strokeWidth={1} />
          {/* Suspended dishes have a defined rim and a fine curved bowl. */}
          <path d="M50 105L26 151M50 105L74 151M190 105L166 151M190 105L214 151" strokeWidth={1.25} />
          <path d="M22 152H78C71 168 60 174 50 174C40 174 29 168 22 152Z" />
          <path d="M162 152H218C211 168 200 174 190 174C180 174 169 168 162 152Z" />
          <path d="M28 157H72M168 157H212" strokeWidth={1} />
          <circle cx="50" cy="102" r="2.5" />
          <circle cx="190" cy="102" r="2.5" />
          <path d="M96 201H144V208H96ZM86 208H154V215H86Z" />
        </g>
      ) : variant === "advocacy" ? (
        <g transform="rotate(28 120 120)">
          {/* A fountain nib: tapered shoulders, a breather hole and incised edges. */}
          <path d="M120 27C109 53 93 80 81 108C76 121 81 136 92 149V176H148V149C159 136 164 121 159 108C147 80 131 53 120 27Z" />
          <path d="M120 29V97" strokeWidth={1.25} />
          <circle cx="120" cy="104" r="7" />
          <path d="M110 61C101 84 90 103 90 117C90 130 100 141 103 152M130 61C139 84 150 103 150 117C150 130 140 141 137 152" strokeWidth={1.1} />
          <path d="M93 158H147M94 164H146" strokeWidth={1} />
          <path d="M113 139L120 148L127 139M120 148V157" strokeWidth={1.1} />
          <path d="M88 176H152V188H88ZM89 182H151" />
          {/* A short, softly tapered pen barrel completes the silhouette. */}
          <path d="M98 188L101 215Q120 226 139 215L142 188M106 192L108 211M134 192L132 211" strokeWidth={1.25} />
        </g>
      ) : (
        <g>
          {/* An open legal folio, with gently lifted pages and a ribbon marker. */}
          <path d="M42 166L30 170V187C64 182 92 189 120 204C148 189 176 182 210 187V170L198 166" />
          <path d="M42 48C73 43 96 56 120 68C144 56 167 43 198 48V175C167 170 144 179 120 193C96 179 73 170 42 175V48Z" />
          <path d="M120 68V193M36 181C68 177 96 186 120 199C144 186 172 177 204 181" strokeWidth={1.1} />
          <path d="M49 54V168C77 165 98 175 114 184M191 54V168C163 165 142 175 126 184" strokeWidth={1} />
          <path d="M160 48V91L168 85L176 91V46" strokeWidth={1.25} />
          {/* Short, curved rules follow the perspective of each page. */}
          <path d="M60 78C77 77 92 82 104 88M60 92C77 91 92 96 104 102M60 106C77 105 92 110 104 116M60 120C75 119 86 123 96 127" strokeWidth={1} />
          <path d="M136 110C150 103 164 100 180 101M136 124C150 117 164 114 180 115M136 138C150 131 162 129 172 129" strokeWidth={1} />
          <path d="M60 148C76 147 91 152 104 159M136 159C149 152 164 147 180 148" strokeWidth={1.1} />
        </g>
      )}
    </svg>
  );
}

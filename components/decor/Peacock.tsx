// Decorative peacock — echoes the motif from the printed card's back cover.
export default function Peacock({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 160 220"
      className={className}
      aria-hidden="true"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* body */}
      <path
        d="M60 60 Q52 78 58 100 Q64 120 60 150 Q58 168 66 184"
        stroke="#134E4A"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <circle cx="60" cy="52" r="9" fill="#0F766E" />
      {/* crest */}
      <g stroke="#0F766E" strokeWidth="1.6">
        <line x1="60" y1="44" x2="58" y2="34" />
        <line x1="63" y1="45" x2="64" y2="35" />
        <line x1="57" y1="45" x2="53" y2="36" />
      </g>
      <circle cx="56" cy="50" r="1.4" fill="#fff" />
      <path d="M68 54 L80 56" stroke="#C9631B" strokeWidth="2" />
      {/* tail feathers fanning out */}
      {Array.from({ length: 9 }).map((_, i) => {
        const angle = -60 + i * 15;
        return (
          <g key={i} transform={`rotate(${angle} 60 100)`}>
            <path
              d="M60 100 Q66 150 62 196"
              stroke="#0D9488"
              strokeWidth="1.6"
              opacity="0.8"
            />
            {/* eye of the feather */}
            <g transform="translate(62 196)">
              <ellipse cx="0" cy="0" rx="8" ry="11" fill="#115E59" />
              <ellipse cx="0" cy="0" rx="5" ry="7" fill="#2563A6" />
              <circle cx="0" cy="0" r="2.5" fill="#F59E0B" />
            </g>
          </g>
        );
      })}
    </svg>
  );
}

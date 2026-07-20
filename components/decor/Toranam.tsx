// Toranam — a marigold + mango-leaf garland strung across the top of a section.
export default function Toranam({ className = "" }: { className?: string }) {
  const strands = Array.from({ length: 11 });
  return (
    <svg
      viewBox="0 0 400 70"
      preserveAspectRatio="none"
      className={className}
      aria-hidden="true"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* string */}
      <path
        d="M0 8 Q200 26 400 8"
        stroke="#A9812E"
        strokeWidth="1.5"
        fill="none"
      />
      {strands.map((_, i) => {
        const x = 20 + i * 36;
        // gentle sag following the string curve
        const dip = Math.sin((i / (strands.length - 1)) * Math.PI) * 14;
        const y = 10 + dip;
        const len = 26 + (i % 2) * 8;
        return (
          <g key={i} transform={`translate(${x} ${y})`}>
            {/* mango leaf */}
            <path
              d={`M0 0 C-9 ${len * 0.4} -5 ${len * 0.85} 0 ${len} C5 ${
                len * 0.85
              } 9 ${len * 0.4} 0 0 Z`}
              fill="#2E7D4F"
              opacity="0.9"
            />
            <line x1="0" y1="2" x2="0" y2={len - 2} stroke="#1F5A38" strokeWidth="0.7" />
            {/* marigold flower at the tip */}
            <g transform={`translate(0 ${len + 6})`}>
              {Array.from({ length: 8 }).map((_, p) => (
                <ellipse
                  key={p}
                  cx="0"
                  cy="-4.5"
                  rx="2.6"
                  ry="4.5"
                  fill={i % 2 ? "#FF9A00" : "#F57C00"}
                  transform={`rotate(${p * 45})`}
                />
              ))}
              <circle cx="0" cy="0" r="3" fill="#C9631B" />
            </g>
          </g>
        );
      })}
    </svg>
  );
}

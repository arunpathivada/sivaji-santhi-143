export default function Mandala({ className = "" }: { className?: string }) {
  // Concentric petal mandala — used as a slowly-rotating decorative backdrop.
  const petals = Array.from({ length: 24 });
  return (
    <svg
      viewBox="0 0 200 200"
      className={className}
      aria-hidden="true"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <g stroke="currentColor" strokeWidth="0.8" opacity="0.9">
        <circle cx="100" cy="100" r="30" />
        <circle cx="100" cy="100" r="46" />
        <circle cx="100" cy="100" r="72" />
        <circle cx="100" cy="100" r="94" strokeDasharray="1 5" />
        {petals.map((_, i) => (
          <g key={i} transform={`rotate(${(360 / petals.length) * i} 100 100)`}>
            <path d="M100 6 C112 34 112 52 100 70 C88 52 88 34 100 6 Z" />
            <line x1="100" y1="72" x2="100" y2="94" strokeDasharray="1 4" />
          </g>
        ))}
        {Array.from({ length: 12 }).map((_, i) => (
          <g key={`in-${i}`} transform={`rotate(${(360 / 12) * i} 100 100)`}>
            <path d="M100 54 C106 68 106 78 100 88 C94 78 94 68 100 54 Z" />
          </g>
        ))}
      </g>
    </svg>
  );
}

// A simple, respectful line-art Ganesha emblem used at the opening.
export default function Ganesha({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 120"
      className={className}
      aria-label="Lord Ganesha — auspicious beginnings"
      role="img"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* halo */}
      <circle cx="60" cy="58" r="46" strokeWidth="1.2" opacity="0.5" />
      {/* crown */}
      <path d="M42 26 Q60 8 78 26" />
      <path d="M60 10 V22" />
      <circle cx="60" cy="8" r="2.5" fill="currentColor" />
      {/* head */}
      <path d="M40 34 Q60 22 80 34 Q88 46 82 60 Q60 74 38 60 Q32 46 40 34 Z" />
      {/* ears */}
      <path d="M40 40 Q26 42 30 58 Q34 66 42 60" />
      <path d="M80 40 Q94 42 90 58 Q86 66 78 60" />
      {/* eyes + tilak */}
      <circle cx="52" cy="46" r="1.6" fill="currentColor" />
      <circle cx="68" cy="46" r="1.6" fill="currentColor" />
      <path d="M60 40 V52" />
      {/* trunk */}
      <path d="M60 52 Q58 66 50 72 Q44 76 48 82" />
      {/* tusks */}
      <path d="M54 60 L50 66" />
      <path d="M66 60 L70 66" />
      {/* body / seated */}
      <path d="M38 78 Q60 70 82 78 Q88 92 78 100 L42 100 Q32 92 38 78 Z" />
      {/* lotus base */}
      <path d="M34 104 Q60 96 86 104" opacity="0.7" />
      <path d="M42 106 Q60 100 78 106" opacity="0.5" />
    </svg>
  );
}

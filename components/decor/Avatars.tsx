// Stylized illustrated couple avatars in South Indian wedding attire.
// Kept as inline SVG so they scale crisply and can be swapped/refined easily.

export function GroomAvatar({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 140 180"
      className={className}
      aria-label="Illustration of the groom in traditional attire"
      role="img"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* dhoti / kurta body */}
      <path
        d="M42 96 Q70 88 98 96 L108 168 Q70 178 32 168 Z"
        fill="#FFF3D6"
        stroke="#C9A24B"
        strokeWidth="2"
      />
      {/* angavastram sash */}
      <path d="M50 98 L88 150 L80 156 L44 104 Z" fill="#F57C00" opacity="0.9" />
      <path d="M50 98 L88 150" stroke="#A9812E" strokeWidth="1" />
      {/* neck */}
      <rect x="62" y="80" width="16" height="16" rx="6" fill="#C8895B" />
      {/* head */}
      <circle cx="70" cy="60" r="26" fill="#D89B6A" />
      {/* hair */}
      <path d="M45 56 Q48 30 70 30 Q92 30 95 56 Q88 44 70 44 Q52 44 45 56 Z" fill="#2B1C12" />
      {/* pattu turban / topi with gold band */}
      <path d="M44 44 Q70 20 96 44 Q70 34 44 44 Z" fill="#7A1F2B" />
      <path d="M44 44 Q70 34 96 44" stroke="#E6C976" strokeWidth="2.5" fill="none" />
      <circle cx="70" cy="30" r="3" fill="#E6C976" />
      {/* eyes + smile */}
      <circle cx="61" cy="60" r="2" fill="#2B1C12" />
      <circle cx="79" cy="60" r="2" fill="#2B1C12" />
      <path d="M62 70 Q70 76 78 70" stroke="#7A3B1E" strokeWidth="2" fill="none" strokeLinecap="round" />
      {/* tilak */}
      <path d="M70 44 L70 52" stroke="#C0392B" strokeWidth="2" strokeLinecap="round" />
      {/* garland */}
      <path d="M52 92 Q70 112 88 92" stroke="#FF9A00" strokeWidth="4" fill="none" strokeLinecap="round" />
      <path d="M52 92 Q70 116 88 92" stroke="#F57C00" strokeWidth="2" fill="none" strokeDasharray="1 3" />
    </svg>
  );
}

export function BrideAvatar({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 140 180"
      className={className}
      aria-label="Illustration of the bride in traditional saree"
      role="img"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* saree body */}
      <path
        d="M40 100 Q70 90 100 100 L112 170 Q70 180 28 170 Z"
        fill="#7A1F2B"
        stroke="#E6C976"
        strokeWidth="2"
      />
      {/* saree pleats + gold border */}
      <path d="M40 100 Q70 90 100 100 L112 170 Q70 180 28 170 Z" fill="url(#saree)" opacity="0.25" />
      <path d="M28 170 Q70 180 112 170" stroke="#E6C976" strokeWidth="3" fill="none" />
      <path d="M60 96 L58 174 M70 96 L70 176 M80 96 L82 174" stroke="#E6C976" strokeWidth="0.8" opacity="0.6" />
      {/* pallu over shoulder */}
      <path d="M92 98 Q104 120 96 150" stroke="#E6C976" strokeWidth="3" fill="none" />
      {/* neck */}
      <rect x="63" y="82" width="14" height="16" rx="6" fill="#D89B6A" />
      {/* head */}
      <circle cx="70" cy="62" r="25" fill="#E6AE82" />
      {/* hair + bun with flowers */}
      <path d="M45 60 Q46 32 70 32 Q94 32 95 60 Q95 44 70 44 Q46 44 45 60 Z" fill="#241611" />
      <circle cx="44" cy="66" r="10" fill="#241611" />
      {Array.from({ length: 6 }).map((_, i) => (
        <circle
          key={i}
          cx={40 + Math.cos((i / 6) * 6.28) * 8}
          cy={66 + Math.sin((i / 6) * 6.28) * 8}
          r="2.2"
          fill="#FF9A00"
        />
      ))}
      {/* eyes + smile */}
      <path d="M60 60 Q63 57 66 60" stroke="#241611" strokeWidth="1.6" fill="none" />
      <path d="M74 60 Q77 57 80 60" stroke="#241611" strokeWidth="1.6" fill="none" />
      <circle cx="63" cy="61" r="1.6" fill="#241611" />
      <circle cx="77" cy="61" r="1.6" fill="#241611" />
      <path d="M63 71 Q70 76 77 71" stroke="#9E2A3C" strokeWidth="2" fill="none" strokeLinecap="round" />
      {/* bindi + maang tikka */}
      <circle cx="70" cy="52" r="2.2" fill="#C0392B" />
      <path d="M70 44 L70 50" stroke="#E6C976" strokeWidth="1.5" />
      <circle cx="70" cy="42" r="2" fill="#E6C976" />
      {/* nose ring */}
      <circle cx="66" cy="70" r="2" fill="none" stroke="#E6C976" strokeWidth="1.2" />
      {/* jhumka earrings */}
      <circle cx="47" cy="72" r="2.4" fill="#E6C976" />
      <circle cx="93" cy="72" r="2.4" fill="#E6C976" />
      {/* necklace */}
      <path d="M58 92 Q70 104 82 92" stroke="#E6C976" strokeWidth="3" fill="none" />
      <circle cx="70" cy="100" r="2.6" fill="#FF9A00" />
      <defs>
        <linearGradient id="saree" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#E6C976" />
          <stop offset="1" stopColor="#FF9A00" />
        </linearGradient>
      </defs>
    </svg>
  );
}

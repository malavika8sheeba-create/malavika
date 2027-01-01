import { useState } from 'react';
import { Utensils } from 'lucide-react';
import { ArtworkVariant } from '../types';

interface DishArtworkProps {
  name: string;
  category: string;
  image?: string;
  artworkVariant?: ArtworkVariant;
  artworkAccent?: string;
  artworkGround?: string;
  className?: string;
  compact?: boolean;
}

function EditorialPlateSvg({
  variant,
  accent,
}: {
  variant: ArtworkVariant;
  accent: string;
}) {
  const stroke = '#292524';

  switch (variant) {
    case 'citrus-crudo':
      return (
        <svg viewBox="0 0 240 160" className="w-full h-full max-w-[230px]" fill="none" aria-hidden="true">
          <circle cx="120" cy="80" r="56" stroke={stroke} strokeOpacity="0.22" strokeWidth="1" />
          <circle cx="120" cy="80" r="46" stroke={stroke} strokeOpacity="0.55" strokeWidth="1.2" />
          <circle cx="120" cy="80" r="22" stroke={accent} strokeWidth="1.3" strokeOpacity="0.85" />
          {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => (
            <line
              key={angle}
              x1="120"
              y1="80"
              x2={120 + Math.cos((angle * Math.PI) / 180) * 20}
              y2={80 + Math.sin((angle * Math.PI) / 180) * 20}
              stroke={accent}
              strokeWidth="0.9"
              strokeOpacity="0.6"
            />
          ))}
          <ellipse cx="94" cy="60" rx="14" ry="7" transform="rotate(-24 94 60)" stroke={stroke} strokeWidth="1.1" fill={accent} fillOpacity="0.12" />
          <ellipse cx="145" cy="98" rx="15" ry="7" transform="rotate(-24 145 98)" stroke={stroke} strokeWidth="1.1" fill={accent} fillOpacity="0.12" />
          <circle cx="143" cy="59" r="3" fill={accent} fillOpacity="0.7" />
          <circle cx="98" cy="103" r="2.5" fill={accent} fillOpacity="0.5" />
        </svg>
      );

    case 'charred-broccolini':
      return (
        <svg viewBox="0 0 240 160" className="w-full h-full max-w-[230px]" fill="none" aria-hidden="true">
          <ellipse cx="120" cy="84" rx="70" ry="44" stroke={stroke} strokeOpacity="0.22" strokeWidth="1" />
          <path d="M72 114 C98 94, 132 70, 162 48" stroke={accent} strokeWidth="1.8" strokeLinecap="round" />
          <path d="M90 120 C112 96, 136 74, 168 62" stroke={stroke} strokeOpacity="0.65" strokeWidth="1.4" strokeLinecap="round" />
          <path d="M108 118 C122 98, 134 80, 146 52" stroke={accent} strokeWidth="1.4" strokeLinecap="round" strokeOpacity="0.85" />
          <circle cx="164" cy="46" r="10" fill={accent} fillOpacity="0.16" stroke={accent} strokeWidth="1.1" />
          <circle cx="171" cy="60" r="9" fill={accent} fillOpacity="0.12" stroke={stroke} strokeWidth="1.1" />
          <circle cx="147" cy="49" r="8" fill={accent} fillOpacity="0.14" stroke={accent} strokeWidth="1" />
          <ellipse cx="90" cy="70" rx="5" ry="3" transform="rotate(20 90 70)" fill="#C2410C" fillOpacity="0.35" />
          <ellipse cx="144" cy="104" rx="6" ry="3.2" transform="rotate(-15 144 104)" fill="#C2410C" fillOpacity="0.28" />
        </svg>
      );

    case 'saffron-tagliatelle':
      return (
        <svg viewBox="0 0 240 160" className="w-full h-full max-w-[230px]" fill="none" aria-hidden="true">
          <circle cx="120" cy="80" r="56" stroke={stroke} strokeOpacity="0.22" strokeWidth="1" />
          <path d="M76 88 C78 52, 160 50, 162 84 C164 114, 86 116, 86 84 C86 62, 146 60, 148 84 C150 102, 102 104, 102 84 C102 72, 136 72, 136 83" stroke={accent} strokeWidth="1.8" strokeLinecap="round" />
          <path d="M90 96 C94 68, 152 66, 154 88 C155 106, 104 108, 100 92" stroke={stroke} strokeOpacity="0.45" strokeWidth="1.1" strokeLinecap="round" />
          <path d="M126 50 C138 42, 150 48, 142 59 C134 58, 128 55, 126 50 Z" fill="#4D7C0F" fillOpacity="0.22" stroke="#4D7C0F" strokeWidth="1" />
          <path d="M84 102 L94 112" stroke="#C2410C" strokeWidth="1.4" strokeLinecap="round" strokeOpacity="0.65" />
          <path d="M148 56 L157 50" stroke="#C2410C" strokeWidth="1.4" strokeLinecap="round" strokeOpacity="0.65" />
        </svg>
      );

    case 'herb-chicken':
      return (
        <svg viewBox="0 0 240 160" className="w-full h-full max-w-[230px]" fill="none" aria-hidden="true">
          <ellipse cx="120" cy="80" rx="68" ry="46" stroke={stroke} strokeOpacity="0.25" strokeWidth="1" />
          <path d="M82 92 C82 60, 128 48, 154 68 C166 78, 156 104, 122 108 C98 110, 82 104, 82 92 Z" fill={accent} fillOpacity="0.1" stroke={stroke} strokeWidth="1.3" />
          <path d="M98 74 C114 66, 134 68, 144 76" stroke={accent} strokeWidth="1.2" strokeLinecap="round" strokeOpacity="0.65" />
          <circle cx="96" cy="112" r="9" fill="#E7E5E4" stroke={stroke} strokeWidth="1" strokeOpacity="0.55" />
          <circle cx="116" cy="116" r="8" fill="#E7E5E4" stroke={stroke} strokeWidth="1" strokeOpacity="0.55" />
          <path d="M142 54 C154 44, 166 48, 160 60" stroke="#4D7C0F" strokeWidth="1.3" strokeLinecap="round" />
          <path d="M149 52 L149 62" stroke="#4D7C0F" strokeWidth="1" />
        </svg>
      );

    case 'herb-burrata':
      return (
        <svg viewBox="0 0 240 160" className="w-full h-full max-w-[230px]" fill="none" aria-hidden="true">
          <circle cx="120" cy="80" r="56" stroke={stroke} strokeOpacity="0.5" strokeWidth="1.3" />
          <circle cx="120" cy="80" r="46" stroke={accent} strokeOpacity="0.4" strokeWidth="1" strokeDasharray="3 4" />
          <path d="M120 24 L120 136 M64 80 L176 80" stroke={stroke} strokeOpacity="0.12" strokeWidth="1" />
          <circle cx="120" cy="80" r="18" fill="#FFFFFF" stroke={stroke} strokeOpacity="0.6" strokeWidth="1.2" />
          <circle cx="96" cy="60" r="5" fill={accent} fillOpacity="0.3" stroke={accent} strokeWidth="1" />
          <circle cx="144" cy="96" r="6" fill={accent} fillOpacity="0.25" stroke={accent} strokeWidth="1" />
          <circle cx="94" cy="100" r="4" fill={accent} fillOpacity="0.22" />
          <path d="M138 56 C148 52, 154 58, 148 66 C142 64, 138 60, 138 56 Z" fill="#4D7C0F" fillOpacity="0.25" stroke="#4D7C0F" strokeWidth="1" />
        </svg>
      );

    case 'lemon-panna-cotta':
      return (
        <svg viewBox="0 0 240 160" className="w-full h-full max-w-[230px]" fill="none" aria-hidden="true">
          <ellipse cx="120" cy="102" rx="58" ry="20" stroke={stroke} strokeOpacity="0.25" strokeWidth="1.1" />
          <path d="M88 100 L96 58 C104 51, 136 51, 144 58 L152 100 C136 108, 104 108, 88 100 Z" fill="#FFFFFF" stroke={stroke} strokeOpacity="0.65" strokeWidth="1.3" />
          <ellipse cx="120" cy="58" rx="24" ry="7" fill="#EAB308" fillOpacity="0.28" stroke="#B45309" strokeWidth="1" />
          <path d="M128 56 C136 44, 148 44, 146 54 C140 56, 134 56, 128 56 Z" fill={accent} fillOpacity="0.28" stroke={accent} strokeWidth="1" />
          <circle cx="106" cy="102" r="2" fill={accent} fillOpacity="0.6" />
          <circle cx="116" cy="105" r="1.8" fill={accent} fillOpacity="0.45" />
          <circle cx="132" cy="103" r="2.2" fill={accent} fillOpacity="0.55" />
        </svg>
      );
  }
}

export function DishArtwork({
  name,
  category,
  image,
  artworkVariant,
  artworkAccent = '#C2410C',
  artworkGround = '#F4F1EC',
  className = '',
  compact = false,
}: DishArtworkProps) {
  const [imgFailed, setImgFailed] = useState(false);

  if (image && !imgFailed) {
    return (
      <img
        src={image}
        alt={name}
        referrerPolicy="no-referrer"
        loading="lazy"
        onError={() => setImgFailed(true)}
        className={`h-full w-full object-cover ${className}`}
      />
    );
  }

  return (
    <div
      className={`flex h-full w-full flex-col items-center justify-center p-4 text-center ${className}`}
      style={{ backgroundColor: artworkGround }}
    >
      {artworkVariant && !compact ? (
        <>
          <div className="flex w-full flex-1 items-center justify-center">
            <EditorialPlateSvg variant={artworkVariant} accent={artworkAccent} />
          </div>
          <span className="mt-1 font-display text-xs italic text-[#57534E]">
            Atelier Menu · {category}
          </span>
        </>
      ) : (
        <div className="flex flex-col items-center justify-center gap-1.5 text-[#57534E]">
          <Utensils className={compact ? 'h-4 w-4' : 'h-6 w-6'} strokeWidth={1.5} />
          {!compact && (
            <span className="font-display text-sm text-[#1C1917] line-clamp-2 max-w-[180px]">
              {name}
            </span>
          )}
        </div>
      )}
    </div>
  );
}

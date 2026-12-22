import type { BeforeAfterCase, TreatmentItem } from '../types/clinic';

export function TreatmentIllustration({ type }: { type: TreatmentItem['iconType'] }) {
  const stroke = '#247BA0';
  const accent = '#8DD9E8';
  const navy = '#102A43';

  return (
    <div className="w-full h-36 rounded-xl bg-[#F3F8FC] border border-[#DCEAF5] flex items-center justify-center overflow-hidden relative">
      <svg
        viewBox="0 0 180 110"
        className="w-36 h-24"
        fill="none"
        aria-hidden="true"
      >
        <circle cx="90" cy="55" r="42" fill="#FFFFFF" stroke="#DCEAF5" strokeWidth="1.2" />
        {type === 'implant' && (
          <g>
            <path
              d="M72 34C72 25 80 22 90 22C100 22 108 25 108 34C108 42 102 47 98 50H82C78 47 72 42 72 34Z"
              fill="#FFFFFF"
              stroke={navy}
              strokeWidth="2"
            />
            <rect x="83" y="51" width="14" height="8" rx="1.5" fill={accent} stroke={navy} strokeWidth="1.6" />
            <path
              d="M84 61H96L94 88C94 90 92 92 90 92C88 92 86 90 86 88L84 61Z"
              fill="#E6F3FA"
              stroke={stroke}
              strokeWidth="1.8"
            />
            <path d="M84 67H96M85 73H95M85.5 79H94.5M86 85H94" stroke={stroke} strokeWidth="1.4" />
          </g>
        )}
        {type === 'rootcanal' && (
          <g>
            <path
              d="M70 30C70 21 79 19 90 23C101 19 110 21 110 30C110 42 103 48 101 62L98 88C97.5 91 94 91 93 88L90 67L87 88C86 91 82.5 91 82 88L79 62C77 48 70 42 70 30Z"
              fill="#FFFFFF"
              stroke={navy}
              strokeWidth="2"
            />
            <path
              d="M84 36C86 32 94 32 96 36C96 44 93 52 94 82M86 82C87 52 84 44 84 36"
              stroke={stroke}
              strokeWidth="2"
              strokeLinecap="round"
            />
            <circle cx="90" cy="40" r="4" fill={accent} />
          </g>
        )}
        {type === 'whitening' && (
          <g>
            <path
              d="M71 33C71 23 80 21 90 25C100 21 109 23 109 33C109 45 103 52 100 66L97 86C96 89 93 89 92 85L90 68L88 85C87 89 84 89 83 86L80 66C77 52 71 45 71 33Z"
              fill="#FFFFFF"
              stroke={navy}
              strokeWidth="2"
            />
            <path d="M118 28V38M113 33H123" stroke={stroke} strokeWidth="2" strokeLinecap="round" />
            <path d="M60 40V48M56 44H64" stroke={accent} strokeWidth="2" strokeLinecap="round" />
            <path d="M81 36C84 33 88 33 90 35" stroke={accent} strokeWidth="2.2" strokeLinecap="round" />
          </g>
        )}
        {type === 'braces' && (
          <g>
            <path d="M55 55H125" stroke={stroke} strokeWidth="2" />
            {[64, 81, 99, 116].map((x) => (
              <g key={x}>
                <rect x={x - 7} y="41" width="14" height="28" rx="4" fill="#FFFFFF" stroke={navy} strokeWidth="1.6" />
                <rect x={x - 3.5} y="51.5" width="7" height="7" rx="1.2" fill={accent} stroke={navy} strokeWidth="1.2" />
              </g>
            ))}
          </g>
        )}
        {type === 'aligners' && (
          <g>
            <path
              d="M58 64C58 43 72 30 90 30C108 30 122 43 122 64"
              stroke={navy}
              strokeWidth="2"
              strokeLinecap="round"
            />
            <path
              d="M54 67C54 41 70 25 90 25C110 25 126 41 126 67C126 71 122 74 118 72C112 69 102 67 90 67C78 67 68 69 62 72C58 74 54 71 54 67Z"
              fill={accent}
              fillOpacity="0.28"
              stroke={stroke}
              strokeWidth="1.8"
            />
            <path d="M74 36V44M90 31V40M106 36V44" stroke={stroke} strokeWidth="1.4" strokeLinecap="round" />
          </g>
        )}
        {type === 'smiledesign' && (
          <g>
            <path
              d="M58 50C66 64 114 64 122 50"
              stroke={navy}
              strokeWidth="2"
              strokeLinecap="round"
            />
            <path
              d="M64 49C74 58 106 58 116 49"
              stroke={stroke}
              strokeWidth="1.6"
              strokeDasharray="3 3"
            />
            <rect x="65" y="31" width="50" height="38" rx="4" stroke={accent} strokeWidth="1.5" strokeDasharray="4 3" />
            <line x1="90" y1="26" x2="90" y2="74" stroke={stroke} strokeWidth="1.2" />
          </g>
        )}
        {type === 'crown' && (
          <g>
            <path
              d="M72 44C72 30 80 26 90 26C100 26 108 30 108 44L104 56H76L72 44Z"
              fill="#FFFFFF"
              stroke={navy}
              strokeWidth="2"
            />
            <path
              d="M78 63H102L99 84C98 87 95 87 94 84L90 71L86 84C85 87 82 87 81 84L78 63Z"
              fill="#E6F3FA"
              stroke={stroke}
              strokeWidth="1.8"
            />
            <path d="M90 48V58" stroke={stroke} strokeWidth="1.8" strokeDasharray="2 2" />
          </g>
        )}
        {type === 'extraction' && (
          <g>
            <path
              d="M74 36C74 27 81 25 90 28C99 25 106 27 106 36C106 46 101 52 99 63L96 82C95 85 92 85 91 81L90 67L89 81C88 85 85 85 84 82L81 63C79 52 74 46 74 36Z"
              fill="#FFFFFF"
              stroke={navy}
              strokeWidth="2"
            />
            <path d="M90 19V11M85 15L90 10L95 15" stroke={stroke} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M68 74C75 70 105 70 112 74" stroke={accent} strokeWidth="2.5" strokeLinecap="round" />
          </g>
        )}
        {type === 'pediatric' && (
          <g>
            <path
              d="M73 37C73 28 81 26 90 29C99 26 107 28 107 37C107 47 101 53 98 63L95 79C94 82 91 82 90 78L88 66L86 78C85 82 82 82 81 79L78 63C75 53 73 47 73 37Z"
              fill="#FFFFFF"
              stroke={navy}
              strokeWidth="2"
            />
            <path d="M84 44C86 47 94 47 96 44" stroke={stroke} strokeWidth="2" strokeLinecap="round" />
            <circle cx="84" cy="38" r="1.5" fill={navy} />
            <circle cx="96" cy="38" r="1.5" fill={navy} />
          </g>
        )}
        {type === 'scaling' && (
          <g>
            <path
              d="M72 34C72 25 80 23 90 26C100 23 108 25 108 34C108 44 102 51 100 63L97 83C96 86 93 86 92 82L90 66L88 82C87 86 84 86 83 83L80 63C78 51 72 44 72 34Z"
              fill="#FFFFFF"
              stroke={navy}
              strokeWidth="2"
            />
            <path d="M56 58L74 49" stroke={stroke} strokeWidth="2.4" strokeLinecap="round" />
            <circle cx="64" cy="43" r="2.2" fill={accent} />
            <circle cx="59" cy="49" r="1.8" fill={accent} />
          </g>
        )}
        {type === 'gum' && (
          <g>
            <path
              d="M54 64C64 52 75 58 90 52C105 58 116 52 126 64"
              stroke="#E17A8C"
              strokeWidth="4"
              strokeLinecap="round"
            />
            <path
              d="M74 55V35C74 28 81 26 90 28C99 26 106 28 106 35V55"
              fill="#FFFFFF"
              stroke={navy}
              strokeWidth="2"
            />
            <path d="M62 72H118" stroke={accent} strokeWidth="2" strokeLinecap="round" />
          </g>
        )}
        {type === 'denture' && (
          <g>
            <path
              d="M58 58C58 40 72 32 90 32C108 32 122 40 122 58"
              stroke="#E17A8C"
              strokeWidth="5"
              strokeLinecap="round"
            />
            {[68, 79, 90, 101, 112].map((x) => (
              <rect
                key={x}
                x={x - 5}
                y="54"
                width="10"
                height="16"
                rx="3"
                fill="#FFFFFF"
                stroke={navy}
                strokeWidth="1.6"
              />
            ))}
          </g>
        )}
      </svg>
    </div>
  );
}

export function ClinicalCaseVisual({
  item,
  side,
}: {
  item: BeforeAfterCase;
  side: 'before' | 'after';
}) {
  const isAfter = side === 'after';

  if (item.visualType === 'whitening-shade') {
    const toothFill = isAfter ? '#FBFEFF' : '#EDE2C4';
    const shadeLabel = isAfter ? 'VITA B1 Natural Bright' : 'VITA A3.5 Stained Enamel';
    return (
      <div className="w-full h-full bg-gradient-to-b from-[#EBF4FA] to-[#F8FBFD] flex flex-col items-center justify-center p-6 select-none">
        <svg viewBox="0 0 360 180" className="w-full max-w-md" fill="none" aria-hidden="true">
          <path d="M35 65C95 45 265 45 325 65" stroke="#E5989B" strokeWidth="18" strokeLinecap="round" />
          {[68, 104, 140, 180, 220, 256, 292].map((x, idx) => {
            const w = idx === 3 || idx === 2 ? 32 : 28;
            const h = idx === 3 || idx === 2 ? 56 : 50;
            return (
              <rect
                key={x}
                x={x - w / 2}
                y={64}
                width={w}
                height={h}
                rx="10"
                fill={toothFill}
                stroke="#102A43"
                strokeWidth="1.8"
              />
            );
          })}
        </svg>
        <p className="mt-3 text-xs font-medium text-[#102A43]">{shadeLabel}</p>
      </div>
    );
  }

  if (item.visualType === 'implant-arch') {
    return (
      <div className="w-full h-full bg-gradient-to-b from-[#EDF5FB] to-[#FFFFFF] flex flex-col items-center justify-center p-6 select-none">
        <svg viewBox="0 0 360 180" className="w-full max-w-md" fill="none" aria-hidden="true">
          <rect x="40" y="108" width="280" height="44" rx="14" fill="#F6E5E5" stroke="#D9B2B5" strokeWidth="1.5" />
          {[90, 140].map((x) => (
            <path
              key={x}
              d={`M${x - 16} 56C${x - 16} 46 ${x + 16} 46 ${x + 16} 56L${x + 14} 106H${x - 14}L${x - 16} 56Z`}
              fill="#FFFFFF"
              stroke="#102A43"
              strokeWidth="1.8"
            />
          ))}
          {isAfter ? (
            <g>
              <rect x="193" y="112" width="18" height="32" rx="3" fill="#8DD9E8" stroke="#102A43" strokeWidth="1.6" />
              <path d="M193 120H211M193 128H211M193 136H211" stroke="#102A43" strokeWidth="1.2" />
              <path
                d="M184 54C184 44 220 44 220 54L217 106H187L184 54Z"
                fill="#FFFFFF"
                stroke="#247BA0"
                strokeWidth="2.2"
              />
            </g>
          ) : (
            <g>
              <path d="M186 108C194 115 210 115 218 108" stroke="#C5888D" strokeWidth="3" strokeLinecap="round" />
              <line x1="202" y1="54" x2="202" y2="100" stroke="#94A3B8" strokeDasharray="4 4" strokeWidth="1.6" />
            </g>
          )}
          <path
            d="M250 56C250 46 284 46 284 56L282 106H252L250 56Z"
            fill="#FFFFFF"
            stroke="#102A43"
            strokeWidth="1.8"
          />
        </svg>
        <p className="mt-3 text-xs font-medium text-[#102A43]">
          {isAfter ? 'Titanium Fixture + Custom Zirconia Crown' : 'Edentulous Molar Gap Prior to Implant'}
        </p>
      </div>
    );
  }

  if (item.visualType === 'ortho-bite') {
    const offsets = isAfter ? [0, 0, 0, 0, 0, 0] : [-4, 5, -9, 9, -5, 4];
    const rotations = isAfter ? [0, 0, 0, 0, 0, 0] : [-5, 4, -8, 8, -4, 5];
    return (
      <div className="w-full h-full bg-gradient-to-b from-[#EDF5FB] to-[#FFFFFF] flex flex-col items-center justify-center p-6 select-none">
        <svg viewBox="0 0 360 180" className="w-full max-w-md" fill="none" aria-hidden="true">
          <path d="M40 58C105 42 255 42 320 58" stroke="#E5989B" strokeWidth="16" strokeLinecap="round" />
          {[80, 118, 158, 202, 242, 280].map((x, idx) => (
            <g
              key={x}
              transform={`translate(${x + offsets[idx]}, 90) rotate(${rotations[idx]})`}
            >
              <rect
                x="-15"
                y="-30"
                width="30"
                height="56"
                rx="9"
                fill="#FFFFFF"
                stroke="#102A43"
                strokeWidth="1.8"
              />
            </g>
          ))}
        </svg>
        <p className="mt-3 text-xs font-medium text-[#102A43]">
          {isAfter ? 'Aligned Midline & Harmonious Contacts' : 'Anterior Diastema & Asymmetric Tilt'}
        </p>
      </div>
    );
  }

  return (
    <div className="w-full h-full bg-gradient-to-b from-[#EDF5FB] to-[#FFFFFF] flex flex-col items-center justify-center p-6 select-none">
      <svg viewBox="0 0 360 180" className="w-full max-w-md" fill="none" aria-hidden="true">
        <path
          d="M126 52C126 36 234 36 234 52L224 134H136L126 52Z"
          fill={isAfter ? '#FFFFFF' : '#F4EFE4'}
          stroke={isAfter ? '#247BA0' : '#102A43'}
          strokeWidth="2.2"
        />
        {!isAfter && (
          <path d="M168 42L182 74L174 102" stroke="#991B1B" strokeWidth="2.2" strokeLinecap="round" />
        )}
        {isAfter && (
          <path d="M150 56C168 48 192 48 210 56" stroke="#8DD9E8" strokeWidth="2.5" strokeLinecap="round" />
        )}
      </svg>
      <p className="mt-3 text-xs font-medium text-[#102A43]">
        {isAfter ? 'Monolithic E.max Full-Coverage Crown' : 'Structural Enamel Fracture Line'}
      </p>
    </div>
  );
}

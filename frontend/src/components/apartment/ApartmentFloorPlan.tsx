"use client";

import type { Apartment } from "@/types/property";

interface ApartmentFloorPlanProps {
  apartment: Apartment;
}

export function ApartmentFloorPlan({ apartment }: ApartmentFloorPlanProps) {
  const isThreeBed = apartment.bedrooms >= 3;
  const hasSecondBalcony = apartment.balconies >= 2;

  return (
    <div className="w-full rounded-sm border border-ivory/15 bg-[#15181d] p-4 sm:p-6">
      <div className="flex items-center justify-between mb-4 text-[10px] uppercase tracking-[0.24em] text-stone">
        <span>Architectural Floor Plan · Scale 1:100</span>
        <span className="text-gold">Aspect: {apartment.facing}</span>
      </div>

      <svg
        viewBox="0 0 900 620"
        className="w-full h-auto select-none"
        role="img"
        aria-label={`Architectural floor plan for ${apartment.unitCode}`}
      >
        <defs>
          <pattern id="grid" width="24" height="24" patternUnits="userSpaceOnUse">
            <path
              d="M 24 0 L 0 0 0 24"
              fill="none"
              stroke="rgba(245,242,235,0.04)"
              strokeWidth="1"
            />
          </pattern>
          <pattern id="deckHatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <line x1="0" y1="0" x2="0" y2="8" stroke="rgba(200,169,106,0.28)" strokeWidth="1" />
          </pattern>
        </defs>

        <rect x="0" y="0" width="900" height="620" fill="url(#grid)" />

        <rect
          x="100"
          y="30"
          width="420"
          height="68"
          fill="url(#deckHatch)"
          stroke="#c8a96a"
          strokeWidth="1.5"
          strokeDasharray="4 3"
        />
        <text x="310" y="68" textAnchor="middle" fill="#c8a96a" fontSize="11" letterSpacing="3">
          PANORAMIC BALCONY · 26&apos;0&quot; × 6&apos;0&quot;
        </text>

        {hasSecondBalcony && (
          <g>
            <rect
              x="768"
              y="140"
              width="66"
              height="240"
              fill="url(#deckHatch)"
              stroke="#c8a96a"
              strokeWidth="1.5"
              strokeDasharray="4 3"
            />
            <text
              x="801"
              y="260"
              textAnchor="middle"
              fill="#c8a96a"
              fontSize="10"
              letterSpacing="2"
              transform="rotate(90 801 260)"
            >
              PRIVATE TERRACE · 18&apos;0&quot; × 5&apos;6&quot;
            </text>
          </g>
        )}

        <rect
          x="100"
          y="98"
          width="668"
          height="460"
          fill="#1b1f26"
          stroke="#f5f2eb"
          strokeWidth="4"
        />

        <line x1="140" y1="98" x2="480" y2="98" stroke="#85b0c9" strokeWidth="5" />
        <line x1="768" y1="150" x2="768" y2="370" stroke="#85b0c9" strokeWidth="5" />
        <line x1="140" y1="558" x2="420" y2="558" stroke="#85b0c9" strokeWidth="5" />

        <line x1="520" y1="98" x2="520" y2="335" stroke="#d8d1c5" strokeWidth="2.5" />
        <line x1="100" y1="335" x2="768" y2="335" stroke="#d8d1c5" strokeWidth="2.5" />
        <line x1="340" y1="335" x2="340" y2="558" stroke="#d8d1c5" strokeWidth="2.5" />
        <line x1="560" y1="335" x2="560" y2="558" stroke="#d8d1c5" strokeWidth="2.5" />
        <line x1="340" y1="420" x2="560" y2="420" stroke="#d8d1c5" strokeWidth="2" />

        <path d="M 100 300 A 38 38 0 0 1 138 335" fill="none" stroke="#c8a96a" strokeWidth="1.2" strokeDasharray="3 2" />
        <path d="M 520 295 A 36 36 0 0 0 556 335" fill="none" stroke="#c8a96a" strokeWidth="1.2" strokeDasharray="3 2" />
        <path d="M 340 375 A 36 36 0 0 1 376 335" fill="none" stroke="#c8a96a" strokeWidth="1.2" strokeDasharray="3 2" />
        <path d="M 560 375 A 36 36 0 0 0 524 335" fill="none" stroke="#c8a96a" strokeWidth="1.2" strokeDasharray="3 2" />

        <g stroke="rgba(245,242,235,0.4)" fill="rgba(245,242,235,0.04)" strokeWidth="1.2">
          <rect x="140" y="135" width="160" height="44" rx="3" />
          <rect x="140" y="135" width="44" height="105" rx="3" />
          <rect x="200" y="195" width="85" height="40" rx="2" />

          <rect x="355" y="140" width="110" height="65" rx="3" />
          <circle cx="372" cy="128" r="8" />
          <circle cx="410" cy="128" r="8" />
          <circle cx="448" cy="128" r="8" />
          <circle cx="372" cy="217" r="8" />
          <circle cx="410" cy="217" r="8" />
          <circle cx="448" cy="217" r="8" />

          <rect x="120" y="255" width="210" height="40" />
          <rect x="180" y="210" width="90" height="24" />

          <rect x="595" y="135" width="120" height="145" rx="3" />
          <rect x="610" y="143" width="40" height="24" rx="2" />
          <rect x="660" y="143" width="40" height="24" rx="2" />
          <rect x="565" y="140" width="22" height="22" />
          <rect x="723" y="140" width="22" height="22" />

          <rect x="140" y="425" width="105" height="110" rx="3" />
          <rect x="155" y="498" width="75" height="26" rx="2" />

          {isThreeBed && (
            <g>
              <rect x="600" y="425" width="105" height="110" rx="3" />
              <rect x="615" y="498" width="75" height="26" rx="2" />
            </g>
          )}

          <rect x="355" y="348" width="60" height="24" />
          <rect x="495" y="348" width="52" height="58" />
          <rect x="355" y="432" width="60" height="24" />
          <rect x="495" y="490" width="52" height="56" />
        </g>

        <g fill="#f5f2eb" textAnchor="middle" fontFamily="sans-serif">
          <text x="310" y="122" fontSize="13" fontWeight="600" letterSpacing="2">
            LIVING &amp; DINING SALON
          </text>
          <text x="310" y="138" fontSize="10" fill="#c8a96a">
            24&apos;0&quot; × 16&apos;6&quot;
          </text>

          <text x="225" y="314" fontSize="12" fontWeight="600" letterSpacing="2">
            OPEN KITCHEN
          </text>
          <text x="225" y="328" fontSize="10" fill="#c8a96a">
            13&apos;6&quot; × 10&apos;0&quot;
          </text>

          <text x="645" y="302" fontSize="13" fontWeight="600" letterSpacing="2">
            MASTER BEDROOM
          </text>
          <text x="645" y="318" fontSize="10" fill="#c8a96a">
            16&apos;6&quot; × 14&apos;0&quot;
          </text>

          <text x="220" y="390" fontSize="12" fontWeight="600" letterSpacing="2">
            BEDROOM 02
          </text>
          <text x="220" y="406" fontSize="10" fill="#c8a96a">
            13&apos;0&quot; × 12&apos;6&quot;
          </text>

          <text x="450" y="388" fontSize="10" fontWeight="600" letterSpacing="1.5">
            MASTER BATH
          </text>
          <text x="450" y="402" fontSize="9" fill="#c8a96a">
            10&apos;0&quot; × 7&apos;6&quot;
          </text>

          <text x="450" y="476" fontSize="10" fontWeight="600" letterSpacing="1.5">
            BATHROOM 02
          </text>
          <text x="450" y="490" fontSize="9" fill="#c8a96a">
            9&apos;0&quot; × 7&apos;0&quot;
          </text>

          <text x="664" y="390" fontSize="12" fontWeight="600" letterSpacing="2">
            {isThreeBed ? "BEDROOM 03" : "PRIVATE STUDY"}
          </text>
          <text x="664" y="406" fontSize="10" fill="#c8a96a">
            {isThreeBed ? "12'6\" × 12'0\"" : "11'0\" × 10'6\""}
          </text>
        </g>

        <g transform="translate(830, 520)">
          <circle cx="0" cy="0" r="24" fill="none" stroke="#c8a96a" strokeWidth="1" />
          <polygon points="0,-18 5,6 0,1 -5,6" fill="#c8a96a" />
          <text x="0" y="-29" textAnchor="middle" fill="#f5f2eb" fontSize="10" letterSpacing="2">
            N
          </text>
        </g>

        <g transform="translate(100, 588)">
          <line x1="0" y1="0" x2="120" y2="0" stroke="#f5f2eb" strokeWidth="1.5" />
          <line x1="0" y1="-5" x2="0" y2="5" stroke="#f5f2eb" strokeWidth="1.5" />
          <line x1="60" y1="-4" x2="60" y2="4" stroke="#f5f2eb" strokeWidth="1" />
          <line x1="120" y1="-5" x2="120" y2="5" stroke="#f5f2eb" strokeWidth="1.5" />
          <text x="0" y="16" fill="#8c9096" fontSize="9">0</text>
          <text x="56" y="16" fill="#8c9096" fontSize="9">5 ft</text>
          <text x="112" y="16" fill="#8c9096" fontSize="9">10 ft</text>
        </g>
      </svg>
    </div>
  );
}

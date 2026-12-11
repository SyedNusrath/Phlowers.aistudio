import { useState } from 'react';
import { BotanicalVariant, Product } from '../types/florist';

interface BotanicalArtworkProps {
  variant: BotanicalVariant;
  title: string;
}

/**
 * Tailored inline SVG botanical & Indian floral craft illustrations rendered on
 * warm ivory grounds for secondary catalog items and resilient image fallbacks.
 */
export function BotanicalArtwork({ variant, title }: BotanicalArtworkProps) {
  const paletteByVariant: Record<
    BotanicalVariant,
    { bg: string; primary: string; secondary: string; stem: string }
  > = {
    'plum-velvet': { bg: '#EFE7F1', primary: '#5B2C6F', secondary: '#FAF7F2', stem: '#4B5E4A' },
    'lavender-mist': { bg: '#F1ECF6', primary: '#9D74B8', secondary: '#FFFDF9', stem: '#5A6D57' },
    'imperial-iris': { bg: '#ECE4F3', primary: '#4D2B7A', secondary: '#C9A8DF', stem: '#49614B' },
    'rice-blossom': { bg: '#F4EFE6', primary: '#FFFDF9', secondary: '#B695B8', stem: '#5D6E5C' },
    'amaranth-lily': { bg: '#F1EAEF', primary: '#4A1F4E', secondary: '#8E5EA2', stem: '#4C5E48' },
    'sweet-pea': { bg: '#F3EDF7', primary: '#A782C4', secondary: '#DECBE9', stem: '#5E7257' },
    'rice-spray': { bg: '#F5F0E7', primary: '#FAF7F2', secondary: '#D9C3D8', stem: '#63755D' },
    'freesia-cloud': { bg: '#EEE7F4', primary: '#7A4998', secondary: '#EFE6F6', stem: '#50644E' },
    'eucalyptus-plum': { bg: '#F2ECE3', primary: '#FFFDF9', secondary: '#6E3B7B', stem: '#5A6E5C' },
    'pooja-dalia': { bg: '#F6EFE3', primary: '#D9821E', secondary: '#FFFDF9', stem: '#4B6B46' },
    'toran-haar': { bg: '#F3ECE4', primary: '#5B2C6F', secondary: '#D9821E', stem: '#3D633B' },
    'mogra-genda': { bg: '#F5EFE6', primary: '#FFFDF9', secondary: '#E59A28', stem: '#4F6C48' },
    'bilva-patra': { bg: '#EEF3EA', primary: '#3B6A3A', secondary: '#6A945A', stem: '#335931' },
    parijatam: { bg: '#F7EFE7', primary: '#FFFDF9', secondary: '#E26C2C', stem: '#4D6B4A' },
    shankhpushpi: { bg: '#ECEBF6', primary: '#3B4DA8', secondary: '#7D6CC2', stem: '#49634B' },
    'white-lotus': { bg: '#F4F1EC', primary: '#FFFDF9', secondary: '#D9CBB6', stem: '#4A6852' },
    'tulasi-manjari': { bg: '#EFEBE7', primary: '#4B6E47', secondary: '#7D518A', stem: '#3E5B3A' },
    'banthi-marigold': { bg: '#F8EFE2', primary: '#D97B19', secondary: '#F2B830', stem: '#4B6844' },
  };

  const c = paletteByVariant[variant] || paletteByVariant['pooja-dalia'];

  return (
    <div
      className="relative w-full h-full flex items-center justify-center overflow-hidden select-none"
      style={{ backgroundColor: c.bg }}
      role="img"
      aria-label={title}
    >
      <svg
        viewBox="0 0 320 240"
        className="w-full h-full"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Subtle ivory botanical card sheet with Indian brass corner dots */}
        <rect
          x="36"
          y="22"
          width="248"
          height="196"
          rx="8"
          fill="#FFFDF9"
          fillOpacity="0.72"
          stroke="#E4DACB"
          strokeWidth="1"
        />
        <circle cx="48" cy="34" r="2.2" fill="#A67B38" fillOpacity="0.6" />
        <circle cx="272" cy="34" r="2.2" fill="#A67B38" fillOpacity="0.6" />
        <circle cx="48" cy="206" r="2.2" fill="#A67B38" fillOpacity="0.6" />
        <circle cx="272" cy="206" r="2.2" fill="#A67B38" fillOpacity="0.6" />

        {variant === 'bilva-patra' ? (
          /* Tri-foliate Sacred Bilva Patra (Maredu) Sprigs */
          <g>
            <path d="M160 198 C160 162 160 130 160 95" stroke={c.stem} strokeWidth="3" strokeLinecap="round" />
            {/* Center larger leaf */}
            <path d="M160 54 C140 74 142 104 160 116 C178 104 180 74 160 54 Z" fill={c.primary} />
            {/* Left & Right trifoliate leaves */}
            <path d="M108 106 C118 88 144 96 156 118 C134 128 114 122 108 106 Z" fill={c.secondary} />
            <path d="M212 106 C202 88 176 96 164 118 C186 128 206 122 212 106 Z" fill={c.secondary} />
            {/* Second smaller triplet below */}
            <path d="M122 146 C132 134 148 139 157 152 C142 158 128 156 122 146 Z" fill={c.primary} fillOpacity="0.85" />
            <path d="M198 146 C188 134 172 139 163 152 C178 158 192 156 198 146 Z" fill={c.primary} fillOpacity="0.85" />
          </g>
        ) : variant === 'parijatam' ? (
          /* Coral-stemmed Parijatam Night Jasmine Stars */
          <g>
            {[
              { x: 132, y: 102, scale: 1 },
              { x: 186, y: 94, scale: 0.92 },
              { x: 160, y: 146, scale: 1.05 },
              { x: 112, y: 150, scale: 0.78 },
              { x: 204, y: 148, scale: 0.8 },
            ].map((fl, i) => (
              <g key={i} transform={`translate(${fl.x}, ${fl.y}) scale(${fl.scale})`}>
                <path d="M0 4 L0 26" stroke={c.secondary} strokeWidth="3.5" strokeLinecap="round" />
                {[0, 60, 120, 180, 240, 300].map((deg) => (
                  <ellipse
                    key={deg}
                    cx="0"
                    cy="-12"
                    rx="5.5"
                    ry="11"
                    transform={`rotate(${deg})`}
                    fill="#FFFDF9"
                    stroke="#E4DACB"
                    strokeWidth="0.9"
                  />
                ))}
                <circle cx="0" cy="0" r="4.5" fill={c.secondary} />
              </g>
            ))}
          </g>
        ) : variant === 'shankhpushpi' ? (
          /* Indigo Blue Aparajita / Shankhpushpi Blooms */
          <g>
            <path d="M160 198 C154 156 144 128 124 94" stroke={c.stem} strokeWidth="2.5" strokeLinecap="round" />
            <path d="M160 198 C168 156 178 126 196 92" stroke={c.stem} strokeWidth="2.5" strokeLinecap="round" />
            {[
              { x: 126, y: 94, r: -14 },
              { x: 192, y: 94, r: 14 },
              { x: 160, y: 132, r: 0 },
            ].map((b, i) => (
              <g key={i} transform={`translate(${b.x}, ${b.y}) rotate(${b.r})`}>
                <path d="M0 -24 C-22 -24 -26 6 0 18 C26 6 22 -24 0 -24 Z" fill={c.primary} />
                <ellipse cx="0" cy="-2" rx="7" ry="10" fill="#FAF7F2" fillOpacity="0.92" />
                <circle cx="0" cy="2" r="3" fill="#E5B73B" />
              </g>
            ))}
          </g>
        ) : variant === 'white-lotus' ? (
          /* Sacred White Lotus / Tella Kaluva */
          <g>
            <path d="M160 198 L160 142" stroke={c.stem} strokeWidth="3.5" strokeLinecap="round" />
            <ellipse cx="160" cy="176" rx="44" ry="10" fill="#507356" fillOpacity="0.45" />
            <g transform="translate(160, 128)">
              <path d="M0 -54 C-16 -28 -16 -4 0 12 C16 -4 16 -28 0 -54 Z" fill="#FFFDF9" stroke="#D9CBB6" />
              <path d="M-8 -44 C-32 -28 -34 0 -10 12 C-2 2 -2 -26 -8 -44 Z" fill="#FAF7F2" stroke="#D9CBB6" />
              <path d="M8 -44 C32 -28 34 0 10 12 C2 2 2 -26 8 -44 Z" fill="#FAF7F2" stroke="#D9CBB6" />
              <path d="M-16 -30 C-44 -20 -46 6 -16 14" fill="#FFFDF9" stroke="#D9CBB6" />
              <path d="M16 -30 C44 -20 46 6 16 14" fill="#FFFDF9" stroke="#D9CBB6" />
              <circle cx="0" cy="-6" r="5" fill="#E6B84C" fillOpacity="0.7" />
            </g>
          </g>
        ) : variant === 'tulasi-manjari' ? (
          /* Sacred Krishna Tulasi & Purple Manjari */
          <g>
            <path d="M160 200 L160 72" stroke={c.stem} strokeWidth="2.8" strokeLinecap="round" />
            {[90, 114, 138, 162].map((y, idx) => (
              <g key={y}>
                <path
                  d={`M160 ${y + 10} C134 ${y} 122 ${y - 8} 118 ${y - 18} C134 ${y - 14} 148 ${y - 4} 160 ${y + 10} Z`}
                  fill={c.primary}
                  fillOpacity={idx % 2 === 0 ? 0.92 : 0.78}
                />
                <path
                  d={`M160 ${y + 10} C186 ${y} 198 ${y - 8} 202 ${y - 18} C186 ${y - 14} 172 ${y - 4} 160 ${y + 10} Z`}
                  fill={c.primary}
                  fillOpacity={idx % 2 === 0 ? 0.85 : 0.72}
                />
              </g>
            ))}
            {[64, 72, 80, 88].map((my) => (
              <g key={my}>
                <circle cx="155" cy={my} r="3.2" fill={c.secondary} />
                <circle cx="165" cy={my + 2} r="3.2" fill={c.secondary} />
              </g>
            ))}
          </g>
        ) : variant === 'banthi-marigold' ? (
          /* Saffron & Gold Banthi Marigold Cluster */
          <g>
            <path d="M160 198 L160 132" stroke={c.stem} strokeWidth="3" strokeLinecap="round" />
            <path d="M160 196 L122 136" stroke={c.stem} strokeWidth="2.5" strokeLinecap="round" />
            <path d="M160 196 L198 136" stroke={c.stem} strokeWidth="2.5" strokeLinecap="round" />
            {[
              { x: 160, y: 98, r: 26, fill: c.primary, inner: c.secondary },
              { x: 118, y: 126, r: 21, fill: c.secondary, inner: c.primary },
              { x: 202, y: 126, r: 21, fill: c.primary, inner: c.secondary },
            ].map((m, i) => (
              <g key={i} transform={`translate(${m.x}, ${m.y})`}>
                <circle cx="0" cy="0" r={m.r} fill={m.fill} />
                <circle cx="0" cy="0" r={m.r * 0.68} fill={m.inner} />
                <circle cx="0" cy="0" r={m.r * 0.34} fill={m.fill} />
              </g>
            ))}
          </g>
        ) : variant === 'toran-haar' ? (
          /* Traditional Mango-leaf Toran & Braided Garland */
          <g>
            <path
              d="M64 68 Q160 108 256 68"
              stroke="#A67B38"
              strokeWidth="3"
              strokeLinecap="round"
            />
            {[84, 114, 144, 176, 206, 236].map((lx, idx) => (
              <g key={lx} transform={`translate(${lx}, ${idx % 2 === 0 ? 84 : 92})`}>
                <path
                  d="M0 0 C-8 14 -6 34 0 44 C6 34 8 14 0 0 Z"
                  fill="#3D633B"
                  fillOpacity="0.82"
                />
                <circle cx="0" cy="4" r="7" fill={idx % 2 === 0 ? '#D9821E' : '#F0B43A'} />
              </g>
            ))}
            <ellipse
              cx="160"
              cy="168"
              rx="58"
              ry="24"
              stroke="#FAF7F2"
              strokeWidth="12"
            />
            <ellipse
              cx="160"
              cy="168"
              rx="58"
              ry="24"
              stroke="#5B2C6F"
              strokeWidth="5"
              strokeDasharray="12 18"
            />
            <circle cx="160" cy="192" r="7" fill="#A67B38" />
          </g>
        ) : variant === 'mogra-genda' || variant === 'pooja-dalia' ? (
          /* Woven Bamboo Pooja Dalia with Sacred Lotus, Marigolds & Mogra Buds */
          <g>
            <path d="M222 178 Q236 190 250 178 Z" fill="#A67B38" fillOpacity="0.7" />
            <path d="M236 164 Q240 171 236 177 Q232 171 236 164 Z" fill="#E59A28" />
            <path d="M126 126 C118 96 130 76 142 72 C148 92 144 116 126 126 Z" fill="#9D74B8" />
            <path d="M158 122 C154 88 166 66 178 64 C184 86 178 112 158 122 Z" fill="#5B2C6F" />
            <circle cx="198" cy="118" r="17" fill="#D9821E" />
            <circle cx="198" cy="118" r="11" fill="#F2B43D" />
            <circle cx="122" cy="128" r="15" fill="#E59A28" />
            {[146, 160, 174, 152, 168].map((mx, i) => (
              <circle
                key={`${mx}-${i}`}
                cx={mx}
                cy={i < 3 ? 126 : 114}
                r="8"
                fill="#FFFDF9"
                stroke="#E4DACB"
              />
            ))}
            <path
              d="M92 130 C98 172 126 186 160 186 C194 186 222 172 228 130 Z"
              fill="#C79F6B"
              fillOpacity="0.82"
              stroke="#9C7544"
              strokeWidth="1.5"
            />
            <path d="M98 148 Q160 158 222 148" stroke="#9C7544" strokeWidth="1.2" />
            <path d="M108 166 Q160 175 212 166" stroke="#9C7544" strokeWidth="1.2" />
          </g>
        ) : (
          /* Stems & Botanical Blooms */
          <g>
            <path
              d="M160 205 C158 165, 148 128, 128 82"
              stroke={c.stem}
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <path
              d="M160 205 C164 158, 174 122, 192 78"
              stroke={c.stem}
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <path
              d="M160 205 C160 155, 160 112, 160 58"
              stroke={c.stem}
              strokeWidth="2.8"
              strokeLinecap="round"
            />
            <path
              d="M156 155 C132 146, 118 134, 112 120 C130 124, 146 135, 156 155 Z"
              fill={c.stem}
              fillOpacity="0.72"
            />
            <path
              d="M165 145 C188 136, 204 126, 212 110 C192 114, 174 126, 165 145 Z"
              fill={c.stem}
              fillOpacity="0.62"
            />
            <g transform="translate(160, 62)">
              <ellipse cx="-14" cy="-6" rx="14" ry="20" transform="rotate(-22)" fill={c.primary} />
              <ellipse cx="14" cy="-6" rx="14" ry="20" transform="rotate(22)" fill={c.primary} />
              <ellipse cx="0" cy="-10" rx="13" ry="21" fill={c.secondary} fillOpacity="0.92" />
              <circle cx="0" cy="0" r="5" fill="#5B2C6F" fillOpacity="0.45" />
            </g>
            <g transform="translate(124, 86)">
              <circle cx="-8" cy="0" r="13" fill={c.primary} fillOpacity="0.9" />
              <circle cx="8" cy="-4" r="12" fill={c.secondary} />
              <circle cx="0" cy="-11" r="11" fill={c.primary} fillOpacity="0.75" />
            </g>
            <g transform="translate(194, 84)">
              <circle cx="-7" cy="-3" r="12" fill={c.secondary} />
              <circle cx="8" cy="0" r="13" fill={c.primary} fillOpacity="0.88" />
              <circle cx="0" cy="-12" r="10" fill={c.primary} fillOpacity="0.7" />
            </g>
            <path
              d="M148 176 Q160 182 172 176"
              stroke="#9E8C7A"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
          </g>
        )}
      </svg>
    </div>
  );
}

interface ProductMediaProps {
  product: Product;
  className?: string;
}

export function ProductMedia({ product, className = '' }: ProductMediaProps) {
  const [imgFailed, setImgFailed] = useState(false);

  if (!product.imageUrl || imgFailed) {
    return (
      <div className={`w-full h-full ${className}`}>
        <BotanicalArtwork variant={product.botanicalVariant} title={product.name} />
      </div>
    );
  }

  return (
    <img
      src={product.imageUrl}
      alt={product.name}
      referrerPolicy="no-referrer"
      onError={() => setImgFailed(true)}
      className={`w-full h-full object-cover ${className}`}
    />
  );
}

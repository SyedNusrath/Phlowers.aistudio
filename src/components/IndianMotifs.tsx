/**
 * Traditional Indian visual craft motifs: Sacred Lotus emblem, Lotus & Kolam
 * hairline section dividers, and Brass Urli botanical vignettes.
 */

export function LotusEmblem({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Center sacred lotus petal */}
      <path
        d="M20 4 C23.8 10 24.5 16.5 20 22.5 C15.5 16.5 16.2 10 20 4 Z"
        fill="#5B2C6F"
      />
      {/* Inner petals */}
      <path
        d="M19 22 C13 18.5 10.5 13.5 11.5 8 C15 10.5 17.8 15.5 19 22 Z"
        fill="#9D74B8"
      />
      <path
        d="M21 22 C27 18.5 29.5 13.5 28.5 8 C25 10.5 22.2 15.5 21 22 Z"
        fill="#9D74B8"
      />
      {/* Outer flaring petals */}
      <path
        d="M17.5 23 C10.5 22 6 17.5 5 12.5 C9.5 13.5 14 17 17.5 23 Z"
        fill="#D6BFE6"
        stroke="#5B2C6F"
        strokeWidth="0.9"
      />
      <path
        d="M22.5 23 C29.5 22 34 17.5 35 12.5 C30.5 13.5 26 17 22.5 23 Z"
        fill="#D6BFE6"
        stroke="#5B2C6F"
        strokeWidth="0.9"
      />
      {/* Brass urli base arc */}
      <path
        d="M11 25.5 Q20 29 29 25.5"
        stroke="#A67B38"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <circle cx="20" cy="27.5" r="1.4" fill="#A67B38" />
    </svg>
  );
}

export function LotusSectionDivider({ label }: { label?: string }) {
  return (
    <div className="flex items-center gap-4 my-2" aria-hidden="true">
      <div className="flex-1 h-px bg-rice-border relative">
        <span className="absolute right-0 top-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-brass-warm/70" />
      </div>
      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rice-paper border border-rice-border">
        <LotusEmblem className="w-5 h-4" />
        {label && (
          <span className="text-[11px] font-medium tracking-wide text-brass-warm">
            {label}
          </span>
        )}
      </div>
      <div className="flex-1 h-px bg-rice-border relative">
        <span className="absolute left-0 top-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-brass-warm/70" />
      </div>
    </div>
  );
}

export function KolamBorderStrip() {
  return (
    <div className="w-full overflow-hidden h-5 flex items-center justify-center opacity-70" aria-hidden="true">
      <svg
        viewBox="0 0 480 20"
        className="w-full max-w-2xl h-5"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Continuous South-Indian kolam line loops */}
        <path
          d="M0 10 Q15 2 30 10 T60 10 T90 10 T120 10 T150 10 T180 10 T210 10 T240 10 T270 10 T300 10 T330 10 T360 10 T390 10 T420 10 T450 10 T480 10"
          stroke="#A67B38"
          strokeOpacity="0.55"
          strokeWidth="1.2"
        />
        <path
          d="M0 10 Q15 18 30 10 T60 10 T90 10 T120 10 T150 10 T180 10 T210 10 T240 10 T270 10 T300 10 T330 10 T360 10 T390 10 T420 10 T450 10 T480 10"
          stroke="#5B2C6F"
          strokeOpacity="0.35"
          strokeWidth="1"
        />
        {[15, 45, 75, 105, 135, 165, 195, 225, 255, 285, 315, 345, 375, 405, 435, 465].map(
          (cx) => (
            <circle key={cx} cx={cx} cy="10" r="1.4" fill="#5B2C6F" fillOpacity="0.45" />
          ),
        )}
      </svg>
    </div>
  );
}

export function BrassUrliCornerOrnament({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 44"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Floating lotus buds */}
      <path d="M22 18 C24 11 26 11 28 18 Z" fill="#9D74B8" />
      <path d="M32 16 C35 7 37 7 40 16 Z" fill="#5B2C6F" />
      <path d="M42 18 C44 12 46 12 48 18 Z" fill="#D6BFE6" stroke="#5B2C6F" strokeWidth="0.7" />
      {/* Brass urli vessel */}
      <path
        d="M12 20 C12 31 20 37 32 37 C44 37 52 31 52 20 Z"
        fill="#A67B38"
        fillOpacity="0.18"
        stroke="#A67B38"
        strokeWidth="1.5"
      />
      <ellipse cx="32" cy="20" rx="20" ry="3.5" fill="#F7EFE0" stroke="#A67B38" strokeWidth="1.3" />
      {/* Decorative handles */}
      <path d="M12 21 C8 21 8 25 12.5 25" stroke="#A67B38" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M52 21 C56 21 56 25 51.5 25" stroke="#A67B38" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}

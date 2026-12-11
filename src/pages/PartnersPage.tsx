import { useRef, useState } from 'react';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  LayoutGrid,
  MapPin,
  Store,
} from 'lucide-react';
import { PARTNER_SHOPS } from '../data/mockCatalog';
import { useStore } from '../context/StoreContext';
import { PartnerShop } from '../types/florist';

function PartnerThumbnail({ shop }: { shop: PartnerShop }) {
  const [failed, setFailed] = useState(false);

  if (!shop.imageUrl || failed) {
    return (
      <div className="w-full h-full bg-lavender-tint flex flex-col items-center justify-center p-4 text-center">
        <Store className="w-8 h-8 text-plum-deep mb-2" />
        <span className="text-xs font-medium text-plum-ink">{shop.neighborhood}</span>
      </div>
    );
  }

  return (
    <img
      src={shop.imageUrl}
      alt={`${shop.name} floral display`}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className="w-full h-full object-cover"
    />
  );
}

export function PartnersPage() {
  const { showToast } = useStore();
  const [selectedShopId, setSelectedShopId] = useState<string>(PARTNER_SHOPS[0].id);
  const [viewMode, setViewMode] = useState<'grid' | 'carousel'>('grid');
  const carouselRef = useRef<HTMLDivElement | null>(null);

  // Partner Lead Form State
  const [shopName, setShopName] = useState('');
  const [ownerName, setOwnerName] = useState('');
  const [email, setEmail] = useState('');
  const [cityArea, setCityArea] = useState('');
  const [specialty, setSpecialty] = useState('');
  const [leadError, setLeadError] = useState('');
  const [leadSubmitted, setLeadSubmitted] = useState(false);

  const selectedShop =
    PARTNER_SHOPS.find((s) => s.id === selectedShopId) || PARTNER_SHOPS[0];

  const handleSelectPin = (shop: PartnerShop) => {
    setSelectedShopId(shop.id);
    if (viewMode === 'carousel' && carouselRef.current) {
      const idx = PARTNER_SHOPS.findIndex((s) => s.id === shop.id);
      carouselRef.current.scrollTo({
        left: idx * 340,
        behavior: 'smooth',
      });
    }
  };

  const handleLeadSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!shopName.trim() || !ownerName.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setLeadError('Please provide your shop name, contact name, and a valid email address.');
      return;
    }
    setLeadError('');
    setLeadSubmitted(true);
    showToast(`Partner application received for ${shopName.trim()}`);
  };

  return (
    <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 py-10 space-y-14">
      {/* Header & View Mode Switch */}
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-rice-border pb-6">
        <div className="space-y-1.5 max-w-2xl">
          <p className="text-xs font-medium text-plum-deep">Local Florist Collective</p>
          <h1 className="text-3xl sm:text-5xl font-display font-semibold text-plum-ink">
            Partner Flower Ateliers
          </h1>
          <p className="text-sm sm:text-base text-plum-muted">
            Click any neighborhood pin on the map to inspect a partner shop, view morning hours, or
            open live Google Maps directions.
          </p>
        </div>

        <div className="flex items-center gap-1 p-1 bg-rice-bran rounded-xl border border-rice-border">
          <button
            type="button"
            onClick={() => setViewMode('grid')}
            className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium transition-colors whitespace-nowrap ${
              viewMode === 'grid'
                ? 'bg-rice-paper text-plum-deep font-semibold shadow-xs'
                : 'text-plum-muted hover:text-plum-ink'
            }`}
          >
            <LayoutGrid className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Grid View</span>
          </button>
          <button
            type="button"
            onClick={() => setViewMode('carousel')}
            className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium transition-colors whitespace-nowrap ${
              viewMode === 'carousel'
                ? 'bg-rice-paper text-plum-deep font-semibold shadow-xs'
                : 'text-plum-muted hover:text-plum-ink'
            }`}
          >
            <Store className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Carousel View</span>
          </button>
        </div>
      </div>

      {/* Interactive Pin Map + Spotlight Card */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-7 relative min-h-[340px] rounded-2xl bg-rice-bran border border-rice-border overflow-hidden p-4">
          {/* Stylized Portland River & Neighborhood Street Grid SVG */}
          <svg
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            className="absolute inset-0 w-full h-full"
            aria-hidden="true"
          >
            <rect width="100" height="100" fill="#F4EFE6" />
            {/* River ribbon */}
            <path
              d="M 48 0 C 52 28, 42 62, 54 100"
              stroke="#E1D6EC"
              strokeWidth="7"
              fill="none"
            />
            {/* Subtle avenues */}
            <g stroke="#E5DDD0" strokeWidth="0.6">
              <line x1="0" y1="25" x2="100" y2="25" />
              <line x1="0" y1="50" x2="100" y2="50" />
              <line x1="0" y1="75" x2="100" y2="75" />
              <line x1="25" y1="0" x2="25" y2="100" />
              <line x1="75" y1="0" x2="75" y2="100" />
            </g>
          </svg>

          <div className="relative z-10 flex items-center justify-between pointer-events-none">
            <span className="text-xs font-medium text-plum-ink bg-rice-paper border border-rice-border px-3 py-1.5 rounded-lg">
              Bengaluru Partner Map · Click a pin
            </span>
          </div>

          {/* Clickable Shop Pins */}
          {PARTNER_SHOPS.map((shop) => {
            const active = shop.id === selectedShop.id;
            return (
              <button
                key={shop.id}
                type="button"
                onClick={() => handleSelectPin(shop)}
                style={{ left: `${shop.mapX}%`, top: `${shop.mapY}%` }}
                aria-label={`Select ${shop.name} in ${shop.neighborhood}`}
                className={`absolute -translate-x-1/2 -translate-y-1/2 z-20 group flex flex-col items-center transition-transform ${
                  active ? 'scale-110 z-30' : 'hover:scale-105'
                }`}
              >
                <span
                  className={`w-9 h-9 rounded-full flex items-center justify-center shadow-md border-2 transition-colors ${
                    active
                      ? 'bg-plum-deep text-white border-rice-paper'
                      : 'bg-rice-paper text-plum-deep border-plum-deep hover:bg-lavender-tint'
                  }`}
                >
                  <MapPin className="w-4 h-4" />
                </span>
                <span
                  className={`mt-1 px-2 py-0.5 rounded-md text-[11px] font-medium whitespace-nowrap border shadow-xs ${
                    active
                      ? 'bg-plum-deep text-white border-plum-deep'
                      : 'bg-rice-paper/95 text-plum-ink border-rice-border'
                  }`}
                >
                  {shop.neighborhood}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Pin Detail Spotlight */}
        <div className="lg:col-span-5 bg-rice-paper border border-rice-border rounded-2xl overflow-hidden flex flex-col justify-between">
          <div>
            <div className="aspect-[16/10] bg-rice-bran overflow-hidden">
              <PartnerThumbnail shop={selectedShop} />
            </div>
            <div className="p-6 space-y-2.5">
              <div className="flex items-center gap-2 text-xs text-plum-deep font-medium">
                <span>Selected Atelier</span>
                <span aria-hidden="true">·</span>
                <span>{selectedShop.neighborhood}</span>
              </div>
              <h2 className="text-2xl font-display font-semibold text-plum-ink">
                {selectedShop.name}
              </h2>
              <p className="text-sm text-plum-muted leading-relaxed">{selectedShop.description}</p>
              <div className="pt-2 space-y-1 text-xs text-plum-muted">
                <p>
                  <strong className="text-plum-ink">Address:</strong> {selectedShop.address}
                </p>
                <p>
                  <strong className="text-plum-ink">Specialty:</strong> {selectedShop.specialty}
                </p>
                <p>
                  <strong className="text-plum-ink">Hours:</strong> {selectedShop.hours}
                </p>
              </div>
            </div>
          </div>

          <div className="px-6 pb-6">
            <a
              href={selectedShop.googleMapsUrl}
              target="_blank"
              rel="noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-plum-deep text-white text-sm font-semibold hover:bg-plum-hover transition-colors whitespace-nowrap"
            >
              <span>Open Google Maps Directions</span>
              <ExternalLink className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      {/* Partner Shops Grid / Carousel */}
      <section className="space-y-5">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl sm:text-3xl font-display font-semibold text-plum-ink">
            All Affiliated Flower Shops
          </h2>
          {viewMode === 'carousel' && (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => carouselRef.current?.scrollBy({ left: -340, behavior: 'smooth' })}
                className="w-9 h-9 rounded-lg border border-rice-border bg-rice-paper flex items-center justify-center text-plum-ink"
                aria-label="Scroll partner shops left"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => carouselRef.current?.scrollBy({ left: 340, behavior: 'smooth' })}
                className="w-9 h-9 rounded-lg border border-rice-border bg-rice-paper flex items-center justify-center text-plum-ink"
                aria-label="Scroll partner shops right"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>

        <div
          ref={carouselRef}
          className={
            viewMode === 'grid'
              ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'
              : 'flex gap-6 overflow-x-auto pb-4 snap-x snap-mandatory scroll-smooth'
          }
        >
          {PARTNER_SHOPS.map((shop) => {
            const isSelected = shop.id === selectedShop.id;
            return (
              <article
                key={shop.id}
                onClick={() => setSelectedShopId(shop.id)}
                className={`cursor-pointer bg-rice-paper rounded-2xl border overflow-hidden flex flex-col justify-between transition-all ${
                  viewMode === 'carousel' ? 'min-w-[310px] max-w-[330px] snap-start' : ''
                } ${
                  isSelected
                    ? 'border-plum-deep ring-1 ring-plum-deep'
                    : 'border-rice-border hover:border-lavender-soft'
                }`}
              >
                <div>
                  <div className="aspect-[4/3] bg-rice-bran overflow-hidden">
                    <PartnerThumbnail shop={shop} />
                  </div>
                  <div className="p-5 space-y-2">
                    <p className="text-xs text-plum-deep font-medium">
                      {shop.neighborhood} · {shop.hours}
                    </p>
                    <h3 className="text-xl font-display font-semibold text-plum-ink">
                      {shop.name}
                    </h3>
                    <p className="text-sm text-plum-muted leading-relaxed">{shop.description}</p>
                    <p className="text-xs text-plum-ink pt-1">{shop.address}</p>
                  </div>
                </div>

                <div className="px-5 pb-5 pt-2 flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleSelectPin(shop);
                    }}
                    className="text-xs font-semibold text-plum-deep hover:underline whitespace-nowrap"
                  >
                    Pin on Map
                  </button>
                  <a
                    href={shop.googleMapsUrl}
                    target="_blank"
                    rel="noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-rice-border bg-rice-canvas text-xs font-medium text-plum-ink hover:border-plum-deep hover:text-plum-deep transition-colors whitespace-nowrap"
                  >
                    <span>Directions</span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Become a Partner Lead Form */}
      <section className="p-8 sm:p-10 rounded-2xl bg-rice-paper border border-rice-border grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-5 space-y-3">
          <p className="text-xs font-medium text-plum-deep">For Local Flower Studios</p>
          <h2 className="text-3xl font-display font-semibold text-plum-ink">
            Become a Phlowers Partner Shop
          </h2>
          <p className="text-sm text-plum-muted leading-relaxed">
            Grow predictable early-morning volume before walk-in hours begin. We provide
            banana-leaf & bamboo packaging, monthly demand forecasts, and dawn courier dispatch.
          </p>
        </div>

        <div className="lg:col-span-7">
          {leadSubmitted ? (
            <div className="p-6 rounded-xl bg-lavender-tint border border-lavender-soft/40 space-y-2">
              <div className="flex items-center gap-2 text-plum-deep font-semibold">
                <CheckCircle2 className="w-5 h-5" />
                <span>Partner Inquiry Received</span>
              </div>
              <p className="text-sm text-plum-ink">
                Thank you, {ownerName}. Our grower curation lead Kavita Iyer will reach out to{' '}
                <span className="font-medium">{email}</span> within two business days to tour{' '}
                {shopName}.
              </p>
              <button
                type="button"
                onClick={() => {
                  setLeadSubmitted(false);
                  setShopName('');
                  setOwnerName('');
                  setEmail('');
                  setCityArea('');
                  setSpecialty('');
                }}
                className="text-xs font-semibold text-plum-deep hover:underline pt-1"
              >
                Submit another studio
              </button>
            </div>
          ) : (
            <form onSubmit={handleLeadSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {leadError && (
                <div className="sm:col-span-2 p-3 rounded-lg bg-red-50 border border-red-200 text-xs text-red-800">
                  {leadError}
                </div>
              )}
              <div>
                <label className="block text-xs font-medium text-plum-muted mb-1">
                  Flower Shop Name *
                </label>
                <input
                  type="text"
                  required
                  value={shopName}
                  onChange={(e) => setShopName(e.target.value)}
                  placeholder="Solstice & Stem"
                  className="w-full px-3.5 py-2.5 text-sm bg-rice-canvas border border-rice-border rounded-xl"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-plum-muted mb-1">
                  Owner / Lead Florist *
                </label>
                <input
                  type="text"
                  required
                  value={ownerName}
                  onChange={(e) => setOwnerName(e.target.value)}
                  placeholder="Maya Lind"
                  className="w-full px-3.5 py-2.5 text-sm bg-rice-canvas border border-rice-border rounded-xl"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-plum-muted mb-1">
                  Studio Email *
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="hello@solsticestem.com"
                  className="w-full px-3.5 py-2.5 text-sm bg-rice-canvas border border-rice-border rounded-xl"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-plum-muted mb-1">
                  Neighborhood & City
                </label>
                <input
                  type="text"
                  value={cityArea}
                  onChange={(e) => setCityArea(e.target.value)}
                  placeholder="Indiranagar, Bengaluru"
                  className="w-full px-3.5 py-2.5 text-sm bg-rice-canvas border border-rice-border rounded-xl"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-medium text-plum-muted mb-1">
                  Signature Blooms & Morning Capacity
                </label>
                <input
                  type="text"
                  value={specialty}
                  onChange={(e) => setSpecialty(e.target.value)}
                  placeholder="e.g., Jasmine, dahlias, sweet peas · 35 bundles/morning"
                  className="w-full px-3.5 py-2.5 text-sm bg-rice-canvas border border-rice-border rounded-xl"
                />
              </div>
              <div className="sm:col-span-2">
                <button
                  type="submit"
                  className="px-6 py-3 rounded-xl bg-plum-deep text-white text-sm font-semibold hover:bg-plum-hover transition-colors whitespace-nowrap"
                >
                  Apply to Become a Partner
                </button>
              </div>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}

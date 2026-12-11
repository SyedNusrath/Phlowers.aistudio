import { useEffect, useMemo, useState } from 'react';
import {
  Calendar,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock,
  Minus,
  Plus,
  Sparkles,
  X,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import {
  FestivalRecommendationBundle,
  MorningWindow,
  PanchangamEntry,
  Product,
} from '../types/florist';
import {
  buildMonthGrid,
  formatCurrency,
  formatShortDate,
  getSelectableMonths,
  groupDatesByMonth,
  isMonthCompleted,
} from '../utils/scheduleMath';
import { ProductMedia } from './BotanicalVisual';
import { ContextualSuggestionCard } from './ContextualSuggestionCard';

const WEEKDAY_LABELS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MORNING_WINDOWS: MorningWindow[] = ['6:30 AM – 8:00 AM', '8:00 AM – 10:00 AM'];

const NOTE_PRESETS = [
  'Shubhaarambh — Morning Pooja Offering',
  'For Our Reception Desk',
  'Festive Family Blessings',
];

function getDotStyleForKind(auspicious: PanchangamEntry, isSelected: boolean): string {
  if (isSelected) {
    return 'bg-rice-paper';
  }
  switch (auspicious.kind) {
    case 'ekadashi':
      return 'bg-plum-deep';
    case 'purnima':
      return 'bg-brass-warm';
    case 'amavasya':
      return 'border-[1.5px] border-plum-ink bg-rice-paper';
    case 'festival':
      return 'bg-amber-600';
    case 'karthika':
    default:
      return 'bg-lavender-soft';
  }
}

export function ScheduleModal() {
  const {
    schedulerTarget,
    closeScheduler,
    saveScheduledItem,
    adjustSuggestedFlower,
    loadFestivalRecommendations,
    panchangamMap,
    cartItems,
    user,
  } = useStore();

  // Strictly 6-month rolling window starting from the current active month
  const selectableMonths = useMemo(() => getSelectableMonths(), []);

  const [activeMonthIndex, setActiveMonthIndex] = useState<number>(0);
  const [selectedDates, setSelectedDates] = useState<string[]>([]);
  const [quantityPerDay, setQuantityPerDay] = useState<number>(1);
  const [morningWindow, setMorningWindow] = useState<MorningWindow>(
    user?.preferences.morningWindow || '6:30 AM – 8:00 AM',
  );
  const [giftNote, setGiftNote] = useState<string>(user?.preferences.defaultGiftNote || '');
  const [focusedIsoDate, setFocusedIsoDate] = useState<string | null>(null);
  const [occasionOverride, setOccasionOverride] = useState<string | null>(null);
  const [recommendations, setRecommendations] = useState<FestivalRecommendationBundle | null>(null);

  // Sync state whenever a new scheduler target opens
  const [lastTargetKey, setLastTargetKey] = useState<string>('');
  const currentTargetKey = schedulerTarget
    ? `${schedulerTarget.product.productId}-${schedulerTarget.existingCartItem?.id ?? 'new'}`
    : '';

  if (schedulerTarget && currentTargetKey !== lastTargetKey) {
    setLastTargetKey(currentTargetKey);
    setFocusedIsoDate(null);
    setOccasionOverride(null);

    if (schedulerTarget.existingCartItem) {
      const todayIso = new Date().toISOString().slice(0, 10);
      const validFutureDates = (schedulerTarget.existingCartItem.deliveryDates || [])
        .filter((d) => d > todayIso)
        .sort();
      const firstMonthKey = validFutureDates[0]?.slice(0, 7) || schedulerTarget.existingCartItem.monthKey;
      const foundIdx = selectableMonths.findIndex((m) => m.key === firstMonthKey);
      setActiveMonthIndex(foundIdx >= 0 ? foundIdx : 0);
      setSelectedDates(validFutureDates);
      setQuantityPerDay(schedulerTarget.existingCartItem.quantityPerDay);
      setMorningWindow(schedulerTarget.existingCartItem.morningWindow);
      setGiftNote(schedulerTarget.existingCartItem.giftNote || '');
    } else {
      setActiveMonthIndex(0);
      const firstMonthGrid = buildMonthGrid(selectableMonths[0].key, panchangamMap);
      const mwf = firstMonthGrid
        .filter(
          (c) =>
            !c.isPast &&
            c.isoDate &&
            (c.dayOfWeek === 1 || c.dayOfWeek === 3 || c.dayOfWeek === 5),
        )
        .map((c) => c.isoDate as string)
        .slice(0, 4);
      setSelectedDates(mwf);
      setQuantityPerDay(1);
      setMorningWindow(user?.preferences.morningWindow || '6:30 AM – 8:00 AM');
      setGiftNote(user?.preferences.defaultGiftNote || '');
    }
  }

  const activeMonth = selectableMonths[activeMonthIndex] || selectableMonths[0];
  const activeMonthKey = activeMonth.key;

  // Fetch contextual Panchangam flower recommendations whenever active month, focused date, or selections change
  useEffect(() => {
    if (!schedulerTarget) return;
    let mounted = true;
    void loadFestivalRecommendations({
      monthKey: activeMonthKey,
      focusedIsoDate,
      selectedDates,
      occasionOverride,
    }).then((bundle) => {
      if (mounted) {
        setRecommendations(bundle);
      }
    });
    return () => {
      mounted = false;
    };
  }, [
    schedulerTarget,
    activeMonthKey,
    focusedIsoDate,
    selectedDates,
    occasionOverride,
    loadFestivalRecommendations,
  ]);

  if (!schedulerTarget) return null;

  const { product, existingCartItem } = schedulerTarget;
  const cells = buildMonthGrid(activeMonthKey, panchangamMap);
  const monthObservances = cells.filter((c) => c.auspicious && !c.isPast);
  const monthGroups = groupDatesByMonth(selectedDates);

  // Boundary guards for 6-month arrow navigation
  const prevMonthKey = activeMonthIndex > 0 ? selectableMonths[activeMonthIndex - 1]?.key : null;
  const canGoPrev = activeMonthIndex > 0 && Boolean(prevMonthKey && !isMonthCompleted(prevMonthKey));
  const canGoNext = activeMonthIndex < selectableMonths.length - 1;

  const handlePrevMonth = () => {
    if (!canGoPrev) return;
    setActiveMonthIndex((idx) => Math.max(0, idx - 1));
    setFocusedIsoDate(null);
  };

  const handleNextMonth = () => {
    if (!canGoNext) return;
    setActiveMonthIndex((idx) => Math.min(selectableMonths.length - 1, idx + 1));
    setFocusedIsoDate(null);
  };

  // Multi-month toggle preserves all selected dates across months
  const toggleDate = (isoDate: string, hasAuspicious: boolean) => {
    setFocusedIsoDate(isoDate);
    if (hasAuspicious) {
      setOccasionOverride(null);
    }
    setSelectedDates((prev) =>
      prev.includes(isoDate) ? prev.filter((d) => d !== isoDate) : [...prev, isoDate].sort(),
    );
  };

  // Presets merge into the active month while preserving dates selected in other months
  const applyPresetToActiveMonth = (
    preset: 'daily-pooja' | 'mon-fri' | 'auspicious' | 'weekdays' | 'clear-month' | 'clear-all',
  ) => {
    if (preset === 'clear-all') {
      setSelectedDates([]);
      setFocusedIsoDate(null);
      return;
    }

    const otherMonthDates = selectedDates.filter((d) => !d.startsWith(activeMonthKey));
    if (preset === 'clear-month') {
      setSelectedDates(otherMonthDates);
      setFocusedIsoDate(null);
      return;
    }

    const available = cells.filter((c) => !c.isPast && c.isoDate);
    let monthAdditions: string[] = [];

    if (preset === 'daily-pooja') {
      monthAdditions = available.map((c) => c.isoDate as string);
    } else if (preset === 'mon-fri') {
      monthAdditions = available
        .filter((c) => c.dayOfWeek === 1 || c.dayOfWeek === 5)
        .map((c) => c.isoDate as string);
    } else if (preset === 'auspicious') {
      monthAdditions = available
        .filter((c) => Boolean(c.auspicious))
        .map((c) => c.isoDate as string);
      if (monthAdditions.length > 0) {
        setFocusedIsoDate(monthAdditions[0]);
        setOccasionOverride(null);
      }
    } else if (preset === 'weekdays') {
      monthAdditions = available
        .filter((c) => c.dayOfWeek >= 1 && c.dayOfWeek <= 5)
        .map((c) => c.isoDate as string);
    }

    setSelectedDates([...new Set([...otherMonthDates, ...monthAdditions])].sort());
  };

  const focusedEntry = focusedIsoDate ? panchangamMap[focusedIsoDate] || null : null;
  const activeMonthSelectedCount = selectedDates.filter((d) =>
    d.startsWith(activeMonthKey),
  ).length;

  const deliveryCount = selectedDates.length;
  const totalUnits = deliveryCount * quantityPerDay;
  const rawTotal = totalUnits * product.pricePerDelivery;
  const discountRate = totalUnits >= 20 ? 0.18 : totalUnits >= 10 ? 0.1 : 0;
  const finalTotal = rawTotal * (1 - discountRate);

  const handleSave = () => {
    if (selectedDates.length === 0) return;
    saveScheduledItem({
      productId: product.productId,
      existingItemId: existingCartItem?.id,
      monthKey: selectedDates[0].slice(0, 7),
      deliveryDates: selectedDates,
      quantityPerDay,
      morningWindow,
      giftNote: giftNote.trim(),
    });
  };

  const handleAdjustSuggestion = (suggestedProduct: Product, delta: number) => {
    adjustSuggestedFlower({
      product: suggestedProduct,
      delta,
      targetDates: selectedDates,
      morningWindow,
      giftNote: giftNote.trim(),
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-plum-ink/45 backdrop-blur-xs p-3 sm:p-4 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="scheduler-modal-title"
    >
      <div className="relative w-full max-w-5xl bg-rice-paper border border-rice-border rounded-2xl shadow-xl overflow-hidden my-auto">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-rice-border bg-rice-canvas">
          <div className="flex items-center gap-3 min-w-0">
            <Calendar className="w-5 h-5 text-plum-deep shrink-0" aria-hidden="true" />
            <div className="min-w-0">
              <h2
                id="scheduler-modal-title"
                className="text-xl sm:text-2xl font-display font-semibold text-plum-ink truncate"
              >
                Schedule Morning Deliveries — {product.name}
              </h2>
            </div>
          </div>
          <button
            type="button"
            onClick={closeScheduler}
            className="w-10 h-10 flex items-center justify-center rounded-lg text-plum-muted hover:text-plum-ink hover:bg-rice-bran transition-colors"
            aria-label="Close scheduler"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Left column: 6-Month Arrow Navigation, Panchangam Grid & Gentle Corner Suggestion Card */}
          <div className="lg:col-span-7 p-5 sm:p-6 border-b lg:border-b-0 lg:border-r border-rice-border flex flex-col justify-between">
            <div>
              {/* Arrow-Based 6-Month Rolling Navigation + Presets */}
              <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handlePrevMonth}
                    disabled={!canGoPrev}
                    aria-label="Previous month"
                    className="w-9 h-9 rounded-lg border border-rice-border bg-rice-canvas flex items-center justify-center text-plum-ink hover:border-plum-deep hover:text-plum-deep disabled:opacity-35 disabled:cursor-not-allowed transition-colors"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>

                  <div className="min-w-[165px] text-center">
                    <p className="text-lg font-display font-semibold text-plum-ink leading-tight">
                      {activeMonth.label}
                    </p>
                    <p className="text-[11px] text-plum-muted tabular-nums">
                      Month {activeMonthIndex + 1} of {selectableMonths.length}
                      {activeMonthSelectedCount > 0
                        ? ` · ${activeMonthSelectedCount} selected`
                        : ''}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={handleNextMonth}
                    disabled={!canGoNext}
                    aria-label="Next month"
                    className="w-9 h-9 rounded-lg border border-rice-border bg-rice-canvas flex items-center justify-center text-plum-ink hover:border-plum-deep hover:text-plum-deep disabled:opacity-35 disabled:cursor-not-allowed transition-colors"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>

                <div className="flex flex-wrap items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => applyPresetToActiveMonth('daily-pooja')}
                    className="px-2.5 py-1.5 text-xs font-medium rounded-md bg-rice-bran text-plum-ink hover:bg-lavender-tint hover:text-plum-deep transition-colors whitespace-nowrap"
                  >
                    Daily Pooja
                  </button>
                  <button
                    type="button"
                    onClick={() => applyPresetToActiveMonth('mon-fri')}
                    className="px-2.5 py-1.5 text-xs font-medium rounded-md bg-rice-bran text-plum-ink hover:bg-lavender-tint hover:text-plum-deep transition-colors whitespace-nowrap"
                  >
                    Mon & Fri
                  </button>
                  <button
                    type="button"
                    onClick={() => applyPresetToActiveMonth('auspicious')}
                    className="px-2.5 py-1.5 text-xs font-medium rounded-md bg-brass-tint text-brass-warm border border-brass-warm/30 hover:bg-lavender-tint hover:text-plum-deep transition-colors whitespace-nowrap"
                  >
                    Festivals & Ekadashi
                  </button>
                  <button
                    type="button"
                    onClick={() => applyPresetToActiveMonth('weekdays')}
                    className="px-2.5 py-1.5 text-xs font-medium rounded-md bg-rice-bran text-plum-ink hover:bg-lavender-tint hover:text-plum-deep transition-colors whitespace-nowrap"
                  >
                    Office Weekdays
                  </button>
                  {monthGroups.length > 1 ? (
                    <button
                      type="button"
                      onClick={() => applyPresetToActiveMonth('clear-month')}
                      className="px-2 py-1.5 text-xs font-medium rounded-md text-plum-muted hover:text-plum-ink transition-colors whitespace-nowrap"
                    >
                      Clear Month
                    </button>
                  ) : null}
                  <button
                    type="button"
                    onClick={() => applyPresetToActiveMonth('clear-all')}
                    className="px-2 py-1.5 text-xs font-medium rounded-md text-plum-muted hover:text-plum-ink transition-colors whitespace-nowrap"
                  >
                    {monthGroups.length > 1 ? 'Clear All' : 'Clear'}
                  </button>
                </div>
              </div>

              {/* Weekday Header */}
              <div className="grid grid-cols-7 gap-1.5 mb-1.5 text-center">
                {WEEKDAY_LABELS.map((day) => (
                  <div key={day} className="text-xs font-medium text-plum-muted py-1">
                    {day}
                  </div>
                ))}
              </div>

              {/* Airy Calendar Grid with Color-Coded Panchangam Dot Indicators */}
              <div className="grid grid-cols-7 gap-1.5">
                {cells.map((cell, idx) => {
                  if (!cell.isoDate || !cell.dayNumber) {
                    return <div key={`empty-${idx}`} className="h-11" />;
                  }
                  const isSelected = selectedDates.includes(cell.isoDate);
                  const auspicious = cell.auspicious;
                  return (
                    <button
                      key={cell.isoDate}
                      type="button"
                      disabled={cell.isPast}
                      title={
                        auspicious
                          ? `${auspicious.label} (${auspicious.masam})`
                          : undefined
                      }
                      onMouseEnter={() => {
                        if (auspicious && !cell.isPast) {
                          setFocusedIsoDate(cell.isoDate);
                        }
                      }}
                      onClick={() =>
                        toggleDate(cell.isoDate as string, Boolean(auspicious))
                      }
                      aria-pressed={isSelected}
                      aria-label={`${formatShortDate(cell.isoDate)}${
                        auspicious ? ` — ${auspicious.label}` : ''
                      }`}
                      className={`relative h-11 rounded-lg text-sm font-medium tabular-nums transition-colors flex flex-col items-center justify-center ${
                        cell.isPast
                          ? 'text-plum-muted/30 bg-transparent cursor-not-allowed'
                          : isSelected
                            ? 'bg-plum-deep text-white shadow-xs'
                            : auspicious
                              ? 'bg-brass-tint/70 border border-brass-warm/40 text-plum-ink hover:border-plum-deep'
                              : 'bg-rice-canvas border border-rice-border text-plum-ink hover:border-lavender-soft hover:bg-lavender-tint'
                      }`}
                    >
                      <span>{cell.dayNumber}</span>
                      {auspicious && (
                        <span className="flex items-center gap-0.5 mt-0.5" aria-hidden="true">
                          <span
                            className={`w-1.5 h-1.5 rounded-full ${getDotStyleForKind(
                              auspicious,
                              isSelected,
                            )}`}
                          />
                          {auspicious.isKarthikaMasam && auspicious.kind !== 'karthika' && (
                            <span
                              className={`w-1.5 h-1.5 rounded-full ${
                                isSelected ? 'bg-brass-tint' : 'bg-lavender-soft'
                              }`}
                            />
                          )}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Clean Tooltip / Selected-Date Panchangam Summary Bar & Accessible Legend */}
              <div className="mt-3.5 space-y-2.5">
                {focusedEntry ? (
                  <div className="px-3 py-2 rounded-lg bg-brass-tint/85 border border-brass-warm/30 text-xs text-plum-ink flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <Sparkles className="w-3.5 h-3.5 text-brass-warm shrink-0" aria-hidden="true" />
                      <span className="font-semibold">
                        {formatShortDate(focusedEntry.isoDate)} — {focusedEntry.label}
                      </span>
                    </div>
                    <span className="text-[11px] text-plum-muted">{focusedEntry.masam}</span>
                  </div>
                ) : monthObservances.length > 0 ? (
                  <div className="px-3 py-2 rounded-lg bg-rice-canvas border border-rice-border text-[11px] text-plum-muted">
                    <span className="font-semibold text-plum-ink">This month: </span>
                    {monthObservances
                      .slice(0, 3)
                      .map((c) => `${formatShortDate(c.isoDate!)} (${c.auspicious!.shortTitle})`)
                      .join(' · ')}
                  </div>
                ) : null}

                {/* Color + Text Legend */}
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[11px] text-plum-muted">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-plum-deep inline-block" />
                    <span>Ekadashi</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-brass-warm inline-block" />
                    <span>Purnima</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full border-[1.5px] border-plum-ink bg-rice-paper inline-block" />
                    <span>Amavasya</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-amber-600 inline-block" />
                    <span>Festival</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-lavender-soft inline-block" />
                    <span>Karthika Masam</span>
                  </span>
                </div>
              </div>
            </div>

            {/* Gentle Corner Contextual Suggestion Card */}
            <ContextualSuggestionCard
              bundle={recommendations}
              cartItems={cartItems}
              occasionOverride={occasionOverride}
              onToggleKarthikaPreview={() =>
                setOccasionOverride((prev) =>
                  prev === 'karthika-masam' ? null : 'karthika-masam',
                )
              }
              onAdjustProduct={handleAdjustSuggestion}
              activeDatesCount={selectedDates.length}
            />
          </div>

          {/* Right column: Product info, Window, Multi-Month Summary & Save CTA */}
          <div className="lg:col-span-5 p-5 sm:p-6 flex flex-col justify-between bg-rice-canvas">
            <div className="space-y-5">
              <div className="flex items-center gap-4">
                <div className="w-20 h-16 rounded-lg overflow-hidden border border-rice-border shrink-0">
                  <ProductMedia product={product} />
                </div>
                <div className="min-w-0">
                  <p className="text-xs text-plum-muted">{product.stemCountLabel}</p>
                  <p className="text-base font-semibold text-plum-ink truncate">{product.name}</p>
                  <p className="text-sm font-medium text-plum-deep tabular-nums">
                    {formatCurrency(product.pricePerDelivery)} / morning
                  </p>
                </div>
              </div>

              {/* Multi-Month Active Selection Breakdown */}
              {monthGroups.length > 0 && (
                <div className="px-3.5 py-2.5 rounded-xl bg-rice-paper border border-rice-border text-xs space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-plum-ink">
                      Selected Dates ({deliveryCount}{' '}
                      {deliveryCount === 1 ? 'morning' : 'mornings'})
                    </span>
                    {monthGroups.length > 1 && (
                      <span className="text-plum-deep font-medium tabular-nums">
                        Across {monthGroups.length} months
                      </span>
                    )}
                  </div>
                  <p className="text-plum-muted tabular-nums">
                    {monthGroups.map((g) => `${g.shortMonth} (${g.count})`).join(' · ')}
                  </p>
                </div>
              )}

              {/* Morning Window */}
              <div>
                <span className="flex items-center gap-1.5 text-xs font-medium text-plum-muted mb-2">
                  <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                  Morning Arrival Window
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {MORNING_WINDOWS.map((win) => (
                    <button
                      key={win}
                      type="button"
                      onClick={() => setMorningWindow(win)}
                      className={`px-3 py-2.5 rounded-lg text-xs font-medium border transition-colors text-left flex items-center justify-between ${
                        morningWindow === win
                          ? 'border-plum-deep bg-lavender-tint text-plum-deep'
                          : 'border-rice-border bg-rice-paper text-plum-ink hover:border-lavender-soft'
                      }`}
                    >
                      <span className="whitespace-nowrap">{win}</span>
                      {morningWindow === win && <Check className="w-3.5 h-3.5 shrink-0" />}
                    </button>
                  ))}
                </div>
              </div>

              {/* Quantity per morning */}
              <div className="flex items-center justify-between py-2 border-y border-rice-border">
                <div>
                  <p className="text-sm font-medium text-plum-ink">Sets per morning</p>
                  <p className="text-xs text-plum-muted">Order multiple for altars or tables</p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setQuantityPerDay((q) => Math.max(1, q - 1))}
                    className="w-9 h-9 rounded-lg border border-rice-border bg-rice-paper flex items-center justify-center text-plum-ink hover:bg-rice-bran"
                    aria-label="Decrease daily quantity"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="w-7 text-center text-sm font-semibold tabular-nums">
                    {quantityPerDay}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantityPerDay((q) => Math.min(10, q + 1))}
                    className="w-9 h-9 rounded-lg border border-rice-border bg-rice-paper flex items-center justify-center text-plum-ink hover:bg-rice-bran"
                    aria-label="Increase daily quantity"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Pooja & Office Note Presets + Custom Note */}
              <div className="space-y-2">
                <label
                  htmlFor="schedule-gift-note"
                  className="block text-xs font-medium text-plum-muted"
                >
                  Pooja / Office Morning Note (included on a handmade cotton card)
                </label>
                <div className="flex flex-wrap gap-1.5">
                  {NOTE_PRESETS.map((presetText) => (
                    <button
                      key={presetText}
                      type="button"
                      onClick={() => setGiftNote(presetText)}
                      className={`px-2 py-1 rounded-md text-[11px] border transition-colors ${
                        giftNote === presetText
                          ? 'bg-lavender-tint border-plum-deep text-plum-deep font-medium'
                          : 'bg-rice-paper border-rice-border text-plum-muted hover:text-plum-ink'
                      }`}
                    >
                      {presetText}
                    </button>
                  ))}
                </div>
                <input
                  id="schedule-gift-note"
                  type="text"
                  maxLength={90}
                  value={giftNote}
                  onChange={(e) => setGiftNote(e.target.value)}
                  placeholder="e.g., Shubhaarambh — fresh blooms for a bright morning"
                  className="w-full px-3 py-2 text-sm bg-rice-paper border border-rice-border rounded-lg text-plum-ink placeholder:text-plum-muted/60"
                />
              </div>
            </div>

            {/* Pricing Breakdown + Save CTA */}
            <div className="mt-6 pt-4 border-t border-rice-border space-y-3">
              <div className="space-y-1 text-sm">
                <div className="flex justify-between text-plum-muted">
                  <span>Selected mornings</span>
                  <span className="tabular-nums font-medium text-plum-ink">
                    {deliveryCount} {deliveryCount === 1 ? 'morning' : 'mornings'}
                  </span>
                </div>
                {discountRate > 0 && (
                  <div className="flex justify-between text-plum-deep font-medium">
                    <span>
                      {discountRate === 0.18
                        ? 'Full-month tier (18% off)'
                        : '10+ mornings tier (10% off)'}
                    </span>
                    <span className="tabular-nums">
                      -{formatCurrency(rawTotal - finalTotal)}
                    </span>
                  </div>
                )}
                <div className="flex justify-between text-base font-semibold text-plum-ink pt-1">
                  <span>Schedule Subtotal</span>
                  <span className="tabular-nums">{formatCurrency(finalTotal)}</span>
                </div>
              </div>

              <button
                type="button"
                disabled={deliveryCount === 0}
                onClick={handleSave}
                className="w-full py-3 px-4 rounded-xl bg-plum-deep text-white text-sm font-semibold hover:bg-plum-hover disabled:opacity-45 disabled:cursor-not-allowed transition-colors whitespace-nowrap"
              >
                {deliveryCount === 0
                  ? 'Select at least 1 morning'
                  : existingCartItem
                    ? `Update Schedule (${deliveryCount} mornings)`
                    : `Save Schedule to Bag (${deliveryCount} mornings)`}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

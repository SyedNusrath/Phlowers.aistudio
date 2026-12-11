import { PanchangamEntry, ScheduledCartItem } from '../types/florist';

/**
 * Generates the rolling 6-month selectable window starting from the current active month (YYYY-MM).
 */
export function getSelectableMonths(): Array<{ key: string; label: string; shortLabel: string }> {
  const now = new Date();
  const months: Array<{ key: string; label: string; shortLabel: string }> = [];
  for (let offset = 0; offset < 6; offset += 1) {
    const d = new Date(now.getFullYear(), now.getMonth() + offset, 1);
    const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
    const label = d.toLocaleDateString('en-IN', { month: 'long', year: 'numeric' });
    const shortLabel = d.toLocaleDateString('en-IN', { month: 'short', year: '2-digit' });
    months.push({ key, label, shortLabel });
  }
  return months;
}

export function getCurrentMonthKey(): string {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
}

export function isMonthCompleted(monthKey: string): boolean {
  return monthKey < getCurrentMonthKey();
}

export function formatMonthLabel(monthKey: string): string {
  const [yearStr, monthStr] = monthKey.split('-');
  const year = Number(yearStr);
  const monthIndex = Number(monthStr) - 1;
  if (!year || Number.isNaN(monthIndex)) return monthKey;
  return new Date(year, monthIndex, 1).toLocaleDateString('en-IN', {
    month: 'long',
    year: 'numeric',
  });
}

export function formatShortMonthLabel(monthKey: string): string {
  const [yearStr, monthStr] = monthKey.split('-');
  const year = Number(yearStr);
  const monthIndex = Number(monthStr) - 1;
  if (!year || Number.isNaN(monthIndex)) return monthKey;
  return new Date(year, monthIndex, 1).toLocaleDateString('en-IN', {
    month: 'short',
    year: 'numeric',
  });
}

export function formatShortDate(isoDate: string): string {
  const [y, m, d] = isoDate.split('-').map(Number);
  if (!y || !m || !d) return isoDate;
  return new Date(y, m - 1, d).toLocaleDateString('en-IN', {
    month: 'short',
    day: 'numeric',
  });
}

export interface MonthGroupSummary {
  monthKey: string;
  label: string;
  shortMonth: string;
  count: number;
  dates: string[];
}

export function groupDatesByMonth(deliveryDates: string[]): MonthGroupSummary[] {
  const sorted = [...new Set(deliveryDates)].sort();
  const map = new Map<string, string[]>();
  for (const iso of sorted) {
    const mk = iso.slice(0, 7);
    const arr = map.get(mk) || [];
    arr.push(iso);
    map.set(mk, arr);
  }
  return Array.from(map.entries()).map(([monthKey, dates]) => {
    const [y, m] = monthKey.split('-').map(Number);
    const shortMonth =
      y && m
        ? new Date(y, m - 1, 1).toLocaleDateString('en-IN', { month: 'short' })
        : monthKey;
    return {
      monthKey,
      label: formatMonthLabel(monthKey),
      shortMonth,
      count: dates.length,
      dates,
    };
  });
}

export function formatScheduleMonthSpan(deliveryDates: string[]): string {
  const groups = groupDatesByMonth(deliveryDates);
  if (groups.length === 0) return 'No dates selected';
  if (groups.length === 1) return groups[0].label;
  return `${formatShortMonthLabel(groups[0].monthKey)} – ${formatShortMonthLabel(
    groups[groups.length - 1].monthKey,
  )}`;
}

export interface CalendarCell {
  isoDate: string | null;
  dayNumber: number | null;
  isPast: boolean;
  dayOfWeek: number; // 0 = Sun, 6 = Sat
  auspicious: PanchangamEntry | null;
}

/**
 * Builds padded 7-column calendar cells for a given YYYY-MM string,
 * disabling past/completed dates and annotating with Panchangam observances.
 */
export function buildMonthGrid(
  monthKey: string,
  panchangamMap: Record<string, PanchangamEntry> = {},
): CalendarCell[] {
  const [yearStr, monthStr] = monthKey.split('-');
  const year = Number(yearStr);
  const monthIndex = Number(monthStr) - 1;
  const firstDay = new Date(year, monthIndex, 1);
  const daysInMonth = new Date(year, monthIndex + 1, 0).getDate();
  const startWeekday = firstDay.getDay();

  const today = new Date();
  const todayMidnight = new Date(today.getFullYear(), today.getMonth(), today.getDate()).getTime();

  const cells: CalendarCell[] = [];
  for (let i = 0; i < startWeekday; i += 1) {
    cells.push({ isoDate: null, dayNumber: null, isPast: true, dayOfWeek: i, auspicious: null });
  }

  for (let day = 1; day <= daysInMonth; day += 1) {
    const cellDate = new Date(year, monthIndex, day);
    const isoDate = `${year}-${String(monthIndex + 1).padStart(2, '0')}-${String(day).padStart(
      2,
      '0',
    )}`;
    const isPast = cellDate.getTime() <= todayMidnight;
    cells.push({
      isoDate,
      dayNumber: day,
      isPast,
      dayOfWeek: cellDate.getDay(),
      auspicious: panchangamMap[isoDate] || null,
    });
  }

  return cells;
}

/**
 * Returns default preset dates for quick "Add to Cart" action:
 * upcoming Mon/Wed/Fri dates within the 6-month rolling window.
 */
export function getDefaultQuickDates(): { monthKey: string; dates: string[] } {
  const months = getSelectableMonths();
  for (const m of months) {
    const cells = buildMonthGrid(m.key);
    const availableMwf = cells
      .filter((c) => !c.isPast && c.isoDate && (c.dayOfWeek === 1 || c.dayOfWeek === 3 || c.dayOfWeek === 5))
      .map((c) => c.isoDate as string);
    if (availableMwf.length >= 3) {
      return { monthKey: m.key, dates: availableMwf.slice(0, 4) };
    }
    const anyAvailable = cells
      .filter((c) => !c.isPast && c.isoDate)
      .map((c) => c.isoDate as string);
    if (anyAvailable.length > 0) {
      return { monthKey: m.key, dates: anyAvailable.slice(0, 4) };
    }
  }
  return { monthKey: months[1]?.key || months[0].key, dates: [] };
}

/**
 * Computes total scheduled mornings, subtotal, multi-day cadence discount, and final total.
 * 10–19 scheduled mornings -> 10% off
 * 20+ scheduled mornings -> 18% off
 */
export function calculateCartPricing(
  items: ScheduledCartItem[],
  priceLookup: (productId: string) => number,
) {
  let totalMornings = 0;
  let subtotal = 0;

  for (const item of items) {
    const unitPrice = priceLookup(item.productId);
    const mornings = item.deliveryDates.length;
    totalMornings += mornings * item.quantityPerDay;
    subtotal += unitPrice * item.quantityPerDay * mornings;
  }

  let discountRate = 0;
  let discountLabel = '';
  if (totalMornings >= 20) {
    discountRate = 0.18;
    discountLabel = '20+ Mornings Full-Month Rate (18% off)';
  } else if (totalMornings >= 10) {
    discountRate = 0.1;
    discountLabel = '10+ Mornings Studio Cadence (10% off)';
  }

  const bundleDiscount = Math.round(subtotal * discountRate * 100) / 100;
  const total = Math.max(0, Math.round((subtotal - bundleDiscount) * 100) / 100);

  return {
    totalMornings,
    subtotal,
    bundleDiscount,
    discountRate,
    discountLabel,
    total,
  };
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: amount % 1 === 0 ? 0 : 2,
    maximumFractionDigits: 2,
  }).format(amount);
}

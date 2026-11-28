const CURRENCY_LABELS: Record<string, string> = {
  YER: "ري",
};

const NUMBER_FORMATTER = new Intl.NumberFormat("en-US");

const DATE_FORMATTER = new Intl.DateTimeFormat("ar-EG-u-nu-latn", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

const TIME_FORMATTER = new Intl.DateTimeFormat("ar-EG-u-nu-latn", {
  hour: "2-digit",
  minute: "2-digit",
  hour12: true,
  timeZone: "UTC",
});

const TODAY_FORMATTER = new Intl.DateTimeFormat("en-CA", {
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
  timeZone: "Asia/Aden",
});

const WALL_CLOCK_PATTERN = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})/;

/**
 * Builds a UTC date from the timestamp's own wall-clock parts.
 * This keeps the source offset intact instead of converting to the viewer's timezone.
 */
function getWallClockDate(isoDate: string): Date | null {
  const match = WALL_CLOCK_PATTERN.exec(isoDate);

  if (!match) {
    const fallback = new Date(isoDate);
    return Number.isNaN(fallback.getTime()) ? null : fallback;
  }

  const [, year, month, day, hour, minute] = match;

  return new Date(
    Date.UTC(
      Number(year),
      Number(month) - 1,
      Number(day),
      Number(hour),
      Number(minute),
    ),
  );
}

function getTodayKey(now: Date): string {
  const parts = TODAY_FORMATTER.formatToParts(now);
  const year = parts.find((part) => part.type === "year")?.value ?? "";
  const month = parts.find((part) => part.type === "month")?.value ?? "";
  const day = parts.find((part) => part.type === "day")?.value ?? "";

  return `${year}-${month}-${day}`;
}

export function formatOrderId(id: string): string {
  return `#${id}`;
}

export function formatAmount(total: number): string {
  return NUMBER_FORMATTER.format(total);
}

export function getCurrencyLabel(currency: string): string {
  return CURRENCY_LABELS[currency] ?? currency;
}

export function formatOrderDate(isoDate: string): string {
  const date = getWallClockDate(isoDate);
  return date ? DATE_FORMATTER.format(date) : isoDate;
}

export function isToday(isoDate: string, now: Date = new Date()): boolean {
  const date = getWallClockDate(isoDate);
  if (!date) return false;

  return date.toISOString().slice(0, 10) === getTodayKey(now);
}

export function formatOrderDateTime(
  isoDate: string,
  now: Date = new Date(),
): string {
  const date = getWallClockDate(isoDate);
  if (!date) return isoDate;

  if (!isToday(isoDate, now)) {
    return DATE_FORMATTER.format(date);
  }

  return `اليوم، ${TIME_FORMATTER.format(date)}`;
}

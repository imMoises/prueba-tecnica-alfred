export function formatAirportLocalDateTime(timezone: string | null, locale = "es-ES"): string {
  const now = new Date();
  return new Intl.DateTimeFormat(locale, {
    day: "numeric",
    month: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
    timeZone: timezone || undefined,
  }).format(now);
}
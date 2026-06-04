// Small formatting helpers shared across components.

import type { City } from "../types";

export type TempUnit = "C" | "F";

/** Convert a Celsius value to the chosen unit, rounded. */
export function toUnit(celsius: number, unit: TempUnit): number {
  return unit === "F" ? Math.round((celsius * 9) / 5 + 32) : Math.round(celsius);
}

/** e.g. tempLabel(24, "F") -> "75°F"; tempLabel(24, "C", false) -> "24°" */
export function tempLabel(
  celsius: number,
  unit: TempUnit,
  withUnit = true
): string {
  return `${toUnit(celsius, unit)}°${withUnit ? unit : ""}`;
}

/** "Tokyo, Japan" or "Springfield, Illinois, United States" */
export function cityLabel(city: City): string {
  return [city.name, city.admin1, city.country].filter(Boolean).join(", ");
}

/** Short flag emoji from an ISO-3166 alpha-2 country code. */
export function flagEmoji(countryCode: string): string {
  if (!countryCode || countryCode.length !== 2) return "📍";
  const base = 0x1f1e6;
  const cc = countryCode.toUpperCase();
  return String.fromCodePoint(
    base + (cc.charCodeAt(0) - 65),
    base + (cc.charCodeAt(1) - 65)
  );
}

/** "May 31 – Jun 7, 2026 · 8 days" */
export function tripDateLabel(startISO: string, endISO: string): string {
  const start = new Date(startISO + "T00:00:00");
  const end = new Date(endISO + "T00:00:00");
  const opts: Intl.DateTimeFormatOptions = { month: "short", day: "numeric" };
  const days = Math.round((end.getTime() - start.getTime()) / 86_400_000) + 1;
  const startStr = start.toLocaleDateString("en-US", opts);
  const endStr = end.toLocaleDateString("en-US", { ...opts, year: "numeric" });
  return `${startStr} – ${endStr} · ${days} day${days === 1 ? "" : "s"}`;
}

/** Weekday + short date, e.g. "Sun · May 31". */
export function dayLabel(iso: string): string {
  const d = new Date(iso + "T00:00:00");
  return `${d.toLocaleDateString("en-US", {
    weekday: "short",
  })} · ${d.toLocaleDateString("en-US", { month: "short", day: "numeric" })}`;
}

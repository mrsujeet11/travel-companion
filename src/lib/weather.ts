// Weather lookup via the free Open-Meteo APIs (no API key required).
//  - Trips ending within the forecast horizon (~16 days) -> live forecast.
//  - Trips further out -> "typical" seasonal estimate built from last year's
//    archived weather for the same calendar dates.
// Docs: https://open-meteo.com/en/docs  &  /en/docs/historical-weather-api

import type { City, DayWeather, WeatherResult } from "../types";
import { describeWeatherCode } from "./weatherCodes";

const FORECAST_ENDPOINT = "https://api.open-meteo.com/v1/forecast";
const ARCHIVE_ENDPOINT = "https://archive-api.open-meteo.com/v1/archive";
const FORECAST_HORIZON_DAYS = 16;

const DAILY_FORECAST =
  "weather_code,temperature_2m_max,temperature_2m_min,precipitation_sum,precipitation_probability_max";
const DAILY_ARCHIVE =
  "weather_code,temperature_2m_max,temperature_2m_min,precipitation_sum";

interface DailyApi {
  time: string[];
  weather_code: number[];
  temperature_2m_max: number[];
  temperature_2m_min: number[];
  precipitation_sum: number[];
  precipitation_probability_max?: (number | null)[];
}

function daysBetween(from: Date, to: Date): number {
  const ms = to.getTime() - from.getTime();
  return Math.round(ms / 86_400_000);
}

function shiftYear(iso: string, delta: number): string {
  const [y, m, d] = iso.split("-").map(Number);
  return `${y + delta}-${String(m).padStart(2, "0")}-${String(d).padStart(
    2,
    "0"
  )}`;
}

function round(n: number): number {
  return Math.round(n);
}

function toDays(api: DailyApi): DayWeather[] {
  return api.time.map((date, i) => ({
    date,
    weatherCode: api.weather_code[i],
    tempMax: round(api.temperature_2m_max[i]),
    tempMin: round(api.temperature_2m_min[i]),
    precipMm: api.precipitation_sum[i] ?? 0,
    precipProb: api.precipitation_probability_max?.[i] ?? null,
  }));
}

function buildSummary(
  days: DayWeather[],
  avgHigh: number,
  mode: "forecast" | "seasonal"
): string {
  if (days.length === 0) return "No weather data available for these dates.";

  const wetDays = days.filter((d) => d.precipMm >= 1).length;
  const codes = days.map((d) => describeWeatherCode(d.weatherCode).label);
  const mostCommon = codes
    .sort(
      (a, b) =>
        codes.filter((c) => c === b).length -
        codes.filter((c) => c === a).length
    )[0];

  const tempWord =
    avgHigh >= 28
      ? "hot"
      : avgHigh >= 20
      ? "mild and pleasant"
      : avgHigh >= 10
      ? "cool"
      : "cold";

  const rain =
    wetDays === 0
      ? "Little to no rain expected."
      : wetDays >= days.length / 2
      ? "Frequent rain — bring an umbrella and waterproof layer."
      : `Rain likely on ${wetDays} of ${days.length} days — pack a compact umbrella.`;

  const prefix =
    mode === "seasonal"
      ? "Based on typical weather for these dates (last year's records): "
      : "";

  return `${prefix}Expect ${tempWord} conditions, mostly ${mostCommon.toLowerCase()}. ${rain}`;
}

function summarize(
  days: DayWeather[],
  mode: "forecast" | "seasonal"
): WeatherResult {
  const avgHigh =
    days.length === 0
      ? 0
      : round(days.reduce((s, d) => s + d.tempMax, 0) / days.length);
  const avgLow =
    days.length === 0
      ? 0
      : round(days.reduce((s, d) => s + d.tempMin, 0) / days.length);

  return {
    mode,
    days,
    avgHigh,
    avgLow,
    summary: buildSummary(days, avgHigh, mode),
  };
}

/**
 * Fetch weather for a city over the given (inclusive) date range.
 * `today` is injectable for testability; defaults to now.
 */
export async function getWeather(
  city: City,
  startDate: string,
  endDate: string,
  today: Date = new Date()
): Promise<WeatherResult> {
  const end = new Date(endDate + "T00:00:00");
  const t0 = new Date(today.toISOString().slice(0, 10) + "T00:00:00");

  const useForecast = daysBetween(t0, end) <= FORECAST_HORIZON_DAYS;
  const coords = `latitude=${city.latitude}&longitude=${city.longitude}`;

  if (useForecast) {
    const url = `${FORECAST_ENDPOINT}?${coords}&daily=${DAILY_FORECAST}&timezone=auto&start_date=${startDate}&end_date=${endDate}`;
    const res = await fetch(url);
    if (!res.ok) throw new Error(`Weather lookup failed (${res.status})`);
    const data: { daily: DailyApi } = await res.json();
    return summarize(toDays(data.daily), "forecast");
  }

  // Seasonal estimate: same calendar dates, previous year, from the archive.
  const histStart = shiftYear(startDate, -1);
  const histEnd = shiftYear(endDate, -1);
  const url = `${ARCHIVE_ENDPOINT}?${coords}&daily=${DAILY_ARCHIVE}&timezone=auto&start_date=${histStart}&end_date=${histEnd}`;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Seasonal lookup failed (${res.status})`);
  const data: { daily: DailyApi } = await res.json();

  // Re-label the historical dates back to the user's actual trip dates.
  const days = toDays(data.daily).map((d) => ({
    ...d,
    date: shiftYear(d.date, 1),
  }));
  return summarize(days, "seasonal");
}

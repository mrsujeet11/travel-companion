import { useEffect, useState } from "react";
import type { Trip, WeatherResult } from "../types";
import type { TempUnit } from "../lib/format";
import { getWeather } from "../lib/weather";
import { getCityPhoto } from "../lib/photo";
import { getEmergencyInfo } from "../data/emergency";
import { getCityContent } from "../data/cityContent";
import HeroBanner from "./HeroBanner";
import Tabs, { type TabDef } from "./Tabs";
import WeatherTab from "./tabs/WeatherTab";
import EmergencyTab from "./tabs/EmergencyTab";
import ListTab from "./tabs/ListTab";

const TABS: TabDef[] = [
  { key: "weather", icon: "☀️", label: "Weather" },
  { key: "places", icon: "📍", label: "Places" },
  { key: "pack", icon: "🧳", label: "Pack" },
  { key: "avoid", icon: "⚠️", label: "Avoid" },
  { key: "emergency", icon: "🚨", label: "Emergency" },
  { key: "tips", icon: "💡", label: "Tips" },
];

interface Props {
  trip: Trip;
  onBack: () => void;
  unit: TempUnit;
  onUnitChange: (unit: TempUnit) => void;
}

export default function Briefing({ trip, onBack, unit, onUnitChange }: Props) {
  const { city, startDate, endDate } = trip;
  const [active, setActive] = useState("weather");

  const [weather, setWeather] = useState<WeatherResult | null>(null);
  const [weatherLoading, setWeatherLoading] = useState(true);
  const [weatherError, setWeatherError] = useState<string | null>(null);
  const [photo, setPhoto] = useState<string | null>(null);

  const content = getCityContent(city.name, city.countryCode);
  const emergency = getEmergencyInfo(city.countryCode);

  // Briefing remounts on every new trip, so weather state starts fresh
  // (loading=true, error=null). The effect just kicks off the fetches.
  useEffect(() => {
    let cancelled = false;
    getWeather(city, startDate, endDate)
      .then((w) => !cancelled && setWeather(w))
      .catch(
        () =>
          !cancelled &&
          setWeatherError("Couldn't load the weather for these dates.")
      )
      .finally(() => !cancelled && setWeatherLoading(false));

    getCityPhoto(city)
      .then((url) => !cancelled && setPhoto(url))
      .catch(() => !cancelled && setPhoto(null));

    return () => {
      cancelled = true;
    };
  }, [city, startDate, endDate]);

  return (
    <div className="flex min-h-full flex-col">
      {/* Top bar */}
      <div className="border-b border-slate-200 bg-white/80 backdrop-blur">
        <div className="mx-auto flex max-w-5xl items-center px-4 py-3 sm:px-6">
          <button
            onClick={onBack}
            className="flex items-center gap-1 rounded-full px-3 py-1.5 text-sm font-medium text-slate-600 hover:bg-slate-100"
          >
            ← New search
          </button>
          <span className="ml-auto flex items-center gap-1.5 text-sm font-semibold text-slate-700">
            🧭 TravelMate
          </span>
        </div>
      </div>

      {/* Full-width hero */}
      <HeroBanner
        city={city}
        startDate={startDate}
        endDate={endDate}
        photoUrl={photo}
        avgTemp={weather ? weather.avgHigh : null}
        unit={unit}
      />

      {/* Sticky tabs (centered content width) */}
      <Tabs tabs={TABS} active={active} onChange={setActive} />

      {/* Content */}
      <div className="mx-auto w-full max-w-3xl flex-1 px-4 py-6 sm:px-6">
        {active === "weather" && (
          <WeatherTab
            weather={weather}
            loading={weatherLoading}
            error={weatherError}
            unit={unit}
            onUnitChange={onUnitChange}
          />
        )}
        {active === "places" && (
          <ListTab
            title="Places to visit"
            icon="📍"
            items={content?.places ?? null}
            cityName={city.name}
          />
        )}
        {active === "pack" && (
          <ListTab
            title="What to pack"
            icon="🧳"
            items={content?.pack ?? null}
            cityName={city.name}
            variant="checklist"
          />
        )}
        {active === "avoid" && (
          <ListTab
            title="Areas & things to avoid"
            icon="⚠️"
            items={content?.avoid ?? null}
            cityName={city.name}
            variant="warning"
          />
        )}
        {active === "emergency" && (
          <EmergencyTab info={emergency} countryName={city.country} />
        )}
        {active === "tips" && (
          <ListTab
            title="Good to know"
            icon="💡"
            items={content?.tips ?? null}
            cityName={city.name}
          />
        )}
      </div>
    </div>
  );
}

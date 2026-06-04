import { useState } from "react";
import type { City, Trip } from "../types";
import SearchBar from "./SearchBar";

interface Props {
  onPlan: (trip: Trip) => void;
  /** today's date in ISO yyyy-mm-dd, for min-date validation */
  todayISO: string;
}

function addDays(iso: string, n: number): string {
  const d = new Date(iso + "T00:00:00");
  d.setDate(d.getDate() + n);
  return d.toISOString().slice(0, 10);
}

const FEATURES = [
  { icon: "☀️", text: "Weather for your exact travel dates" },
  { icon: "📍", text: "Landmarks & places worth visiting" },
  { icon: "🧳", text: "A packing list tailored to the trip" },
  { icon: "⚠️", text: "Areas & situations to avoid" },
  { icon: "🚨", text: "Local emergency contacts" },
  { icon: "💡", text: "Etiquette, money & transit tips" },
];

export default function TripPlanner({ onPlan, todayISO }: Props) {
  const [city, setCity] = useState<City | null>(null);
  const [startDate, setStartDate] = useState(todayISO);
  const [endDate, setEndDate] = useState(addDays(todayISO, 6));
  const [error, setError] = useState<string | null>(null);

  function submit() {
    if (!city) {
      setError("Please search and pick a city first.");
      return;
    }
    if (endDate < startDate) {
      setError("Your end date is before your start date.");
      return;
    }
    setError(null);
    onPlan({ city, startDate, endDate });
  }

  return (
    <div className="flex min-h-full flex-col lg:flex-row">
      {/* Brand / hero panel — top on mobile, left half on desktop */}
      <div className="relative flex flex-col justify-center overflow-hidden bg-linear-to-br from-slate-800 via-indigo-800 to-teal-700 px-6 py-10 text-white sm:px-10 lg:w-1/2 lg:px-16 lg:py-0">
        <div className="mx-auto w-full max-w-lg">
          <div className="text-5xl">🧭</div>
          <h1 className="mt-3 text-3xl font-bold sm:text-4xl lg:text-5xl">
            TravelMate
          </h1>
          <p className="mt-2 text-base text-white/85 sm:text-lg">
            Everything you need to know before you go — in one place.
          </p>

          {/* Feature list: hidden on small screens to keep the form front-and-center */}
          <ul className="mt-8 hidden space-y-3 sm:block">
            {FEATURES.map((f) => (
              <li key={f.text} className="flex items-center gap-3 text-white/90">
                <span className="text-xl">{f.icon}</span>
                <span>{f.text}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Form panel — bottom on mobile, right half on desktop */}
      <div className="flex flex-1 items-center justify-center px-6 py-10 sm:px-10">
        <div className="w-full max-w-md">
          <h2 className="mb-1 text-xl font-semibold text-slate-800">
            Plan your trip
          </h2>
          <p className="mb-6 text-sm text-slate-500">
            Search a destination and choose your dates.
          </p>

          <label className="mb-1 block text-xs font-medium text-slate-500">
            Destination
          </label>
          <SearchBar onSelect={setCity} selected={city} />

          <div className="mt-4 grid grid-cols-2 gap-3">
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-500">
                Start date
              </label>
              <input
                type="date"
                value={startDate}
                min={todayISO}
                onChange={(e) => {
                  setStartDate(e.target.value);
                  if (endDate < e.target.value) setEndDate(e.target.value);
                }}
                className="w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm text-slate-700 outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-500">
                End date
              </label>
              <input
                type="date"
                value={endDate}
                min={startDate}
                onChange={(e) => setEndDate(e.target.value)}
                className="w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm text-slate-700 outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100"
              />
            </div>
          </div>

          {error && <p className="mt-3 text-sm text-rose-600">{error}</p>}

          <button
            onClick={submit}
            className="mt-6 w-full rounded-full bg-indigo-500 py-3 font-semibold text-white shadow-sm transition hover:bg-indigo-600 active:scale-[0.99]"
          >
            Plan my trip →
          </button>

          <p className="mt-4 text-center text-xs text-slate-400">
            Weather & emergency info work for any city. Rich tips are curated for
            10 demo cities (Tokyo, Paris, New York, London, Rome, Barcelona,
            Dubai, Bangkok, Sydney, Singapore).
          </p>
        </div>
      </div>
    </div>
  );
}

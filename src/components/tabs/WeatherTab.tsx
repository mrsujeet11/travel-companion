import type { WeatherResult } from "../../types";
import { describeWeatherCode } from "../../lib/weatherCodes";
import { dayLabel, toUnit, tempLabel, type TempUnit } from "../../lib/format";

interface Props {
  weather: WeatherResult | null;
  loading: boolean;
  error: string | null;
  unit: TempUnit;
  onUnitChange: (u: TempUnit) => void;
}

export default function WeatherTab({
  weather,
  loading,
  error,
  unit,
  onUnitChange,
}: Props) {
  if (loading) return <SkeletonRows />;
  if (error) return <p className="text-rose-600">{error}</p>;
  if (!weather || weather.days.length === 0)
    return <p className="text-slate-500">No weather data for these dates.</p>;

  return (
    <div>
      <div className="mb-3 flex items-center justify-between gap-3">
        <h2 className="text-base font-semibold text-slate-800">
          Weather forecast
        </h2>
        <div className="flex items-center gap-2">
          {weather.mode === "seasonal" && (
            <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-[11px] font-medium text-amber-700">
              Typical / seasonal
            </span>
          )}
          <UnitToggle unit={unit} onChange={onUnitChange} />
        </div>
      </div>

      <div className="rounded-2xl border border-slate-200">
        {weather.days.map((d, i) => {
          const info = describeWeatherCode(d.weatherCode);
          return (
            <div
              key={d.date}
              className={`flex items-center justify-between px-4 py-2.5 text-sm ${
                i > 0 ? "border-t border-slate-100" : ""
              }`}
            >
              <span className="text-slate-600">{dayLabel(d.date)}</span>
              <span className="flex items-center gap-2">
                <span className="hidden text-xs text-slate-400 xs:inline">
                  {info.label}
                </span>
                <span className="text-lg">{info.emoji}</span>
                <span className="w-16 text-right font-medium text-slate-800">
                  {toUnit(d.tempMax, unit)}° / {toUnit(d.tempMin, unit)}°
                </span>
              </span>
            </div>
          );
        })}
      </div>

      <div className="mt-3 flex gap-3 text-sm">
        <Stat label="Avg high" value={tempLabel(weather.avgHigh, unit)} />
        <Stat label="Avg low" value={tempLabel(weather.avgLow, unit)} />
      </div>

      <p className="mt-3 rounded-xl bg-indigo-50 p-3 text-sm leading-relaxed text-slate-700">
        {weather.summary}
      </p>
    </div>
  );
}

function UnitToggle({
  unit,
  onChange,
}: {
  unit: TempUnit;
  onChange: (u: TempUnit) => void;
}) {
  return (
    <div
      role="group"
      aria-label="Temperature unit"
      className="flex rounded-full border border-slate-200 bg-slate-100 p-0.5 text-xs font-medium"
    >
      {(["C", "F"] as TempUnit[]).map((u) => (
        <button
          key={u}
          onClick={() => onChange(u)}
          aria-pressed={unit === u}
          className={`rounded-full px-2.5 py-1 transition ${
            unit === u
              ? "bg-white text-indigo-600 shadow-sm"
              : "text-slate-500 hover:text-slate-700"
          }`}
        >
          °{u}
        </button>
      ))}
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex-1 rounded-xl border border-slate-200 px-3 py-2 text-center">
      <div className="text-lg font-semibold text-slate-800">{value}</div>
      <div className="text-xs text-slate-500">{label}</div>
    </div>
  );
}

function SkeletonRows() {
  return (
    <div className="space-y-2">
      {Array.from({ length: 5 }).map((_, i) => (
        <div key={i} className="h-10 animate-pulse rounded-xl bg-slate-100" />
      ))}
    </div>
  );
}

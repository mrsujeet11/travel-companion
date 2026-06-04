import type { City } from "../types";
import {
  cityLabel,
  flagEmoji,
  tripDateLabel,
  tempLabel,
  type TempUnit,
} from "../lib/format";

interface Props {
  city: City;
  startDate: string;
  endDate: string;
  photoUrl: string | null;
  avgTemp: number | null; // in Celsius
  unit: TempUnit;
}

export default function HeroBanner({
  city,
  startDate,
  endDate,
  photoUrl,
  avgTemp,
  unit,
}: Props) {
  return (
    <div className="relative h-44 w-full overflow-hidden sm:h-60 lg:h-72">
      {/* Photo or gradient fallback */}
      {photoUrl ? (
        <img
          src={photoUrl}
          alt={cityLabel(city)}
          className="absolute inset-0 h-full w-full object-cover"
        />
      ) : (
        <div className="absolute inset-0 bg-linear-to-br from-slate-700 via-indigo-800 to-teal-700" />
      )}
      {/* Darkening gradient for text legibility */}
      <div className="absolute inset-0 bg-linear-to-t from-black/75 via-black/25 to-black/10" />

      {/* Text aligned to the same centered column as the content */}
      <div className="absolute inset-x-0 bottom-0">
        <div className="mx-auto max-w-5xl px-4 pb-4 text-white sm:px-6 sm:pb-6">
          <h1 className="flex items-center gap-2 text-2xl font-bold leading-tight drop-shadow sm:text-4xl">
            {city.name} {flagEmoji(city.countryCode)}
          </h1>
          <p className="text-sm text-white/90 sm:text-base">
            {[city.admin1, city.country].filter(Boolean).join(", ")}
          </p>
          <div className="mt-1 flex flex-wrap items-center gap-x-3 text-sm text-white/90 sm:text-base">
            <span>📅 {tripDateLabel(startDate, endDate)}</span>
            {avgTemp !== null && (
              <span>· ☀️ {tempLabel(avgTemp, unit)} avg</span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

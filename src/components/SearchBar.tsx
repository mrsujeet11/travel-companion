import { useEffect, useRef, useState } from "react";
import type { City } from "../types";
import { searchCities } from "../lib/geocoding";
import { cityLabel, flagEmoji } from "../lib/format";

interface Props {
  onSelect: (city: City) => void;
  selected: City | null;
}

export default function SearchBar({ onSelect, selected }: Props) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<City[]>([]);
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const boxRef = useRef<HTMLDivElement>(null);

  // Debounced search as the user types. All state updates happen inside the
  // timeout callback (not synchronously in the effect body) to avoid cascading
  // renders.
  useEffect(() => {
    const q = query.trim();
    if (selected && q === cityLabel(selected)) return; // don't re-search a picked city

    const handle = setTimeout(async () => {
      if (q.length < 2) {
        setResults([]);
        setLoading(false);
        return;
      }
      setLoading(true);
      setError(null);
      try {
        const cities = await searchCities(q);
        setResults(cities);
        setOpen(true);
      } catch {
        setError("Couldn't search right now. Check your connection.");
        setResults([]);
      } finally {
        setLoading(false);
      }
    }, 250);
    return () => clearTimeout(handle);
  }, [query, selected]);

  // Close the dropdown on outside click.
  useEffect(() => {
    function onClick(e: MouseEvent) {
      if (boxRef.current && !boxRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  function pick(city: City) {
    onSelect(city);
    setQuery(cityLabel(city));
    setOpen(false);
  }

  return (
    <div ref={boxRef} className="relative">
      <div className="flex items-center gap-2 rounded-full border border-slate-300 bg-white px-4 py-3 shadow-sm focus-within:border-indigo-400 focus-within:ring-2 focus-within:ring-indigo-100">
        <span className="text-slate-400">🔍</span>
        <input
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
          }}
          onFocus={() => results.length > 0 && setOpen(true)}
          placeholder="Search a city…"
          aria-label="Search a city"
          className="w-full bg-transparent text-slate-800 placeholder-slate-400 outline-none"
        />
        {loading && (
          <span className="h-4 w-4 animate-spin rounded-full border-2 border-slate-300 border-t-indigo-500" />
        )}
      </div>

      {error && <p className="mt-2 px-2 text-sm text-rose-600">{error}</p>}

      {open && results.length > 0 && (
        <ul className="absolute z-20 mt-2 max-h-72 w-full overflow-y-auto rounded-2xl border border-slate-200 bg-white py-1 shadow-lg">
          {results.map((c) => (
            <li key={c.id}>
              <button
                onClick={() => pick(c)}
                className="flex w-full items-center gap-3 px-4 py-2.5 text-left hover:bg-indigo-50"
              >
                <span className="text-lg">{flagEmoji(c.countryCode)}</span>
                <span className="flex-1">
                  <span className="font-medium text-slate-800">{c.name}</span>
                  <span className="block text-xs text-slate-500">
                    {[c.admin1, c.country].filter(Boolean).join(", ")}
                  </span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

import type { EmergencyInfo } from "../../types";

interface Props {
  info: EmergencyInfo;
  countryName: string;
}

export default function EmergencyTab({ info, countryName }: Props) {
  const rows: { label: string; value?: string; icon: string }[] = [
    { label: "General emergency", value: info.general, icon: "🆘" },
    { label: "Police", value: info.police, icon: "👮" },
    { label: "Ambulance / medical", value: info.ambulance, icon: "🚑" },
    { label: "Fire", value: info.fire, icon: "🚒" },
  ].filter((r) => r.value);

  return (
    <div>
      <h2 className="mb-1 text-base font-semibold text-slate-800">
        Emergency contacts
      </h2>
      <p className="mb-3 text-sm text-slate-500">
        Numbers for {countryName}. Save these before you travel.
      </p>

      <div className="space-y-2">
        {rows.map((r) => (
          <a
            key={r.label}
            href={`tel:${r.value}`}
            className="flex items-center justify-between rounded-2xl border border-slate-200 px-4 py-3 transition hover:border-rose-300 hover:bg-rose-50"
          >
            <span className="flex items-center gap-3">
              <span className="text-xl">{r.icon}</span>
              <span className="text-sm text-slate-700">{r.label}</span>
            </span>
            <span className="text-lg font-bold text-rose-600">{r.value}</span>
          </a>
        ))}
      </div>

      {info.note && (
        <p className="mt-3 rounded-xl bg-amber-50 p-3 text-sm text-amber-800">
          ℹ️ {info.note}
        </p>
      )}

      <p className="mt-3 text-xs text-slate-400">
        Tip: also save your country's embassy or consulate contact for the
        destination.
      </p>
    </div>
  );
}

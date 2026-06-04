export interface TabDef {
  key: string;
  icon: string;
  label: string;
}

interface Props {
  tabs: TabDef[];
  active: string;
  onChange: (key: string) => void;
}

export default function Tabs({ tabs, active, onChange }: Props) {
  return (
    <div className="sticky top-0 z-10 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-3xl gap-1 px-2 py-2 sm:gap-2 sm:px-6">
        {tabs.map((t) => {
          const isActive = t.key === active;
          return (
            <button
              key={t.key}
              onClick={() => onChange(t.key)}
              title={t.label}
              aria-label={t.label}
              aria-current={isActive}
              className={`flex flex-1 flex-col items-center gap-0.5 rounded-xl py-2 text-[11px] font-medium transition sm:flex-row sm:justify-center sm:gap-1.5 sm:py-2.5 sm:text-sm ${
                isActive
                  ? "bg-indigo-500 text-white shadow"
                  : "text-slate-500 hover:bg-slate-100"
              }`}
            >
              <span className="text-lg leading-none">{t.icon}</span>
              <span className="hidden sm:inline">{t.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

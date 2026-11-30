import type { LucideIcon } from "lucide-react";

interface StatCardProps {
  label: string;
  value: number | string;
  helperText?: string;
  icon: LucideIcon;
  tone?: "default" | "emerald" | "alert";
  onClick?: () => void;
}

export function StatCard({
  label,
  value,
  helperText,
  icon: Icon,
  tone = "default",
  onClick,
}: StatCardProps) {
  const toneClasses = {
    default: "bg-white border-emerald-950/10 text-slate-900",
    emerald: "bg-emerald-50/70 border-emerald-200 text-emerald-950",
    alert: "bg-red-50/80 border-red-200 text-red-950",
  }[tone];

  const iconClasses = {
    default: "bg-emerald-50 text-emerald-700",
    emerald: "bg-emerald-100 text-emerald-800",
    alert: "bg-red-100 text-red-700",
  }[tone];

  const content = (
    <div className="flex items-start justify-between gap-4">
      <div className="min-w-0">
        <p className="text-sm font-medium text-slate-600">{label}</p>
        <p className="mt-2 font-display text-3xl font-bold tracking-tight tabular-nums">
          {value}
        </p>
        {helperText && <p className="mt-1.5 text-xs text-slate-500">{helperText}</p>}
      </div>
      <div
        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${iconClasses}`}
      >
        <Icon className="h-5 w-5" aria-hidden="true" />
      </div>
    </div>
  );

  if (onClick) {
    return (
      <button
        type="button"
        onClick={onClick}
        className={`w-full rounded-2xl border p-5 text-left transition-all hover:border-emerald-700/30 hover:shadow-sm active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 ${toneClasses}`}
      >
        {content}
      </button>
    );
  }

  return (
    <div className={`rounded-2xl border p-5 ${toneClasses}`}>
      {content}
    </div>
  );
}

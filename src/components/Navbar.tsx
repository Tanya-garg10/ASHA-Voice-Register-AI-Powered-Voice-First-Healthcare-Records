import { ClipboardList, Home, Mic, ShieldCheck } from "lucide-react";
import type { AppPage, UILanguage } from "../types/patient.ts";
import { UI_COPY } from "../utils/i18n.ts";

interface NavbarProps {
  currentPage: AppPage;
  onNavigate: (page: AppPage) => void;
  highRiskCount: number;
  uiLanguage: UILanguage;
}

export function Navbar({
  currentPage,
  onNavigate,
  highRiskCount,
  uiLanguage,
}: NavbarProps) {
  const copy = UI_COPY[uiLanguage];

  const navItems: Array<{
    id: AppPage;
    label: string;
    shortLabel: string;
    icon: typeof Home;
  }> = [
    { id: "dashboard", label: copy.navDashboard, shortLabel: copy.navDashboard, icon: Home },
    { id: "voice", label: copy.navVoice, shortLabel: copy.navVoice, icon: Mic },
    { id: "records", label: copy.navRecords, shortLabel: copy.navRecords, icon: ClipboardList },
    {
      id: "supervisor",
      label: copy.navSupervisor,
      shortLabel: copy.navSupervisor,
      icon: ShieldCheck,
    },
  ];

  return (
    <>
      <header className="sticky top-0 z-30 border-b border-emerald-950/10 bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6">
          <button
            type="button"
            onClick={() => onNavigate("dashboard")}
            className="whitespace-nowrap shrink-0 text-left font-display text-lg font-bold tracking-tight text-emerald-950 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-700"
          >
            {copy.appTitle}
          </button>

          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600"
          >
            {navItems.map((item) => {
              const isActive = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onNavigate(item.id)}
                  className={`relative whitespace-nowrap shrink-0 py-1.5 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-700 ${
                    isActive
                      ? "font-semibold text-emerald-800"
                      : "text-slate-600 hover:text-emerald-900"
                  }`}
                >
                  {item.label}
                  {item.id === "supervisor" && highRiskCount > 0 && (
                    <span className="ml-1.5 text-xs font-mono tabular-nums text-red-700">
                      ({highRiskCount})
                    </span>
                  )}
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 -bottom-[15px] h-0.5 bg-emerald-700"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={() => onNavigate("voice")}
              className="inline-flex min-h-[40px] items-center gap-2 whitespace-nowrap shrink-0 rounded-xl bg-emerald-700 px-4 py-2 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-emerald-800 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
            >
              <Mic className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{copy.navRecordCta}</span>
            </button>
          </div>
        </div>
      </header>

      <nav
        aria-label="Mobile bottom navigation"
        className="fixed bottom-0 left-0 right-0 z-40 border-t border-emerald-950/10 bg-white/95 backdrop-blur-md pb-safe md:hidden"
      >
        <div className="grid h-16 grid-cols-4 items-center">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentPage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                className={`flex min-h-[44px] flex-col items-center justify-center gap-1 px-1 text-[11px] font-medium transition-colors focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-emerald-700 ${
                  isActive ? "text-emerald-800 font-semibold" : "text-slate-500"
                }`}
              >
                <Icon
                  className={`h-5 w-5 ${isActive ? "text-emerald-700" : "text-slate-500"}`}
                  strokeWidth={isActive ? 2.25 : 1.75}
                  aria-hidden="true"
                />
                <span className="whitespace-nowrap truncate max-w-full">{item.shortLabel}</span>
              </button>
            );
          })}
        </div>
      </nav>
    </>
  );
}

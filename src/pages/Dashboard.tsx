import {
  AlertTriangle,
  ArrowRight,
  BellRing,
  CalendarCheck,
  Clock,
  FileEdit,
  Mic,
  ShieldAlert,
  UserCheck,
  Users,
} from "lucide-react";
import { useState } from "react";
import { PatientCard } from "../components/PatientCard.tsx";
import { StatCard } from "../components/StatCard.tsx";
import type {
  AppPage,
  BloodPressureThreshold,
  PatientRecord,
  UILanguage,
} from "../types/patient.ts";
import { translateFollowUpLabel, UI_COPY } from "../utils/i18n.ts";
import { assessBloodPressureRisk } from "../utils/riskAssessment.ts";
import { formatDisplayDate, getTodayISODate } from "../utils/validation.ts";

interface DashboardProps {
  records: PatientRecord[];
  threshold: BloodPressureThreshold;
  uiLanguage: UILanguage;
  onNavigate: (
    page: AppPage,
    options?: { riskFilter?: "all" | "high" | "pending"; startManual?: boolean }
  ) => void;
  onSelectRecord: (record: PatientRecord) => void;
}

export function Dashboard({
  records,
  threshold,
  uiLanguage,
  onNavigate,
  onSelectRecord,
}: DashboardProps) {
  const [avatarError, setAvatarError] = useState(false);
  const copy = UI_COPY[uiLanguage];
  const today = getTodayISODate();

  const uniquePatients = new Set(
    records.map((r) => r.patientName.trim().toLowerCase()).filter(Boolean)
  ).size;
  const todaysVisits = records.filter((r) => r.visitDate === today);
  const pendingCount = records.filter((r) => r.reviewStatus === "pending").length;
  const highRiskCount = records.filter(
    (r) => assessBloodPressureRisk(r.bloodPressure, threshold).isHighRisk
  ).length;
  const todaysHighRiskCount = todaysVisits.filter(
    (r) => assessBloodPressureRisk(r.bloodPressure, threshold).isHighRisk
  ).length;

  const followUpReminders = records
    .filter((r) => r.followUpDate && r.followUpDate >= today)
    .sort((a, b) => a.followUpDate.localeCompare(b.followUpDate))
    .slice(0, 4);

  const recentVisits = records.slice(0, 4);

  return (
    <div className="space-y-8">
      {/* Hero Greeting & Primary Actions */}
      <section className="rounded-3xl border border-emerald-950/10 bg-gradient-to-br from-emerald-800 via-emerald-700 to-teal-700 p-6 text-white shadow-sm sm:p-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-start gap-4 sm:items-center">
            {!avatarError ? (
              <img
                src="/src/assets/images/asha_worker_avatar_1796021254062.jpg"
                alt={copy.greetingTitle}
                referrerPolicy="no-referrer"
                onError={() => setAvatarError(true)}
                className="h-16 w-16 shrink-0 rounded-2xl border-2 border-white/30 object-cover sm:h-20 sm:w-20"
              />
            ) : (
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border-2 border-white/30 bg-emerald-900/50 text-white sm:h-20 sm:w-20">
                <UserCheck className="h-8 w-8" aria-hidden="true" />
              </div>
            )}

            <div>
              <p className="text-xs font-semibold tracking-wide text-emerald-100">
                {copy.appTitle} · {copy.tagline}
              </p>
              <h1 className="mt-1 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
                {copy.greetingTitle}
              </h1>
              <p className="mt-1.5 max-w-xl text-sm text-emerald-50/90">
                {copy.greetingSubtitle}
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-2.5 sm:flex-row lg:shrink-0">
            <button
              type="button"
              onClick={() => onNavigate("voice", { startManual: false })}
              className="inline-flex min-h-[54px] items-center justify-center gap-2.5 rounded-2xl bg-white px-6 py-3.5 text-base font-bold text-emerald-900 shadow-md transition-all hover:bg-emerald-50 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <Mic className="h-5 w-5 text-emerald-700" aria-hidden="true" />
              <span>{copy.startVoiceRecording}</span>
            </button>

            <button
              type="button"
              onClick={() => onNavigate("voice", { startManual: true })}
              className="inline-flex min-h-[54px] items-center justify-center gap-2 rounded-2xl border border-white/35 bg-white/10 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/20"
            >
              <FileEdit className="h-4 w-4" aria-hidden="true" />
              <span>{copy.manualFormEntry}</span>
            </button>
          </div>
        </div>
      </section>

      {/* Summary KPIs */}
      <section aria-label={copy.appTitle}>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard
            label={copy.totalPatientsRegistered}
            value={uniquePatients}
            helperText={`${records.length} ${copy.totalVisitsSub}`}
            icon={Users}
            onClick={() => onNavigate("records", { riskFilter: "all" })}
          />
          <StatCard
            label={copy.todaysHomeVisits}
            value={todaysVisits.length}
            helperText={formatDisplayDate(today, uiLanguage)}
            icon={CalendarCheck}
            tone="emerald"
            onClick={() => onNavigate("records", { riskFilter: "all" })}
          />
          <StatCard
            label={copy.pendingRecords}
            value={pendingCount}
            helperText={copy.awaitingReviewSub}
            icon={Clock}
            onClick={() => onNavigate("records", { riskFilter: "pending" })}
          />
          <StatCard
            label={copy.highRiskFlagged}
            value={highRiskCount}
            helperText={`${copy.ruleSubPrefix} ${threshold.systolic}/${threshold.diastolic} mmHg`}
            icon={AlertTriangle}
            tone={highRiskCount > 0 ? "alert" : "default"}
            onClick={() => onNavigate("records", { riskFilter: "high" })}
          />
        </div>
      </section>

      {/* Daily Visit Summary & Follow-up Reminders */}
      <section className="grid gap-6 lg:grid-cols-12">
        <div className="rounded-2xl border border-emerald-950/10 bg-white p-5 lg:col-span-5">
          <h2 className="font-display text-base font-bold text-slate-900">
            {copy.dailyVisitSummary}
          </h2>
          <p className="mt-1 text-xs text-slate-500">
            {copy.snapshotFor} {formatDisplayDate(today, uiLanguage)}
          </p>

          <dl className="mt-4 divide-y divide-slate-100 text-sm">
            <div className="flex items-center justify-between py-2.5">
              <dt className="text-slate-600">{copy.visitsLoggedToday}</dt>
              <dd className="font-mono font-bold tabular-nums text-slate-900">
                {todaysVisits.length}
              </dd>
            </div>
            <div className="flex items-center justify-between py-2.5">
              <dt className="text-slate-600">{copy.highBpToday}</dt>
              <dd
                className={`font-mono font-bold tabular-nums ${
                  todaysHighRiskCount > 0 ? "text-red-700" : "text-slate-900"
                }`}
              >
                {todaysHighRiskCount}
              </dd>
            </div>
            <div className="flex items-center justify-between py-2.5">
              <dt className="text-slate-600">{copy.followUpsAhead}</dt>
              <dd className="font-mono font-bold tabular-nums text-emerald-800">
                {followUpReminders.length}
              </dd>
            </div>
          </dl>
        </div>

        <div className="rounded-2xl border border-emerald-950/10 bg-white p-5 lg:col-span-7">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <BellRing className="h-4 w-4 text-emerald-700" aria-hidden="true" />
              <h2 className="font-display text-base font-bold text-slate-900">
                {copy.followUpReminders}
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate("records", { riskFilter: "all" })}
              className="text-xs font-semibold text-emerald-700 hover:underline"
            >
              {copy.allRecordsLink}
            </button>
          </div>

          {followUpReminders.length === 0 ? (
            <p className="mt-4 text-sm text-slate-500">{copy.noFollowUps}</p>
          ) : (
            <div className="mt-3 divide-y divide-slate-100">
              {followUpReminders.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectRecord(item)}
                  className="flex w-full min-h-[52px] items-center justify-between gap-3 py-2.5 px-2 text-left rounded-lg transition-colors hover:bg-slate-50"
                >
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-slate-900 truncate">
                      {item.patientName}
                      {item.village ? ` · ${item.village}` : ""}
                    </p>
                    <p className="text-xs text-slate-500">
                      {item.followUpLabel
                        ? translateFollowUpLabel(item.followUpLabel, uiLanguage)
                        : copy.scheduledFollowUpFallback}
                    </p>
                  </div>
                  <span className="font-mono text-xs font-semibold tabular-nums text-emerald-800 whitespace-nowrap shrink-0">
                    {formatDisplayDate(item.followUpDate, uiLanguage)}
                  </span>
                </button>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Recent Patient Visits */}
      <section className="space-y-4">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h2 className="font-display text-xl font-bold text-slate-900">
              {copy.recentPatientVisits}
            </h2>
            <p className="text-sm text-slate-500">{copy.recentVisitsHint}</p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate("records", { riskFilter: "all" })}
            className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-emerald-700 hover:text-emerald-800 whitespace-nowrap shrink-0"
          >
            <span>{copy.seeAll}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {recentVisits.length === 0 ? (
          <div className="rounded-2xl border border-emerald-950/10 bg-white p-8 text-center">
            <p className="font-display text-base font-semibold text-slate-900">
              {copy.noVisitsYet}
            </p>
            <p className="mt-1 text-sm text-slate-500">{copy.noVisitsSub}</p>
            <button
              type="button"
              onClick={() => onNavigate("voice", { startManual: false })}
              className="mt-4 inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-emerald-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-emerald-800"
            >
              <Mic className="h-4 w-4" aria-hidden="true" />
              <span>{copy.startVoiceRecording}</span>
            </button>
          </div>
        ) : (
          <div className="grid gap-3">
            {recentVisits.map((record) => (
              <PatientCard
                key={record.id}
                record={record}
                threshold={threshold}
                uiLanguage={uiLanguage}
                onView={onSelectRecord}
              />
            ))}
          </div>
        )}
      </section>

      {/* Privacy & Clinical Prototype Notice */}
      <section className="rounded-2xl border border-emerald-950/10 bg-white p-5 text-xs text-slate-600">
        <div className="flex items-start gap-3">
          <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" aria-hidden="true" />
          <div className="space-y-1.5">
            <p className="font-semibold text-slate-800">{copy.privacyNoticeTitle}</p>
            <p className="leading-relaxed">{copy.privacyNoticeBody}</p>
            <p className="leading-relaxed text-slate-500">{copy.prototypeDisclaimer}</p>
          </div>
        </div>
      </section>
    </div>
  );
}

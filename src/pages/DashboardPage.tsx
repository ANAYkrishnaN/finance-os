import { motion } from "framer-motion";
import { ForecastPanel } from "@/components/dashboard/ForecastPanel";
import { KpiCard } from "@/components/dashboard/KpiCard";
import { ProgressCard } from "@/components/dashboard/ProgressCard";
import { useAppStore } from "@/store/useAppStore";

const formatCurrency = (value: number, currency = "CAD") =>
  new Intl.NumberFormat("en-CA", {
    style: "currency",
    currency,
    maximumFractionDigits: 0
  }).format(value);

export const DashboardPage = () => {
  const bootstrap = useAppStore((state) => state.bootstrap);
  const isLoading = useAppStore((state) => state.isLoading);
  const loadError = useAppStore((state) => state.loadError);

  if (isLoading) {
    return (
      <div className="flex h-full min-h-screen items-center justify-center text-sm text-muted">
        Loading local workspace...
      </div>
    );
  }

  if (loadError || !bootstrap) {
    return (
      <div className="flex min-h-screen items-center justify-center p-8">
        <div className="max-w-xl rounded-[24px] border border-danger/30 bg-danger/10 p-6 text-sm text-white">
          <div className="text-xs uppercase tracking-[0.22em] text-danger">Bootstrap Error</div>
          <div className="mt-3 text-base font-medium">The local FinanceOS shell failed to load.</div>
          <div className="mt-3 leading-6 text-slate-200">{loadError ?? "Unknown renderer error"}</div>
        </div>
      </div>
    );
  }

  const { dashboard, settings, recommendations } = bootstrap;
  const emergencyProgress =
    dashboard.emergencyFundTarget === 0
      ? 0
      : Math.round((dashboard.emergencyFundCurrent / dashboard.emergencyFundTarget) * 100);

  return (
    <div className="h-full overflow-auto p-8">
      <div className="flex items-start justify-between gap-6">
        <div>
          <p className="text-sm uppercase tracking-[0.28em] text-muted">Command Center</p>
          <h1 className="mt-3 text-4xl font-semibold text-white">Financial stability first</h1>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-muted">
            This dashboard is a seeded shell for Phase 1. It proves the desktop layout, local
            bootstrap flow, dark theme, and module navigation without turning on planning logic yet.
          </p>
        </div>
        <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-right">
          <div className="text-xs uppercase tracking-[0.22em] text-muted">Current Balance</div>
          <div className="mt-2 text-3xl font-semibold text-white">
            {formatCurrency(dashboard.currentBalance, settings.currency)}
          </div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="mt-8 grid grid-cols-1 gap-4 xl:grid-cols-4"
      >
        <KpiCard
          label="Monthly Income"
          value={formatCurrency(dashboard.monthlyIncome, settings.currency)}
          accent="primary"
        />
        <KpiCard
          label="Monthly Expenses"
          value={formatCurrency(dashboard.monthlyExpenses, settings.currency)}
          accent="warning"
        />
        <KpiCard
          label="Monthly Savings"
          value={formatCurrency(dashboard.monthlySavings, settings.currency)}
          accent="success"
        />
        <KpiCard
          label="Debt Outstanding"
          value={formatCurrency(dashboard.debtOutstanding, settings.currency)}
          accent="danger"
        />
      </motion.div>

      <div className="mt-4 grid grid-cols-1 gap-4 xl:grid-cols-[1.6fr_1fr]">
        <ForecastPanel recommendations={recommendations} />
        <div className="grid gap-4">
          <ProgressCard
            label="Emergency Fund"
            value={`${emergencyProgress}%`}
            subtitle={`${formatCurrency(dashboard.emergencyFundCurrent, settings.currency)} of ${formatCurrency(dashboard.emergencyFundTarget, settings.currency)}`}
            progress={emergencyProgress}
          />
          <ProgressCard
            label="Goals Funded"
            value={formatCurrency(dashboard.goalsFunded, settings.currency)}
            subtitle="Seeded goals balance across local targets"
            progress={35}
          />
        </div>
      </div>
    </div>
  );
};

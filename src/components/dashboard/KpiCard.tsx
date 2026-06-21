import { cn } from "@/lib/cn";

type KpiCardProps = {
  label: string;
  value: string;
  accent: "primary" | "success" | "warning" | "danger";
};

const accentClasses: Record<KpiCardProps["accent"], string> = {
  primary: "from-primary/30 to-primary/5",
  success: "from-success/25 to-success/5",
  warning: "from-warning/25 to-warning/5",
  danger: "from-danger/25 to-danger/5"
};

export const KpiCard = ({ label, value, accent }: KpiCardProps) => {
  return (
    <div
      className={cn(
        "rounded-[24px] border border-white/10 bg-gradient-to-br p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]",
        accentClasses[accent]
      )}
    >
      <div className="text-xs uppercase tracking-[0.22em] text-muted">{label}</div>
      <div className="mt-4 text-3xl font-semibold text-white">{value}</div>
    </div>
  );
};

import {
  ArrowLeftRight,
  BadgeDollarSign,
  BriefcaseBusiness,
  ChartColumnBig,
  CircleDollarSign,
  CreditCard,
  Flag,
  LayoutDashboard,
  PiggyBank,
  Settings
} from "lucide-react";
import { NavLink } from "react-router-dom";
import { useAppStore } from "@/store/useAppStore";
import { cn } from "@/lib/cn";

const navItems = [
  { to: "/", label: "Dashboard", icon: LayoutDashboard },
  { to: "/income", label: "Income", icon: CircleDollarSign },
  { to: "/expenses", label: "Expenses", icon: BadgeDollarSign },
  { to: "/emergency-fund", label: "Emergency Fund", icon: PiggyBank },
  { to: "/debt", label: "Debt", icon: CreditCard },
  { to: "/borrowed-money", label: "Borrowed Money", icon: ArrowLeftRight },
  { to: "/investments", label: "Investments", icon: BriefcaseBusiness },
  { to: "/goals", label: "Goals", icon: Flag },
  { to: "/reports", label: "Reports", icon: ChartColumnBig },
  { to: "/settings", label: "Settings", icon: Settings }
];

export const Sidebar = () => {
  const userName = useAppStore((state) => state.bootstrap?.user.name ?? "FinanceOS User");
  const settings = useAppStore((state) => state.bootstrap?.settings);

  return (
    <aside className="flex w-[280px] shrink-0 flex-col rounded-[28px] border border-border/70 bg-card/80 p-5 shadow-glow backdrop-blur-xl">
      <div className="mb-6 rounded-2xl border border-white/10 bg-white/5 p-4">
        <div className="text-xs uppercase tracking-[0.24em] text-muted">FinanceOS</div>
        <div className="mt-3 text-2xl font-semibold text-white">{userName}</div>
        <div className="mt-2 text-sm text-muted">
          {settings?.currency ?? "CAD"} local mode · {settings?.locale ?? "en-CA"}
        </div>
      </div>

      <nav className="flex flex-1 flex-col gap-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === "/"}
              className={({ isActive }) =>
                cn(
                  "flex items-center gap-3 rounded-2xl border border-transparent px-4 py-3 text-sm font-medium text-muted transition",
                  isActive
                    ? "border-primary/30 bg-primary/10 text-white shadow-[inset_0_0_0_1px_rgba(0,212,255,0.18)]"
                    : "hover:border-white/10 hover:bg-white/5 hover:text-white"
                )
              }
            >
              <Icon className="h-4 w-4" />
              <span>{item.label}</span>
            </NavLink>
          );
        })}
      </nav>

      <div className="mt-6 rounded-2xl border border-primary/20 bg-primary/10 p-4 text-sm text-primary">
        Phase 1 shell active
      </div>
    </aside>
  );
};

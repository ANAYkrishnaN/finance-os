import { useEffect } from "react";
import { Outlet } from "react-router-dom";
import { Sidebar } from "./Sidebar";
import { useAppStore } from "@/store/useAppStore";

export const AppShell = () => {
  const hydrate = useAppStore((state) => state.hydrate);

  useEffect(() => {
    void hydrate();
  }, [hydrate]);

  return (
    <div className="min-h-screen bg-bg bg-hero-grid bg-grid text-text">
      <div className="mx-auto flex min-h-screen max-w-[1720px] gap-6 px-5 py-5">
        <Sidebar />
        <main className="flex-1 overflow-hidden rounded-[28px] border border-border bg-panel shadow-glow backdrop-blur-xl">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

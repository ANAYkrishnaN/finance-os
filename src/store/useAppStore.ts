import { create } from "zustand";
import type { BootstrapPayload } from "../../shared/bootstrap";

type AppState = {
  bootstrap: BootstrapPayload | null;
  isLoading: boolean;
  loadError: string | null;
  hydrate: () => Promise<void>;
};

export const useAppStore = create<AppState>((set) => ({
  bootstrap: null,
  isLoading: true,
  loadError: null,
  hydrate: async () => {
    set({ isLoading: true, loadError: null });
    try {
      const bootstrap = await window.financeOS.bootstrap.load();
      set({ bootstrap, isLoading: false });
    } catch (error) {
      const message = error instanceof Error ? error.message : "Bootstrap failed";
      set({ loadError: message, isLoading: false });
    }
  }
}));

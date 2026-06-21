import type { BootstrapPayload } from "../shared/bootstrap";

export {};

declare global {
  interface Window {
    financeOS: {
      bootstrap: {
        load: () => Promise<BootstrapPayload>;
      };
    };
  }
}

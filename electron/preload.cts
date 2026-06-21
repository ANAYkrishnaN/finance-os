import { contextBridge, ipcRenderer } from "electron";
import type { BootstrapPayload } from "../shared/bootstrap.js";

contextBridge.exposeInMainWorld("financeOS", {
  bootstrap: {
    load: () => ipcRenderer.invoke("bootstrap:load") as Promise<BootstrapPayload>
  }
});

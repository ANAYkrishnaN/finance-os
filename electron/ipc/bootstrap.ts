import { ipcMain } from "electron";
import { getBootstrapPayload } from "../services/bootstrapService.js";

export const registerBootstrapIpc = () => {
  ipcMain.handle("bootstrap:load", async () => getBootstrapPayload());
};

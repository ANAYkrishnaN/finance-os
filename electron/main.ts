import { app, BrowserWindow } from "electron";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { registerBootstrapIpc } from "./ipc/bootstrap.js";
import { initializeDatabase } from "./db/connection.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const isDev = !app.isPackaged;

let mainWindow: BrowserWindow | null = null;

const createWindow = async () => {
  await initializeDatabase(app.getPath("userData"));
  registerBootstrapIpc();

  mainWindow = new BrowserWindow({
    width: 1520,
    height: 940,
    minWidth: 1280,
    minHeight: 800,
        backgroundColor: "#080B12",
        titleBarStyle: "hiddenInset",
        webPreferences: {
          preload: path.join(__dirname, "preload.cjs"),
          contextIsolation: true,
          nodeIntegration: false
        }
      });

    if (isDev) {
      await mainWindow.loadURL("http://localhost:5173");
      if (process.env.FINANCEOS_OPEN_DEVTOOLS === "1") {
        mainWindow.webContents.openDevTools({ mode: "detach" });
      }
    } else {
    await mainWindow.loadFile(path.join(__dirname, "../dist/index.html"));
  }
};

app.whenReady().then(createWindow);

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") {
    app.quit();
  }
});

app.on("activate", () => {
  if (BrowserWindow.getAllWindows().length === 0) {
    void createWindow();
  }
});

import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";

const require = createRequire(import.meta.url);
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, "..");
const electronDir = path.join(rootDir, "node_modules", "electron");
const { downloadArtifact } = require("@electron/get");
const extract = require("extract-zip");

const log = (message) => {
  process.stdout.write(`[postinstall] ${message}\n`);
};

const ensureElectronBinary = async () => {
  const electronPkgPath = path.join(electronDir, "package.json");
  if (!fs.existsSync(electronPkgPath)) {
    return;
  }

  const { version } = JSON.parse(fs.readFileSync(electronPkgPath, "utf8"));
  const executable = process.platform === "win32" ? "electron.exe" : "electron";
  const distDir = path.join(electronDir, "dist");
  const executablePath = path.join(distDir, executable);
  const pathFile = path.join(electronDir, "path.txt");

  if (fs.existsSync(executablePath) && fs.existsSync(pathFile)) {
    return;
  }

  log(`repairing Electron ${version} binary`);

  const zipPath = await downloadArtifact({
    version,
    artifactName: "electron",
    platform: process.platform,
    arch: process.arch
  });

  fs.mkdirSync(distDir, { recursive: true });
  await extract(zipPath, { dir: distDir });
  fs.writeFileSync(pathFile, executable, "utf8");
};

const rebuildBetterSqliteForElectron = () => {
  const command =
    process.platform === "win32" ? "cmd.exe" : process.platform === "linux" ? "npm" : "npm";
  const args =
    process.platform === "win32"
      ? [
          "/d",
          "/s",
          "/c",
          "npm.cmd",
          "rebuild",
          "better-sqlite3",
          "--runtime=electron",
          "--target=34.5.8",
          "--dist-url=https://electronjs.org/headers"
        ]
      : [
          "rebuild",
          "better-sqlite3",
          "--runtime=electron",
          "--target=34.5.8",
          "--dist-url=https://electronjs.org/headers"
        ];
  const result = spawnSync(
    command,
    args,
    {
      cwd: rootDir,
      stdio: "inherit",
      env: process.env
    }
  );

  if (result.status !== 0) {
    throw new Error("better-sqlite3 rebuild for Electron failed");
  }
};

await ensureElectronBinary();
rebuildBetterSqliteForElectron();

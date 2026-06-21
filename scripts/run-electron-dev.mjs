import { spawn } from "node:child_process";
import path from "node:path";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";

const require = createRequire(import.meta.url);
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, "..");

const localBin = (name) =>
  path.join(rootDir, "node_modules", ".bin", process.platform === "win32" ? `${name}.cmd` : name);

const run = (command, args, env) =>
  new Promise((resolve, reject) => {
    const resolvedCommand = process.platform === "win32" ? "cmd.exe" : command;
    const resolvedArgs =
      process.platform === "win32" ? ["/d", "/s", "/c", command, ...args] : args;
    const child = spawn(resolvedCommand, resolvedArgs, {
      cwd: rootDir,
      env,
      stdio: "inherit"
    });

    child.on("error", reject);
    child.on("exit", (code) => {
      if (code === 0) {
        resolve();
        return;
      }

      reject(new Error(`${command} exited with code ${code}`));
    });
  });

const env = { ...process.env };
delete env.ELECTRON_RUN_AS_NODE;

await run(localBin("wait-on"), ["tcp:5173"], env);
await run(localBin("tsc"), ["-p", "tsconfig.node.json"], env);

const electronBinary = require("electron");
const electronProcess = spawn(electronBinary, ["."], {
  cwd: rootDir,
  env,
  stdio: "inherit"
});

electronProcess.on("error", (error) => {
  console.error(error);
  process.exit(1);
});

electronProcess.on("exit", (code) => {
  process.exit(code ?? 0);
});

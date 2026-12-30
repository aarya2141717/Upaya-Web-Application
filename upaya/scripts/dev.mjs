import { spawn } from "node:child_process";
import { createRequire } from "node:module";
import { createInterface } from "node:readline";

const require = createRequire(import.meta.url);
const nextCli = require.resolve("next/dist/bin/next");
const next = spawn(process.execPath, [nextCli, "dev", ...process.argv.slice(2)], {
  stdio: ["inherit", "pipe", "pipe"],
});

let browserOpened = false;

function forwardOutput(stream, output) {
  const lines = createInterface({ input: stream });
  lines.on("line", (line) => {
    output.write(`${line}\n`);

    if (browserOpened) return;

    const localUrl = line
      .replace(/\u001b\[[0-9;]*m/g, "")
      .match(/Local:\s+(https?:\/\/\S+)/)?.[1];

    if (localUrl) {
      browserOpened = true;
      openBrowser(`${localUrl}/login`);
    }
  });
}

function openBrowser(url) {
  const command =
    process.platform === "win32"
      ? ["cmd.exe", ["/c", "start", "", url]]
      : process.platform === "darwin"
        ? ["open", [url]]
        : ["xdg-open", [url]];
  const browser = spawn(command[0], command[1], {
    detached: true,
    stdio: "ignore",
  });

  browser.on("error", (error) => {
    console.error(`Could not open the browser: ${error.message}`);
  });
  browser.unref();
}

forwardOutput(next.stdout, process.stdout);
forwardOutput(next.stderr, process.stderr);

next.on("error", (error) => {
  console.error(`Could not start Next.js: ${error.message}`);
  process.exitCode = 1;
});

next.on("exit", (code) => {
  process.exitCode = code ?? 1;
});

// verify-ui template: one-shot headless verification script.
// Copy into the session scratchpad, set BASE and OUT, fill in the flow, run from the scratchpad:
//   node <name>.mjs
// Prints PASS, or FAIL: <reason> with exit code 1. Always headless.
import { mkdirSync } from "node:fs";
import { chromium } from "playwright";

const BASE = "http://localhost:5173";
const OUT = "<project>/.scratch"; // absolute path of the project's ignored test-output folder
const errors = [];

function fail(reason) {
  console.log(`FAIL: ${reason}`);
  process.exit(1);
}

mkdirSync(OUT, { recursive: true });
const browser = await chromium.launch({ headless: true }); // never false
try {
  const page = await browser.newPage({ viewport: { width: 1280, height: 720 } });
  page.on("console", (m) => { if (m.type() === "error") errors.push(m.text()); });
  page.on("pageerror", (e) => errors.push(String(e)));
  page.on("response", (r) => { if (r.status() >= 500) errors.push(`HTTP ${r.status()} ${r.url()}`); });

  await page.goto(BASE, { waitUntil: "networkidle" });

  // --- flow steps go here ------------------------------------------------
  // await page.getByLabel("Email").fill("user@example.test");
  // await page.getByLabel("Password").fill("example-password");
  // await page.getByRole("button", { name: "Log in" }).click();
  // await page.waitForURL("**/dashboard");
  // await page.screenshot({ path: `${OUT}/01-dashboard.png`, fullPage: true });
  // -----------------------------------------------------------------------

  await page.screenshot({ path: `${OUT}/final.png`, fullPage: true });
} catch (e) {
  errors.push(`step failed: ${e.message.split("\n")[0]}`);
} finally {
  await browser.close();
}

if (errors.length) fail("errors captured:\n  " + errors.join("\n  "));
console.log("PASS");

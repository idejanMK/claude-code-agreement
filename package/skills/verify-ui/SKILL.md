---
name: verify-ui
description: Live browser verification of a web app — navigate, click, fill, assert, screenshot — via one-shot headless Playwright scripts. Use when asked to QA a UI, verify a change in the running app, take screenshots of the app, walk a user-facing flow, or check a verify line against the real product. No daemon, no visible window, nothing persists between runs.
---

# verify-ui — one-shot headless browser verification

The agreement's "verify against reality" step: drive the running app with a short Node Playwright
script, print evidence, exit. Each check is its own script: no daemon to babysit, nothing shared
between sessions. Node is all it needs, as for the rest of the package.

## Hard rules
- **Always `headless: true`. Never launch a headed browser**: a window stealing focus interrupts the
  user's work. Screenshots work fine headless.
- One-shot scripts only. Write them in the session scratchpad, run, read the output, done.
- The script ends with a clear `PASS` or `FAIL: <reason>` line and exits nonzero on FAIL.
- Screenshots and traces go to the project's `.scratch/` (ignored by git). One worth keeping moves
  to `demos/<phase>/` and gets linked from the phase file's Evidence.

## How to run
Once per scratchpad, run in the scratchpad (npm's cache makes repeats quick; nothing lands in the
project):
```
npm init -y --silent
npm install --silent playwright
```
Then, from the scratchpad: `node <script>.mjs`.

**If launch fails with "Executable doesn't exist at ...", install the browser once:**
```
npx playwright install chromium --only-shell
```
`--only-shell` fetches only the headless shell, never the full headed browser. The binaries go to
Playwright's machine-wide cache. A download that drops mid-transfer is fine: rerun the command.

## Script skeleton
Copy `template.mjs` from this skill's folder into the scratchpad, set `BASE`, set `OUT` to the
absolute path of the project's `.scratch` folder (the script runs from the scratchpad), and fill in
the flow between the markers. It already collects console errors, page errors, HTTP 5xx responses
and a step that throws, and fails on any of them. A static file can be driven as `file:///<path>`.

## Tips
- Read screenshots back with the Read tool to judge them visually.
- Logged-in flows: log in inside the script (fill the login form); no stored profile.
- Prefer `page.getByRole(...)` / `getByLabel(...)`: they match what a user sees and survive
  markup changes.
- `waitUntil: "networkidle"` on goto, and `waitFor`-style waits (`locator.waitFor()`,
  `page.waitForURL()`) before asserting; never a fixed `setTimeout`.
- Debugging a failed request (optional): lower the template's response check to `status() >= 400`.
- Start the app's dev server in the background, and stop it by its process id afterwards.

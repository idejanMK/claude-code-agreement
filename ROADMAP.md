# ROADMAP — claude-code-agreement

Cold record: milestones, phases, decisions, backlog, gotchas. Append-only; every list newest first.
Grammar: `~/.claude/rules/records.md`. Hot state: `PLAN.md`. The open phase: `records/phases/`.

## Milestones

| ID | Name | Status |
|---|---|---|
| M1 | Installable package | closed 2026-11-22 |
| M2 | Working in many sessions | closed 2026-12-11 |
| M3 | Complete package | closed 2026-12-11 |

## M3 — Complete package

A stranger can install, use, verify in a real browser and remove the package without reading its code.

| Phase | Name | Status | File |
|---|---|---|---|
| 3.1 | Complete package | closed 2026-12-11 · ~$10.07 (1 session) | [3.1](records/phases/3.1.md) |

## M1 — Installable package

Anyone (the owner on a new machine, or a stranger from GitHub) installs the whole agreement system with
one skill, starts or adopts a project with records and cost accounting working from the first session,
and can check that the install is exact.

| Phase | Name | Status | File |
|---|---|---|---|
| 1.1 | Installable package | closed 2026-11-22 · ~$15.29 (1 session) | [1.1](records/phases/1.1.md) |

## M2 — Working in many sessions

The owner runs several sessions at once, across projects and from the Remote Control list. Each one says
what it is working on without being asked: the ID and the heading from the records. No session loses
work, cost rows or the truth of the docs when it ends, hands off or shares the project with another
(widened 2026-12-10 with 2.2).

| Phase | Name | Status | File |
|---|---|---|---|
| 2.2 | Sessions without lost work | closed 2026-12-11 · ~$5.96 (2 sessions) | [2.2](records/phases/2.2.md) |
| 2.1 | Session naming | closed 2026-12-10 · ~$9.66 (2 sessions) | [2.1](records/phases/2.1.md) |

## Decisions

### Index by topic
- **Process and scope:** D1, D3, D5, D7, D13, D14, D15, D16, D17, D20
- **Cost ledger:** D18, D19
- **Install and check:** D2, D4, D6, D8
- **Records and housekeeping:** D9, D10, D12
- **Privacy:** D11

### Log (newest first)

#### D20 — The owner can delegate gate 1 for small, already-discussed items
2026-12-11 — The owner: "I do not find necessary to do all of this steps for simple small and already
discussed issues" and asked for B2 and B3 to be finished alone. So when the owner hands over such
items, the orchestrator writes the verify lines, records them "approved by the orchestrator, delegated
by the owner", builds, checks each line once with evidence, closes and merges. Still the owner's: new
direction, dropped behaviour, heavy or sensitive dependencies, anything touching their accounts (B1).

#### D19 — Accounting is a reference estimate: it never costs effort or blocks work
2026-12-10 — The owner at 2.2's gate 1: the cost ledger "is just an estimate and just for some kind of
reference"; when it causes a problem, take the simplest way out that keeps the real work moving, and
spend no build effort on it. So 2.2.2 (the root walk and the `--merge-ledger` mode) is dropped, and a
ledger merge conflict is settled by keeping either side. Accepted: rows from a session that changed
folder, or from the losing side of a conflict, may be missing. Replaces D18's merge mode; D18's
"commit the ledger before the merge" stays, as it costs one command.

#### D18 — The cost ledger merges by a command, not a git driver
2026-12-10 — Two worktrees each add rows to `project-accounting.json` and conflict at merge (B6), and
the row written after the last commit blocks a branch switch (B9). Chosen (orchestrator's call; the
owner left it to me): the cost hook gains a `--merge-ledger` mode run on the rare conflict, and
`/close-phase` commits the ledger before its merge; the row left on main rides into the next branch.
Rejected: a git merge driver (setup would write the owner's global git config; kept as the upgrade if
conflicts prove frequent), all worktrees writing the main checkout's ledger (rows land on unrelated
branches, phase sums break), the ledger out of git, one file per session, one row per line with git's
`union` merge (each changes the ledger's shape in every project). Also from 2.2's premises: the hook
finds the project root by walking up, as its folder-moved rows were silently dropped; a closure's cost
leaves out the closing session and says so; no hook ever commits.

#### D17 — A second session is offered a worktree in the first message
2026-12-10 — When the boot brief lists another session in this checkout active within the last hour,
the orchestrator's first message offers a worktree and makes one on yes. Chosen by the owner over a
block on the first prompt (friction, D15) and an automatic worktree (surprising; the ledger and local
settings do not follow). Accepted cost: it fires when the other session is the one just left, and the
owner says no.

#### D16 — No map-keeping agent; doc drift is caught by the reviewer
2026-12-10 — The owner asked whether a cheap (Haiku) agent should keep a codebase map and the docs
current after every task. The orchestrator advised against it and the owner moved on without contesting: six months of
usage show no navigation friction (search is a listed strength; the frictions are buggy drafts, wrong
approach, misread requests); a generated map goes stale and is trusted over the code; it costs a run
per task plus context in every session. Kept instead: one line in the reviewer's brief (B8). Would be
reopened by a measurement showing repeated rediscovery of structure before first edits.

#### D15 — The agreement must remove more friction than it adds
2026-12-10 — The owner: the agreement must not become "more obstacles than the benefit we want from
it", and must be updated as it learns. Every change to it is judged by that, and a rule or hook that
blocks good work (as the session guard did to commits, B5) is a bug, not a safety margin.

#### D14 — Sessions that start work are named from the records by a hook
2026-11-25 — A UserPromptSubmit hook sets the title `<ID> <heading>` when a prompt starts work
(`go <id>`, `/open-phase`, `/close-phase`). A hook, not the records mod, so naming works with the mod
off. No project prefix: the owner sees which project a session belongs to anyway (their call). A title
the owner set by hand is never overwritten; the latest work wins over the hook's own earlier name; a
session that only asks questions keeps its generated title. Shaped in a session of another project and
brought here by the owner. Replaces nothing.

#### D13 — Cold-resume gate: threshold $5, the block reads as two numbered choices
2026-11-24 — The owner: the gate "blocks new prompts; it should ask and offer a choice". Checked against
the hooks docs: a UserPromptSubmit hook can only allow or block; no dialog exists at prompt time, and
the block is the only moment before the re-write is paid for. So the block stays, the message becomes
the question (1. up arrow + Enter to continue here, 2. `/clear` to start fresh), the original prompt
is left out of the message, and the default threshold rises from $2 to $5 so it fires on the
expensive resumes only. Picked by the owner from three options (reword, raise, disable).

#### D12 — Onboarding: new-project scaffolds, interview plans; the spec lives in `records/spec/`
2026-11-22 — `/new-project` asks for the spec (files, a folder, typed sentences, or nothing), files it
under `records/spec/` (input: read, never edited by us), invents no milestone or phase, and ends by
starting `/interview`, which proposes the milestones and phase 1.1 from the spec. Adopt mode feeds the
existing README in. The templates lose the "First behaviour" phase and the first-milestone
placeholder. The owner: "should not ask for a first milestone; should ask for spec docs". Replaces
the first-milestone question in premise 5.

#### D11 — Cost rows stop recording the local folder path
2026-11-22 — Every row in `project-accounting.json` carries `cwd`, the full local path (it includes the
Windows username). Projects commit that file, so a public repo publishes it. New rows drop the path;
old rows stay. Decided by the orchestrator as a privacy invariant; logged, not asked.

#### D10 — Housekeeping: one `.scratch/` folder, emptied at phase close
2026-11-22 — Test output (screenshots, traces, logs) goes to `.scratch/` per project, ignored by git.
A file worth keeping moves to `demos/<phase>/` and is linked from the demo or phase file. `/close-phase`
empties `.scratch/`; the boot brief shows its size. Raised by the owner; premise 6, agreed.

#### D9 — One home for record formats
2026-11-22 — `rules/records.md` defines the shape of every record file and who keeps it up to date,
when — now including demos and the accounting file. Templates carry a one-line pointer; the setup's
reference files point to it and never copy it. Premise 4, agreed.

#### D8 — Settings are merged, clashes are asked
2026-11-22 — Setup adds only the package's own settings entries and never removes or edits others.
A key holding a different value, or a same-named file that differs, is shown and asked (keep theirs ·
take ours · stop). Check looks only at the package's entries. Premises 2 and 3, agreed.

#### D7 — What ships, what stays out
2026-11-22 — Ships: the agreement, the 10 hooks plus cost-html, 4 agents, the records rules, the 5
procedure skills, the records mod, the record templates (with FEATURES, demos, accounting, gitignore
lines), agreement-setup, a rewritten new-project. Out, deliberately: plugin packaging (D2), stack
variants (the owner: "make it as general as possible"), the board, deploy and VPS pieces (tied to the
owner's accounts; stay private, B1), the Windows beeps, auto-update (update = git pull + setup), an
uninstall mode (README lists the files; B2), third-party skills, migrating old-grammar projects.
Premises 1 and 8, agreed.

#### D6 — Package layout: `package/` mirrors `~/.claude`
2026-11-22 — Installable files live under `package/`, shaped like `~/.claude`. The repo root is the
project: README, LICENSE, a short project CLAUDE.md, the records. `/agreement-setup` is a project skill
in `.claude/skills/`, so cloning and opening Claude in the folder is enough to run it. Fixes the root
CLAUDE.md being the agreement itself, which loaded it twice per session. Orchestrator's call.

#### D5 — This repo: LIGHT profile, default branch `main`
2026-11-22 — LIGHT: no money logic, one user, a process package. `master` is renamed to `main`, the
standard (the owner: "use whatever is standard"). Premise 11, agreed.

#### D4 — agreement-setup is written steps plus one Node script
2026-11-22 — The skill does the talking; one script, driven by a file list, has three modes: plan,
apply, check. Check compares content with line endings ignored, plus the package's settings entries.
Chosen over steps only, because "exact" must be a mechanical result, not Claude's opinion. Rejected:
symlinks (a half-built branch runs live; Windows needs admin), a bash script (Windows), versioned
releases (over-built now).

#### D3 — This repo is the one source
2026-11-22 — The package is changed here on a branch, merged, then installed into `~/.claude` with
`/agreement-setup`; check reports drift. The starter kit's template copy is deleted. Chosen over
`~/.claude` as source with an export script: the public history stays reviewed branches, and a missed
allowlist entry cannot leak. The diff on the day found no content drift between the three copies.

#### D2 — Install with a plain setup skill, not a plugin
2026-11-22 — Docs (code.claude.com, checked 2026-11-22): a plugin carries skills, agents, hooks and
output styles, but not the global CLAUDE.md, rules, statusLine, env or any settings key, and it
prefixes skill and agent names. A plugin would cover half the package and break the names the
agreement uses. One mechanism covers all of it.

#### D1 — This repo's own records are public
2026-11-22 — PLAN, ROADMAP, NOTES and `records/` live in this public repo with everything else (the
owner: "make them part of the repo as everything else"). They get the same privacy sweep as shipped
files: no names, paths, emails or server details.

## Backlog

Later, not scheduled. `- B<n> (date) text`; built → `→ <id>`, dropped → `✗ reason`. Newest first.

- B9 (2026-12-10) The cost hook writes after every reply, so at a phase merge the ledger has a row newer
  than the closing commit and `git checkout main` refuses; it was committed by hand at 2.1's merge. → 2.2
- B8 (2026-12-10) The reviewer flags any line in CLAUDE.md, the README or the phase file that the
  change under review makes false (doc drift caught where it is made; D16). → 2.2.5
- B7 (2026-12-10) Coding rule: edits go through the Edit tool, not regex or sed scripts; on Windows
  they lose escapes and skip CRLF files silently (seen in the usage report and in 2.1.2 here). → 2.2.5
- B6 (2026-12-10) Offer a worktree at session start when the boot brief lists another session active
  in this checkout within the last hour; older ones are listed only. Open: two worktrees each write
  `project-accounting.json`, a merge conflict to solve first. The rule existed; nothing made it act. → 2.2.4
- B5 (2026-12-10) Commit before handoff: the handoff hook's block reason never says commit, and the
  guard's parked message says "commit the handoff", a gitignored file. Fix both messages and the
  agreement's "Context is money" line. Reviewed work sat uncommitted in two sessions (usage report). → 2.2.1

- B4 (2026-11-22) Revisit plugin packaging if plugins gain rules, statusLine or settings support.
- B3 (2026-11-22) Ship a generic headless-browser verify skill: the agreement says "drive the real flow
  in the headless browser" but the package ships none. → 3.1.2
- B2 (2026-11-22) Uninstall mode reading the same file list as check. → 3.1.1
- B1 (2026-11-22) Optional board add-on: generalise board-sync and board-contract (owner and project
  as settings), off by default.

## Gotchas

### Packaging
- Content compares must ignore line endings: a Windows clone has CRLF where the repo has LF.
- A Claude Code plugin cannot ship CLAUDE.md, rules, statusLine, env or settings keys (D2).
- `setup.js` maps `$HOME/.claude` and `~/.claude` to the config dir only when that dir ends in
  `/.claude`; under a custom `CLAUDE_CONFIG_DIR` they would be a false "present".
- The package threshold (0.35) is the value in use, so the owner's install is exact with no kept clash.

### Hooks
- Test a hook against a captured real input from a long-lived session, not a hand-built one: three
  2.1.2 walks failed on inputs the unit tests never had (editor tag blocks, moved `cwd`, pruned state).
- `session_title` is set for any custom title, a hook's included; only a state file tells the owner's
  rename from the hook's own earlier name.
- A UserPromptSubmit `prompt` can start with editor-added blocks (`<browser_instruction>…`) before the
  typed text; match after skipping them.
- A session's `cwd` is not the project root once it has `cd`'d; a hook needing the records walks up to
  PLAN.md.
- `context-handoff-stop.js` deletes top-level files in `~/.claude/state` older than 7 days; state that
  must outlive a long break lives in a subfolder.
- Under Git Bash on Windows a POSIX `cwd` (`/d/...`) is unreadable by Node; hand tests use `pwd -W`.

### Tooling
- This machine has no Python or uv (`python` is the Store stub); browser checks run on Node
  Playwright from an npm-installed scratch folder (`verify-ui`).
- `/close-phase` gate 4's "this closing session not counted" assumes a separate closing session; when
  the phase ran in that same session, count its row up to the closing commit and say so (D19).
- `node --test tests/` fails on Node 24 (the dir is read as a module); use `node --test "tests/*.test.js"`.
- Claude Code's safety check refuses `rm -rf` on a variable or glob target: scratch walks use literal
  paths under the session scratchpad and delete files by name.
- A `Write` right after a shell edit of the same file is refused ("modified since read"): re-read first,
  and never let a commit message claim a file the diff does not hold.
- `/close-phase` order matters: Closure section first, Status `closed` last. The write guard freezes the
  file the moment Status says closed; set early, it freezes half-written.

# AGENTS.md — cloudflare-playwright

Phase 26 on the M5, 2027-01-01. The one checkout is `~/cloudflare-playwright`. This pull request adds this file. `PLAN.md` and the README standard sections are already on main. `CHANGELOG.md`, `wiki/HANDOFF.md`, and `wiki/ROADMAP.md` stay absent.

- Stop when the task is done, and stop on any unexpected state. Do not force, reset, or discard to get past it.
- Never push to `main`. Never force-push, amend, or rebase pushed work.
- Never push commits `0b1acd4e` or `d7cf6f42`.
- One checkout: `~/cloudflare-playwright`. Do not add a worktree or a lane folder.
- The grok TUI ignores `.mdc` rules and reads this file. A nested `AGENTS.md` wins over this one.
- This repo is a fork of `cloudflare/playwright`. Keep the upstream Apache-2.0 license.
- Pulls #2 and #3 stay skipped. Do not merge them from this docs pull.
- Live `wrangler` deploy stays HITL. Do not deploy unless the task names it.
- Do not bump the jest submodule pointer `855864e3`. That pointer stays SUBMODULE-DEFERRED.

Plan: `~/REPO-CONSOLIDATION-PLAN-2026-12-01-r3.md`. Status: `~/backups/r3/STATUS-r3.md`.
Repo plan: [PLAN.md](PLAN.md). Standards: [STANDARDS_SSOT.md](https://github.com/centexmsp/repository-restructuring/blob/07e6a646cdd5b6700846aac9d5d8b0fb0a42ec29/docs/STANDARDS_SSOT.md).

# PLAN: cloudflare-playwright

| Field | Value |
|---|---|
| Repo | centexmsp/cloudflare-playwright |
| Checkout | ~/cloudflare-playwright (only checkout; no worktrees, no lane folders) |
| Default branch | main |
| Owner | in81 |
| Lifecycle | active |
| Last reviewed | 2026-12-30 |
| Hub catalog row | [CENTEXMSP_GITHUB_ACCOUNT_REPO_CATALOG_SSOT.md](https://github.com/centexmsp/repository-restructuring/blob/edb1c489571927bae06648b17458cb5172349f35/docs/CENTEXMSP_GITHUB_ACCOUNT_REPO_CATALOG_SSOT.md#3-full-roster) section 3, row `cloudflare-playwright` |
| Consolidation plan | ~/REPO-CONSOLIDATION-PLAN-2026-12-01-r3.md |
| Consolidation status | ~/backups/r3/STATUS-r3.md |

## 1. Purpose
Playwright fork that works with Cloudflare Browser Rendering. See [README.md](README.md).

## 2. Standards and rules that apply
- Hub SSOT: [STANDARDS_SSOT.md](https://github.com/centexmsp/repository-restructuring/blob/edb1c489571927bae06648b17458cb5172349f35/docs/STANDARDS_SSOT.md) (L1), [CONSUMER_SSOT_BACKLINK_MINIMUM.md](https://github.com/centexmsp/repository-restructuring/blob/edb1c489571927bae06648b17458cb5172349f35/docs/CONSUMER_SSOT_BACKLINK_MINIMUM.md) (L2)
- One checkout: [REPO_HOME_ONE_CHECKOUT_SSOT.md](https://github.com/centexmsp/repository-restructuring/blob/edb1c489571927bae06648b17458cb5172349f35/docs/REPO_HOME_ONE_CHECKOUT_SSOT.md) (L3)
- Plan and README format: [PROJECT_PLAN_FILE_SSOT.md](https://github.com/centexmsp/repository-restructuring/blob/edb1c489571927bae06648b17458cb5172349f35/docs/PROJECT_PLAN_FILE_SSOT.md), [README_STANDARD_SSOT.md](https://github.com/centexmsp/repository-restructuring/blob/edb1c489571927bae06648b17458cb5172349f35/docs/README_STANDARD_SSOT.md)
- Repo-type standards: [STANDARDS_SSOT.md](https://github.com/centexmsp/repository-restructuring/blob/edb1c489571927bae06648b17458cb5172349f35/docs/STANDARDS_SSOT.md#1-code-quality-standards) (code quality); [STANDARDS_SSOT.md](https://github.com/centexmsp/repository-restructuring/blob/edb1c489571927bae06648b17458cb5172349f35/docs/STANDARDS_SSOT.md#2-security-standards) (security); [STANDARDS_SSOT.md](https://github.com/centexmsp/repository-restructuring/blob/edb1c489571927bae06648b17458cb5172349f35/docs/STANDARDS_SSOT.md#4-testing-standards) (testing); [LOCAL_PR_MERGE_EVIDENCE_SSOT.md](https://github.com/centexmsp/repository-restructuring/blob/edb1c489571927bae06648b17458cb5172349f35/docs/LOCAL_PR_MERGE_EVIDENCE_SSOT.md#1-freeze-holds-local-merge-freeze-hold-1) (1. Freeze holds (LOCAL-MERGE-FREEZE-HOLD-1))
- Rules: [cos-workqueue RULES.md](https://github.com/centexmsp/cos-workqueue/blob/1773baaff3abee5d5c6d59b09b9035d498dae5ca/RULES.md) (L4): [RUL-S04](https://github.com/centexmsp/cos-workqueue/blob/1773baaff3abee5d5c6d59b09b9035d498dae5ca/RULES.md#rul-s04) (owner yes for merges, deletes, deploys); [RUL-S10](https://github.com/centexmsp/cos-workqueue/blob/1773baaff3abee5d5c6d59b09b9035d498dae5ca/RULES.md#rul-s10) and [RUL-C100](https://github.com/centexmsp/cos-workqueue/blob/1773baaff3abee5d5c6d59b09b9035d498dae5ca/RULES.md#rul-c100) (secrets); [RUL-C89](https://github.com/centexmsp/cos-workqueue/blob/1773baaff3abee5d5c6d59b09b9035d498dae5ca/RULES.md#rul-c89) (disk floors)
- Docs: [README.md](README.md), [SECURITY.md](SECURITY.md), [LICENSE](LICENSE). `AGENTS.md`, `CHANGELOG.md`, `wiki/ROADMAP.md`, and `wiki/HANDOFF.md` are absent.

## 3. Current status
- 2026-12-30: this pull request adds PLAN.md and the README standard sections.
- Main head before this plan: `d6f378a3`. After this pull request merges, `~/cloudflare-playwright` on main carries this file.
- Version / last release: root `package.json` version `1.58.2`. `@cloudflare/playwright` package version `1.3.7-next`. README records upstream Playwright `1.58.2`.
- CI: `.github/workflows` holds the fork test, lint, and publish workflows. Hosted checks on this fork are active. Program hosted Actions stay frozen. Local merge evidence applies.
- Open PRs: this PLAN.md and README pull request adds these files. Pull #2 remains OPEN and is listed in SKIPPED-PRS.txt.
- 2026-12-30 GitHub read: open pull request #2. Latest merged pull is #4 at `d6f378a3`.
- Local-only work on the M5: 0 commits on no remote, 0 stashes.
- Untracked `.cursor/hooks/logs/policy-events.jsonl` and `playwright-vscode/` stay on disk. Pull #4 ignores those two paths.
- This repo is a fork of `cloudflare/playwright`. GitHub `isFork` is true. Parent is `cloudflare/playwright`.
- Documented `npm ci` succeeded on 2026-12-30 with Node 20.20.2. Log: `~/backups/r3/p24-playwright-npm-ci.txt`.
- Documented `git submodule update --init` succeeded on 2026-12-30. Log: `~/backups/r3/p24-playwright-submodule.txt`.
- Documented `cd packages/playwright-cloudflare && npm run build` succeeded on 2026-12-30 with Node 20.20.2. Log: `~/backups/r3/p24-playwright-cf-build.txt`.
- `npx wrangler dev --remote` was not run in this docs pull.
- Jest submodule `packages/playwright-cloudflare/submodules/jest` is recorded at `855864e3`. That pointer stays SUBMODULE-DEFERRED.
- LICENSE is Apache-2.0. Root `package.json` license is `Apache-2.0`. GitHub license is Apache-2.0.
- 2026-12-30 4:32 PM CT: pull #5 merged at `8b7b7353`. PLAN.md and the README standard sections are on main. Checkout `~/cloudflare-playwright` equals GitHub main. cloudflare-playwright-W2 is done.
- 2026-12-30 4:32 PM CT: this STEP DOCS pull request records pull #5. The earlier line that calls the PLAN.md and README pull current is retained history.
- 2026-12-30 4:32 PM CT: the GitHub-read bullet that named #4 as the latest merged pull is retained history. Latest merged pull is #5 at `8b7b7353`. Pull #2 remains OPEN and skipped.
- 2026-12-30 4:32 PM CT: the Open PRs bullet that called the PLAN.md and README pull the current docs update is retained history. Pull #5 merged. This STEP DOCS pull is the current docs update. Pull #2 remains OPEN and skipped.
- 2026-12-30 7:15 PM CT: pull #6 merged at `2aeb7772`. STEP DOCS is on main. Checkout `~/cloudflare-playwright` equals GitHub main. The earlier line that calls the STEP DOCS pull request current is retained history.
- 2026-12-30 7:15 PM CT: the bullet that named #5 as the latest merged pull is retained history. Latest merged pull is #6 at `2aeb7772`. Pull #2 remains OPEN and skipped.
- 2026-12-30 7:15 PM CT: the bullet that called the STEP DOCS pull the current docs update is retained history. Pull #6 merged. This follow-up docs pull is the current docs update. Pull #2 remains OPEN and skipped.
- 2027-01-01: this Phase 26 pull request adds `AGENTS.md`. The section 2 line that says `AGENTS.md` is absent is retained history.
- 2027-01-01: pull #7 merged at `af00c5c4`. Latest merged pull is #7. The 7:15 PM CT lines that name #6 as the latest merged pull are retained history. Pulls #2 and #3 remain OPEN and skipped.

## 4. Work orders (current)
ID format cloudflare-playwright-Wn. Priority P1-P5 ([STANDARDS_SSOT.md](https://github.com/centexmsp/repository-restructuring/blob/edb1c489571927bae06648b17458cb5172349f35/docs/STANDARDS_SSOT.md#13-work-ordering-standard-mandatory--2026-10-21) section 13). At most one is in progress.

| ID | Priority | Title | State (queued / in progress / review / done) | Acceptance (testable) | Branch / PR | Blocked on |
|---|---|---|---|---|---|---|
| cloudflare-playwright-W2 | P2 | Add PLAN.md (this file) and bring README to the 2026 template | review | PLAN.md and the README standard sections are on main | r3/m5/docs-p24-cloudflare-playwright-plan | none |
| cloudflare-playwright-W1 | P1 | Keep one checkout ~/cloudflare-playwright, current on main | queued | git status clean on main, 0 stashes, 0 commits off remote, no other checkout of this repo on disk | none | cloudflare-playwright-W2 |

The first work-order table in this section is retained history from the PLAN.md pull. The current work order is the later table in this section.

Current work order after pull #5:

| ID | Priority | Title | State (queued / in progress / review / done) | Acceptance (testable) | Branch / PR | Blocked on |
|---|---|---|---|---|---|---|
| cloudflare-playwright-W2 | P2 | Add PLAN.md (this file) and bring README to the 2026 template | done | PLAN.md and the README standard sections are on main `8b7b7353` | merged #5 | none |
| cloudflare-playwright-W1 | P1 | Keep one checkout ~/cloudflare-playwright, current on main | queued | git status clean on main, 0 stashes, 0 commits off remote, no other checkout of this repo on disk | none | none |

The work-order table after pull #5 is retained history. Current work order for Phase 26:

| ID | Priority | Title | State (queued / in progress / review / done) | Acceptance (testable) | Branch / PR | Blocked on |
|---|---|---|---|---|---|---|
| cloudflare-playwright-W1 | P1 | Keep one checkout ~/cloudflare-playwright, current on main | queued | git status clean on main, 0 stashes, 0 commits off remote, no other checkout of this repo on disk | none | none |
| cloudflare-playwright-W4 | P2 | Add AGENTS.md | review | AGENTS.md is on main and names the STOP, no-push, and one-checkout rules | r3/m5/docs-p26-cloudflare-playwright | none |

## 5. Pending work (queue, ordered)
| Pos | ID | Priority | Title | Why now / depends on |
|---|---|---|---|---|
| 1 | cloudflare-playwright-W2 | P2 | Add PLAN.md (this file) and bring README to the 2026 template | this pull request |
| 2 | cloudflare-playwright-W1 | P1 | Keep one checkout ~/cloudflare-playwright, current on main | cloudflare-playwright-W2 |
| 3 | cloudflare-playwright-W3 | P3 | Decide the jest submodule pointer `855864e3` | SUBMODULE-DEFERRED; in81 |

The first pending-work table in this section is retained history from the PLAN.md pull. The current pending work is the later table in this section.

Current pending work after pull #5, lower priority number first:

| Pos | ID | Priority | Title | Why now / depends on |
|---|---|---|---|---|
| 1 | cloudflare-playwright-W1 | P1 | Keep one checkout ~/cloudflare-playwright, current on main | W2 is done |
| 2 | cloudflare-playwright-W3 | P3 | Decide the jest submodule pointer `855864e3` | SUBMODULE-DEFERRED; in81 |

The pending-work table after pull #5 is retained history. Current pending work for Phase 26:

| Pos | ID | Priority | Title | Why now / depends on |
|---|---|---|---|---|
| 1 | cloudflare-playwright-W1 | P1 | Keep one checkout ~/cloudflare-playwright, current on main | W2 is done |
| 2 | cloudflare-playwright-W4 | P2 | Add AGENTS.md | Section D item 6 still requires AGENTS.md |
| 3 | cloudflare-playwright-W3 | P3 | Decide the jest submodule pointer `855864e3` | SUBMODULE-DEFERRED; in81 |

## 6. Decisions and risks
- Parallel lanes are retired (one checkout, one task at a time).
- 2026-12-30: lifecycle is recorded as active because the GitHub repo is not archived and the survivor checkout is in use. Purpose is taken from the GitHub description. License is Apache-2.0 from the LICENSE file and GitHub.
- no worktrees, no lane folders (phase 24)
- Pull #2 stays skipped. This docs pull does not merge it.
- Live `wrangler` deploy stays HITL. This docs pull does not deploy.

## 7. Cross-references (keep two-way)
- Hub catalog: [CENTEXMSP_GITHUB_ACCOUNT_REPO_CATALOG_SSOT.md](https://github.com/centexmsp/repository-restructuring/blob/edb1c489571927bae06648b17458cb5172349f35/docs/CENTEXMSP_GITHUB_ACCOUNT_REPO_CATALOG_SSOT.md#3-full-roster) section 3, row `cloudflare-playwright`
- Wiki: `wiki/ROADMAP.md` and `wiki/HANDOFF.md` are absent.
- Related repos: `cloudflare-puppeteer` is the sibling Cloudflare browser fork. `cloudflare-browser-isolation` is the Browser Isolation Worker.
- Rules: [cos-workqueue RULES.md](https://github.com/centexmsp/cos-workqueue/blob/1773baaff3abee5d5c6d59b09b9035d498dae5ca/RULES.md)
- Renames: none recorded. Upstream parent remains `cloudflare/playwright`.

## 8. Change log of this plan
- 2026-12-30: created from live repository facts in branch `r3/m5/docs-p24-cloudflare-playwright-plan`.
- 2026-12-30 4:32 PM CT: consolidation phase 24: merged #5; removed none; worktrees left: none. PLAN.md is on main `8b7b7353`.
- 2026-12-30 7:15 PM CT: consolidation phase 24: merged #5 and #6; removed none; worktrees left: none. Main is `2aeb7772`.
- 2027-01-01: consolidation phase 26: this pull request adds AGENTS.md; removed none; worktrees left: none.

Consolidation links: [STANDARDS_SSOT.md](https://github.com/centexmsp/repository-restructuring/blob/edb1c489571927bae06648b17458cb5172349f35/docs/STANDARDS_SSOT.md) (L1), [REPO_HOME_ONE_CHECKOUT_SSOT.md](https://github.com/centexmsp/repository-restructuring/blob/edb1c489571927bae06648b17458cb5172349f35/docs/REPO_HOME_ONE_CHECKOUT_SSOT.md) (L3), [cos-workqueue RULES.md](https://github.com/centexmsp/cos-workqueue/blob/1773baaff3abee5d5c6d59b09b9035d498dae5ca/RULES.md) (L4), catalog row [CENTEXMSP_GITHUB_ACCOUNT_REPO_CATALOG_SSOT.md](https://github.com/centexmsp/repository-restructuring/blob/edb1c489571927bae06648b17458cb5172349f35/docs/CENTEXMSP_GITHUB_ACCOUNT_REPO_CATALOG_SSOT.md#3-full-roster) section 3, row `cloudflare-playwright`.

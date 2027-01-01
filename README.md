# Playwright for Browser Run

> Playwright fork that works with Cloudflare Browser Rendering.

## Consolidation

Phase 24 on the M5, 2026-12-30. This pull request adds `PLAN.md` and the README standard sections. Checkout is `~/cloudflare-playwright`. Main before this branch is `d6f378a3`. Pull #4 ignored `.cursor/hooks/logs/` and `playwright-vscode/`. Those paths stay on disk. Pull #2 remains OPEN and is listed in SKIPPED-PRS.txt. Consolidation links: [STANDARDS_SSOT.md](https://github.com/centexmsp/repository-restructuring/blob/edb1c489571927bae06648b17458cb5172349f35/docs/STANDARDS_SSOT.md) (L1), [REPO_HOME_ONE_CHECKOUT_SSOT.md](https://github.com/centexmsp/repository-restructuring/blob/edb1c489571927bae06648b17458cb5172349f35/docs/REPO_HOME_ONE_CHECKOUT_SSOT.md) (L3), [cos-workqueue RULES.md](https://github.com/centexmsp/cos-workqueue/blob/1773baaff3abee5d5c6d59b09b9035d498dae5ca/RULES.md) (L4), catalog row [CENTEXMSP_GITHUB_ACCOUNT_REPO_CATALOG_SSOT.md](https://github.com/centexmsp/repository-restructuring/blob/edb1c489571927bae06648b17458cb5172349f35/docs/CENTEXMSP_GITHUB_ACCOUNT_REPO_CATALOG_SSOT.md#3-full-roster) section 3, row `cloudflare-playwright`. Plan: [PLAN.md](PLAN.md).

Phase 24 on the M5, 2026-12-30 4:32 PM CT. consolidation phase 24: merged #4 and #5; removed none; worktrees left: none. Main is `8b7b7353`. `PLAN.md` is on main. This STEP DOCS pull records that merge. The earlier Phase 24 paragraph that says this pull request adds `PLAN.md` is retained history from the PLAN.md pull.

Phase 24 on the M5, 2026-12-30 7:15 PM CT. consolidation phase 24: merged #4, #5, and #6; removed none; worktrees left: none. Main is `2aeb7772`. `PLAN.md` is on main. The 4:32 PM CT paragraph that says this STEP DOCS pull records the pull #5 merge is retained history. This follow-up docs pull records pull #6.

Phase 26 on the M5, 2027-01-01. This pull request adds `AGENTS.md`. The earlier PLAN.md line that says `AGENTS.md` is absent is retained history. The 7:15 PM CT paragraph that says main is `2aeb7772` is retained history. Pull #7 merged at `af00c5c4`. Checkout is `~/cloudflare-playwright`. Agent contract: [AGENTS.md](AGENTS.md). Pulls #2 and #3 stay skipped.

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/cloudflare/playwright/tree/main/packages/playwright-cloudflare/examples/todomvc)

Fork of [Playwright](https://github.com/microsoft/playwright/) that was modified to be compatible with [Cloudflare Workers](https://developers.cloudflare.com/workers/) and [Browser Run](https://developers.cloudflare.com/browser-rendering/) (formerly Browser Rendering).

🏷️ Upstream Playwright version: [1.58.2](https://github.com/microsoft/playwright/releases/tag/v1.58.2)

## Getting Started

Create a [Cloudflare Worker](https://developers.cloudflare.com/workers/get-started/guide/_)

```Shell
npm create cloudflare@latest -- cf-playwright-worker
```

## Installation

This package is released on npmjs.com at [@cloudflare/playwright](https://www.npmjs.com/package/@cloudflare/playwright). To install it in your project:

```Shell
npm i -s @cloudflare/playwright
```

## Configuration

📄 **Place this in `wrangler.toml`**

```toml
compatibility_flags = [ "nodejs_compat" ]
browser = { binding = "MYBROWSER" }
```

## Route selected browser requests through your Worker

Browser Run RPC bindings accept an `outboundByHost` map. Each value is a Worker
Fetcher created by the caller. Browser Run sends requests for that hostname to
the Fetcher, so the request can use the caller's authentication or private
network access.

```ts
const browser = await launch(env.MYBROWSER, {
  outboundByHost: {
    'app.example.com': ctx.exports.MyApp({ props: {} }),
  },
});
```

Create the Fetcher and launch the browser in the same Worker invocation. The
map carries live Worker capabilities and is not supported by URL endpoints or
legacy HTTP-only bindings.

## CDP Protocol Support

[Browser Run now has full CDP support](https://developers.cloudflare.com/changelog/post/2026-04-10-browser-rendering-cdp-endpoint/),
so starting with `@cloudflare/playwright` version 1.3.0, the library uses the
standard CDP (Chrome DevTools Protocol) internally to communicate with Browser
Run.

Everything should work the same way, but if you encounter any issues, please
[report them](https://github.com/cloudflare/playwright/issues). You can also
downgrade to a previous playwright version by using `compatibility_date` prior to
`2026-03-17` or by adding the `no_websocket_standard_binary_type` flag:

```toml
compatibility_date = "2026-03-16"
# or
compatibility_flags = ["nodejs_compat", "no_websocket_standard_binary_type", ...]
```

See [cloudflare/puppeteer#193](https://github.com/cloudflare/puppeteer/issues/193)
and [cloudflare/workerd#6442](https://github.com/cloudflare/workerd/issues/6442)
for details.

## Example

You can find a full running example here [Cloudflare Playwright running example](https://github.com/cloudflare/playwright/tree/main/packages/playwright-cloudflare/examples/todomvc)

### Screenshot

```js
import { launch } from '@cloudflare/playwright';

export default {
  async fetch(request, env): Promise<Response> {
    const browser = await launch(env.MYBROWSER);
    const page = await browser.newPage();

    await page.goto('https://demo.playwright.dev/todomvc');

    const TODO_ITEMS = [
        'buy some cheese',
        'feed the cat',
        'book a doctors appointment'
    ];

    const newTodo = page.getByPlaceholder('What needs to be done?');
    for (const item of TODO_ITEMS) {
        await newTodo.fill(item);
        await newTodo.press('Enter');
    }

    const img = await page.screenshot();
    await browser.close();

    return new Response(img, {
        headers: {
            'Content-Type': 'image/png',
        },
    });
  }
} satisfies ExportedHandler<Env>;
```

### Trace

```js
import fs from "fs";

import { launch } from "@cloudflare/playwright";

export default {
  async fetch(request, env): Promise<Response> {
    const browser = await launch(env.MYBROWSER);
    const page = await browser.newPage();

    await page.context().tracing.start({ screenshots: true, snapshots: true });

    // ... do something, screenshot for example

    // For now, fs only supports writing into /tmp
    await page.context().tracing.stop({ path: "/tmp/trace.zip" });
    await browser.close();
    const file = await fs.promises.readFile("/tmp/trace.zip");

    return new Response(file, {
      status: 200,
      headers: {
        "Content-Type": "application/zip",
      },
    });
  }
} satisfies ExportedHandler<Env>;
```

### Assertions

```js
import { launch } from "@cloudflare/playwright";
import { expect } from "@cloudflare/playwright/test";

export default {
  async fetch(request, env): Promise<Response> {
    const browser = await launch(env.MYBROWSER);
    const page = await browser.newPage();

    await page.goto("https://demo.playwright.dev/todomvc");

    const TODO_ITEMS = [
      "buy some cheese",
      "feed the cat",
      "book a doctors appointment",
    ];

    const newTodo = page.getByPlaceholder("What needs to be done?");
    for (const item of TODO_ITEMS) {
      await newTodo.fill(item);
      await newTodo.press("Enter");
    }

    await expect(page.getByTestId("todo-title")).toHaveCount(TODO_ITEMS.length);

    await Promise.all(
      TODO_ITEMS.map((value, index) =>
        expect(page.getByTestId("todo-title").nth(index)).toHaveText(value)
      )
    );
  }
} satisfies ExportedHandler<Env>;
```

# Contribute

## Build

To build Playwright for Cloudflare:

```sh
npm ci
git submodule update --init
cd packages/playwright-cloudflare
npm run build
```

## Run

To run the TodoMVC example:

- launch it with `wrangler`:

```sh
cd packages/playwright-cloudflare/examples/todomvc
npm ci
npx wrangler dev --remote
```

- press `b` to open the browser

## 🚧 Currently Unsupported Features

The following capabilities are not fully supported, but we’re actively working on them.

- [Playwright Test](https://playwright.dev/docs/test-configuration) except [Assertions](https://playwright.dev/docs/test-assertions)
- [Components](https://playwright.dev/docs/test-components)
- [Firefox](https://playwright.dev/docs/api/class-playwright#playwright-firefox), [Android](https://playwright.dev/docs/api/class-android) and [Electron](https://playwright.dev/docs/api/class-electron), as well as different versions of Chrome
- [Videos](https://playwright.dev/docs/videos)

This is **not an exhaustive list** — expect rapid changes as we work toward broader parity with the original feature set. You can also check [latest test results](https://playwright-full-test-report.pages.dev/) for a granular up to date list of the features that are fully supported

## Status
Lifecycle: active. Plan, current work orders, and pending work: [PLAN.md](PLAN.md). Default branch is `main`. This repo is a fork of `cloudflare/playwright`. Pull #2 remains OPEN and is listed in SKIPPED-PRS.txt. Live `wrangler` deploy stays HITL.

## Quickstart
On 2026-12-30, `npm ci`, `git submodule update --init`, and `cd packages/playwright-cloudflare && npm run build` succeeded with Node 20.20.2. Logs: `~/backups/r3/p24-playwright-npm-ci.txt`, `~/backups/r3/p24-playwright-submodule.txt`, `~/backups/r3/p24-playwright-cf-build.txt`. `npx wrangler dev --remote` was not run in this docs pull.

```bash
git clone git@github.com:centexmsp/cloudflare-playwright.git ~/cloudflare-playwright
cd ~/cloudflare-playwright
npm ci
git submodule update --init
cd packages/playwright-cloudflare
npm run build
```

## Layout
| Path | What lives there |
|---|---|
| packages/playwright-cloudflare/ | Cloudflare Playwright package and examples |
| packages/playwright-core/ | Playwright core used by the Cloudflare package |
| tests/ | library, page, MCP, and component tests |
| docs/ | Playwright documentation sources |
| LICENSE | Apache License 2.0 |
| PLAN.md | plan, work orders, pending work |
| AGENTS.md | agent contract |

## Configuration
Configuration names live in the retained Configuration section, in `packages/playwright-cloudflare/examples/todomvc/wrangler.toml`, and in `packages/playwright-cloudflare/examples/stagehand/wrangler.jsonc`. Secrets: 1Password CLI per [RUL-S10](https://github.com/centexmsp/cos-workqueue/blob/1773baaff3abee5d5c6d59b09b9035d498dae5ca/RULES.md#rul-s10) and [RUL-C100](https://github.com/centexmsp/cos-workqueue/blob/1773baaff3abee5d5c6d59b09b9035d498dae5ca/RULES.md#rul-c100); never in argv or env of staff tools.

## Testing
Documented commands: `npm ci`, `git submodule update --init`, and `cd packages/playwright-cloudflare && npm run build`. Those three commands succeeded on 2026-12-30 with Node 20.20.2. Coverage target: [STANDARDS_SSOT.md](https://github.com/centexmsp/repository-restructuring/blob/edb1c489571927bae06648b17458cb5172349f35/docs/STANDARDS_SSOT.md#4-testing-standards) section 4. Hosted checks on this fork are active. Program hosted Actions stay frozen; local merge evidence applies.

## Security
See [SECURITY.md](SECURITY.md). Secret handling follows [RUL-S10](https://github.com/centexmsp/cos-workqueue/blob/1773baaff3abee5d5c6d59b09b9035d498dae5ca/RULES.md#rul-s10) and [RUL-C100](https://github.com/centexmsp/cos-workqueue/blob/1773baaff3abee5d5c6d59b09b9035d498dae5ca/RULES.md#rul-c100). Live `wrangler` deploy stays HITL.

## Contributing
One checkout at `~/cloudflare-playwright`; no worktrees; one task at a time. Branch from `main`, open a small pull request, and wait for review.

## Standards and rules
- Program SSOT: [STANDARDS_SSOT.md](https://github.com/centexmsp/repository-restructuring/blob/edb1c489571927bae06648b17458cb5172349f35/docs/STANDARDS_SSOT.md), [CONSUMER_SSOT_BACKLINK_MINIMUM.md](https://github.com/centexmsp/repository-restructuring/blob/edb1c489571927bae06648b17458cb5172349f35/docs/CONSUMER_SSOT_BACKLINK_MINIMUM.md)
- One checkout: [REPO_HOME_ONE_CHECKOUT_SSOT.md](https://github.com/centexmsp/repository-restructuring/blob/edb1c489571927bae06648b17458cb5172349f35/docs/REPO_HOME_ONE_CHECKOUT_SSOT.md)
- Plan and README format: [PROJECT_PLAN_FILE_SSOT.md](https://github.com/centexmsp/repository-restructuring/blob/edb1c489571927bae06648b17458cb5172349f35/docs/PROJECT_PLAN_FILE_SSOT.md), [README_STANDARD_SSOT.md](https://github.com/centexmsp/repository-restructuring/blob/edb1c489571927bae06648b17458cb5172349f35/docs/README_STANDARD_SSOT.md)
- Rules that bind this repo: [cos-workqueue RULES.md](https://github.com/centexmsp/cos-workqueue/blob/1773baaff3abee5d5c6d59b09b9035d498dae5ca/RULES.md): [RUL-S04](https://github.com/centexmsp/cos-workqueue/blob/1773baaff3abee5d5c6d59b09b9035d498dae5ca/RULES.md#rul-s04), [RUL-S10](https://github.com/centexmsp/cos-workqueue/blob/1773baaff3abee5d5c6d59b09b9035d498dae5ca/RULES.md#rul-s10), [RUL-C100](https://github.com/centexmsp/cos-workqueue/blob/1773baaff3abee5d5c6d59b09b9035d498dae5ca/RULES.md#rul-c100), [RUL-C89](https://github.com/centexmsp/cos-workqueue/blob/1773baaff3abee5d5c6d59b09b9035d498dae5ca/RULES.md#rul-c89)
- Hub catalog row: [CENTEXMSP_GITHUB_ACCOUNT_REPO_CATALOG_SSOT.md](https://github.com/centexmsp/repository-restructuring/blob/edb1c489571927bae06648b17458cb5172349f35/docs/CENTEXMSP_GITHUB_ACCOUNT_REPO_CATALOG_SSOT.md#3-full-roster) section 3, row `cloudflare-playwright`

## Related repositories
`cloudflare-puppeteer` is the sibling Cloudflare browser fork. `cloudflare-browser-isolation` is the Browser Isolation Worker.

## License
Apache-2.0. The `LICENSE` file is Apache License 2.0. Root `package.json` license is `Apache-2.0`. GitHub license is Apache-2.0.

## Maintainers
in81 (owner).

## Docs-lint checklist
- [x] Purpose line, status, and quickstart (`npm ci`, submodule init, and Cloudflare package build succeeded on 2026-12-30)
- [x] Layout table, config names only, testing, security, contributing
- [x] Standards and rules block with links
- [x] PLAN.md exists and is linked
- [ ] Related repos link back (the sibling fork and Browser Isolation Worker are recorded here; those repos do not yet record this consumer)
- [x] No secrets

# Swag Labs QA take-home

Manual testing, Playwright automation and a GitHub Actions pipeline for [Swag Labs](https://www.saucedemo.com).

## 1. Install, run and open the report

Requirements: Node.js 20+ (CI uses 22).

```bash
npm ci
npx playwright install --with-deps chromium firefox
cp .env.example .env        # then set SAUCE_PASSWORD to the password shown on the login page
```

| Command | What it does |
|---|---|
| `npm test` | Full suite on Chromium and Firefox |
| `npm run test:smoke` | Only tests tagged `@smoke` |
| `npm run report` | Opens the last HTML report |

Run one browser: `npx playwright test --project=chromium`. Debug a failure: `npx playwright show-trace test-results/<test>/trace.zip`.

## 2. Project structure

```
manual/                     Part 1: test plan, test cases, bug reports, session notes, release call, evidence/
tests/
  auth.setup.js             Logs in once as standard_user and saves storageState to .auth/
  fixtures.js               Custom `test` that injects the page objects
  pages/                    Page objects: LoginPage, InventoryPage, CartPage, CheckoutPage, Header
  test-data/                login.json, checkout.json (data-driven cases)
  *.spec.js                 login, sorting, cart, checkout, checkout-validation, known-defect, smoke
playwright.config.js        baseURL, browsers, retries, reporters, trace/screenshot settings
.github/workflows/          CI pipeline
```

## 3. Key design decisions and trade-offs

- **JavaScript instead of TypeScript.** The project started in JavaScript (CommonJS) and the suite is small, so adding a TypeScript build step, `tsconfig` and type packages would add setup without catching many real bugs here. Trade-off: no compile-time checks on page object APIs; I'd move to TypeScript as the suite and team grow.
- **Page Object Model + custom fixtures.** Page objects hold locators and actions; `tests/fixtures.js` creates them per test so specs read as steps and don't repeat `new XPage(page)`.
- **Locators:** `data-test` attributes via `getByTestId` (configured with `testIdAttribute: 'data-test'`), plus `getByRole` for buttons inside a product card. No CSS/XPath chains.
- **Login once:** the `setup` project logs in as `standard_user` and saves `storageState`; Chromium and Firefox projects reuse it. Login and known-defect tests clear the state because they must use the login form.
- **Waiting:** only Playwright auto-waiting and web-first assertions (`toHaveText`, `toHaveURL`). No fixed sleeps.
- **Independence:** every test opens its own browser context and builds its own cart, so tests run in any order and in parallel (`fullyParallel: true`).
- **Data-driven:** login and checkout validation read cases from JSON and assert the exact error text.
- **Money assertions:** item total and total are compared with `toBeCloseTo(x, 2)` (to the cent), because the site itself can show floating-point noise (BUG-09).
- **Config and secrets:** `baseURL` from `BASE_URL` (defaults to saucedemo.com); password only from `SAUCE_PASSWORD` (`.env` locally, a GitHub secret in CI). `.env` is git-ignored.
- **Debugging:** HTML report always; screenshot on failure; trace kept on failure (`retain-on-failure`), so a trace exists even locally where there are no retries.
- **Known defect with `test.fail()`:** `tests/known-defect.spec.js` asserts the *correct* behaviour for BUG-02 (problem_user can't enter a last name). `test.fail()` tells Playwright the test is expected to fail, so the suite stays green while the bug exists, the bug stays visible in the report, and as soon as it is fixed the test "unexpectedly passes" and turns red, reminding us to remove the marker. Skipping it would hide the bug; letting it fail would make the pipeline permanently red and train people to ignore failures.

## 4. Test results

Run locally on Chromium with Playwright 1.66.0: **16 tests + setup pass**, of which 1 is the expected failure.

| Spec | Tests | Tag | Result |
|---|---|---|---|
| login (data-driven, 5 cases) | 5 | 1 `@smoke`, 4 `@regression` | Pass |
| smoke (Products page loads) | 1 | `@smoke` | Pass |
| sorting (4 options) | 4 | `@regression` | Pass |
| cart (add 3, remove 1) | 1 | `@regression` | Pass |
| checkout end to end (2 products) | 1 | `@smoke` | Pass |
| checkout validation (3 cases) | 3 | `@regression` | Pass |
| known defect BUG-02 | 1 | `@regression` | Fails on purpose (`test.fail()`), reported as expected |

The same suite runs on Firefox in CI.

## CI pipeline

`.github/workflows/playwright.yml`:
- **Triggers:** PRs to `main` (smoke only), pushes to `main` and nightly at 02:00 IST (full suite), and a manual **Run workflow** button.
- **Setup:** `npm ci` with npm cache (`actions/setup-node`), then `npx playwright install --with-deps <browser>`.
- **Speed: browser matrix, not sharding.** Chromium and Firefox run as two parallel jobs. The suite runs in seconds per browser, so sharding would add report merging for no real gain; the matrix also gives a clear per-browser result. If the suite grew to several minutes I'd add `--shard` inside each browser job.
- **Reports:** the HTML report and `test-results/` (traces, screenshots) are uploaded as artifacts on every run that isn't cancelled, including failures.
- **Retries:** 2 in CI, 0 locally (`playwright.config.js`). A failing test fails the job.
- **Secrets:** `SAUCE_PASSWORD` comes from **Settings → Secrets and variables → Actions**; nothing secret is in the workflow file.

### Spotting and handling a flaky test
Because CI retries twice, a test that fails and then passes on retry is reported as **flaky** in the HTML report and job summary, so flakiness is visible without turning the build red. I'd check the trace from the failed attempt to find the cause (usually a race, shared state or test data, or a slow third-party call), fix the root cause rather than adding waits, and if it can't be fixed right away, mark it with `test.fixme()` plus a ticket so it doesn't erode trust in the pipeline. Running the test with `--repeat-each=20` locally confirms the fix.

## 5. What I'd automate next, and what stays manual

- **Next:** Logout and Reset App State (TC-20, TC-21), cart persistence (TC-13), the protected-page redirect (TC-06), and more defect checks for problem_user / error_user.
- **Keep manual:** visual and layout judgement (visual_user styling, mobile layout), boundary inputs with unusual characters (TC-18) and exploratory sessions, because they need human judgement or change often, so automation would be costly and brittle.

## 6. Working with developers in a two-week sprint

- Join refinement to agree acceptance criteria and test ideas before coding starts (three amigos).
- Write test cases and page-object stubs while the feature is being built; pair with the developer on `data-test` attributes.
- Test each story as soon as it reaches a test environment, not at the end of the sprint; the smoke suite on every PR catches regressions early.
- Automate a story's key path in the same sprint it is built, as part of the definition of done.
- Keep the last days for exploratory and regression testing, not first-pass testing.

## 7. Known limitations and what I'd do differently

- JavaScript without type checking (see section 3).
- No WebKit or mobile viewport projects yet.
- Checkout validation tests start directly on checkout step one rather than going through the cart; that is faster but skips the cart step.
- The exploratory session didn't cover visual_user layout, product detail pages or the side menu for non-standard accounts (see `manual/session-notes.md`).
- performance_glitch_user's slowness wasn't reproduced in my session.

## 8. Time spent and AI use

| Part | Time |
|---|---|
| 1. Manual testing (plan, cases, exploratory session, bugs, release call) | ~1 h 45 min |
| 2. Playwright automation | ~2 h 45 min |
| 3. CI pipeline | ~1 h |
| 4. README and reflection | ~30 min |
| **Total** | **~6 h** |

**AI use:** An AI assistant (Claude) helped draft the manual documents, the new page objects and specs, the GitHub Actions workflow and this README, and helped script the exploratory checks that captured bug evidence. I reviewed, ran and adjusted all of it, and I can explain and change any part of it.

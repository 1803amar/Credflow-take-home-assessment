# Test plan: Swag Labs release

**Application:** https://www.saucedemo.com · **Baseline account:** `standard_user`

## Scope
| In scope | Why |
|---|---|
| Login (all 6 accounts) | Gate to every other flow |
| Product list and sorting (4 options) | First thing every buyer uses |
| Product detail page | Path to add-to-cart |
| Cart (add, remove, badge) | Directly drives revenue |
| Checkout (3 steps, validation, totals) | Revenue and money correctness |
| Side menu (All Items, Logout, Reset App State) | Session and state handling |

| Out of scope | Why |
|---|---|
| Load, stress and performance benchmarking | Shared public demo site; the brief forbids load testing |
| Payment gateway, shipping, real orders | Not implemented in the demo (payment info is static) |
| Social links in the footer | External sites, not owned by the product |
| Security / penetration testing | Needs a dedicated environment and permission |

## Approach
- **Scripted:** 20 written test cases (`test-cases.md`) on `standard_user`, positive, negative and boundary.
- **Exploratory:** a time-boxed session with the non-standard accounts, comparing each against `standard_user` (`session-notes.md`).
- **Negative:** empty and wrong credentials, locked user, missing checkout fields.
- **Automation:** stable, high-value flows in Playwright, smoke subset on every PR, full suite on main and nightly.
- **Cross-browser:** the automated suite runs on Chromium and Firefox in CI.

## Top risks
1. A user cannot finish an order (Finish/Continue broken) → direct revenue loss.
2. Wrong prices or totals shown → wrong charges, refunds, legal exposure.
3. Add to cart / remove silently fails → lost sales, wrong orders.
4. Login fails or locked users get in → nobody can buy, or access control is broken.
5. Sorting or product data wrong → buyers can't find or trust products.

## Entry criteria
- Build deployed to the test environment and reachable.
- Test accounts and the shared password available.
- Smoke suite green on the build.

## Exit criteria ("done")
- All planned test cases executed; results recorded.
- No open Critical or P1 bugs; Major bugs have an agreed decision (fix or accept).
- Automated suite green on Chromium and Firefox (apart from known defects marked `test.fail()`).
- Release call written (`release-call.md`).

## Browsers and devices
- **Chrome (Chromium) and Firefox on desktop:** together the large majority of desktop traffic, and two different engines (Blink, Gecko) catch engine-specific bugs.
- **Safari / WebKit:** optional; would add next for macOS and iOS users.
- **Mobile viewport (e.g. 390×844):** manual spot-check of cart and checkout layout, since the site is responsive and mobile buyers are common.

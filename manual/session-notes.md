# Exploratory session notes

- **Charter:** compare each non-standard account with standard_user across login, product list, sorting, cart and checkout; look for functional, data and visual differences.
- **Duration:** about 45 minutes (see README time table).
- **How:** walked through each flow per account using a small Playwright script (headless Chromium) that recorded badge counts, prices, image sources, form values and browser dialogs, and captured screenshots into `evidence/`. Each difference from standard_user was then written up as a bug.

| Account | Explored | Found |
|---|---|---|
| problem_user | product list, sorting, add/remove, checkout form | BUG-01, BUG-02, BUG-03, BUG-04 |
| error_user | sorting, add/remove, checkout form, finish | BUG-04, BUG-05, BUG-06, BUG-07 |
| visual_user | product list, cart, checkout | BUG-08 |
| performance_glitch_user | login, product list, checkout | No defect reproduced: login took ~0.4–0.7 s in this session, same as standard_user. Worth re-checking on a slower network. |
| standard_user (baseline) | checkout totals | BUG-09 |

## Not covered (would do next)
- visual_user layout checks (alignment of cart icon and buttons) with a side-by-side or visual diff against standard_user.
- Product detail pages for every account.
- Side menu (Reset App State, About, Logout) with non-standard accounts.
- Firefox and mobile viewport for the bugs above.
- performance_glitch_user timings across several runs.

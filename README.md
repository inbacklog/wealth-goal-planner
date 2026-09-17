# Wealth Goal Planner

A small, dependency-free investment-goal **scenario calculator**. Greek by default, English with one click. Designed for people who want to understand the effect of starting capital, regular contributions and time without building a spreadsheet.

**Deployment destination:** https://inbacklog.github.io/wealth-goal-planner/
This source bundle does not by itself publish the site. Follow [START_HERE_EL.md](START_HERE_EL.md) for simple Greek upload instructions.

## What is included

- Time to target, resolved to the first crossing month.
- Required monthly or annual starting contribution for a chosen deadline.
- Genuine month-end versus year-end cash flows.
- Instant results, projected growth chart, checkpoints and a clickable scenario matrix.
- Initial capital plus contributions separated from signed investment gain/loss.
- Optional inflation-adjusted target, annual proportional fees, and annual contribution growth/reduction.
- Four explicitly saved scenarios in local browser storage, separate from other inbacklog apps.
- Shareable assumptions encoded in the URL fragment (`#...`).
- Year-by-year table and UTF-8 CSV export.
- Greek/English, light/dark theme, mobile quick-result bar and native accessible controls.
- Installable PWA structure and versioned offline application shell.
- A discreet lower-right coffee button linking to `https://buymeacoffee.com/inbacklog`, the same destination used by the Databricks study app.
- No backend, build step, API keys, imported fonts, chart libraries, trackers or analytics.

## Run it

For ordinary use, open `index.html` in a desktop browser, keeping the other files alongside it. Some browsers restrict local file features; the separately supplied standalone HTML is the convenient local preview. PWA install/offline caching requires HTTPS (or localhost), not a `file://` URL.

For a developer preview:

```bash
python -m http.server 8000
```

Visit `http://localhost:8000`. This is optional — no local server is needed for GitHub Pages.

## GitHub Pages (no build)

Upload the **contents** of this folder to the root of `inbacklog/wealth-goal-planner`, then:

`Settings → Pages → Deploy from a branch → main → / (root) → Save`

Do not upload the ZIP itself. Do not nest `index.html` inside another folder. No deployment YAML is required.

## Calculation contract

Inputs are effective annual percentages; 7 means 7%, not 0.07. The default 7% is only an editable hypothetical input, **not** an expected market return or recommended planning rate. Default money inputs are €500,000 target, €50,000 initial, €500 monthly.

Let `r` be the assumed effective annual gross total return and `f` the annual proportional fee, expressed as decimals. Monthly growth factor:

```text
q = ((1 + r) * (1 - f)) ** (1 / 12)
balance[m] = balance[m-1] * q + payment[m]
```

All investment income is assumed reinvested. Fees are modelled as a proportional annual drag spread over each month; this is not the billing schedule of a particular broker/fund. Do not deduct fees twice when choosing the gross-return input.

Monthly contributions are paid after each month's growth. Annual contributions are paid after growth at months 12, 24, etc. Switching frequency preserves the approximate first-year cash total (rounded to cents), but changes cash-flow timing. Annual step-up starts in year two. No withdrawals or taxes are modelled.

The time-to-goal mode stops at the first month where the balance meets/exceeds the target, up to `maxYears` (1–100 years; default 60). A missed search horizon does not prove impossibility. The final deposit can overshoot the target. Equal percentage assumptions need not reproduce earlier annual-table approximations exactly: this app follows discrete contribution timing.

The inverse mode computes the contribution required to fund the **terminal balance at the chosen deadline**, not merely to touch the target at some earlier point. The future value is linear in the starting contribution; the engine independently accumulates its unit-payment coefficient to avoid cancellation error. The payment is rounded UP to cents. The result is then projected to the full deadline.

With inflation adjustment enabled:

```text
nominalTarget[m] = targetToday * (1 + inflation) ** (m / 12)
realBalance[m] = nominalBalance[m] / (1 + inflation) ** (m / 12)
```

The chart, deposits, and gain/loss stay nominal. The balance card additionally displays purchasing power today. With inflation adjustment disabled, the target is fixed nominal and the disabled inflation input does not affect it.

Main results are month-resolved. The scenario matrix rounds years to one decimal; the detailed table can end with a partial year. Negative gains remain visible.

### Limits

Target: €1 to €1 billion. Initial capital and contributions: €0 to €1 billion per payment. Return: −50% to +50%. Annual fees: 0% to 10%. Inflation: 0% to 15%. Annual contribution change: −20% to +20%. Horizon: 1–100 whole years. These are computational limits, not financial recommendations.

No volatility simulation, probabilities, sequence-of-return forecasts, taxes, specific investments or exchange-rate assumptions are included. A constant return is not a real market path. This is not financial, tax or investment advice.

## Privacy

Calculations happen in the browser. Only language/theme and explicitly saved scenarios use localStorage, with `wealth-goal-planner:`-prefixed keys. No account or application server exists. Browser storage availability/retention varies. The GitHub Pages host can retain standard access logs.

Shared amounts are in the URL fragment, not the HTTP request, but are readable by anyone holding the link. They are not encrypted. A coffee link opens an external service only after a click. No Buy Me a Coffee widget/tracking script is embedded.

## Files

```text
index.html              Semantic interface
styles.css              Responsive themes and components
engine.js               Pure calculation functions; browser + Node compatible
app.js                  UI, translations, local saves, sharing, SVG chart, CSV
sw.js                   Scope-specific versioned offline cache
manifest.webmanifest    PWA identity and relative paths
assets/                 Locally generated SVG/PNG app icons
START_HERE_EL.md         Non-technical upload guide
QA_REPORT.md            Test coverage and limitations
tests/engine.test.js     Numerical tests, including randomized cases
tests/offline.test.js    Mocked service-worker/cache and packaging checks
tests/browser.test.py   In-memory Chromium interaction/layout tests
```

## Tests (optional for developers)

No package installation is needed to run the app. Node is only needed to run these development tests:

```bash
node tests/engine.test.js
node tests/offline.test.js
```

Browser test prerequisites: Python, Playwright, and a Chromium executable. It uses in-memory HTML and a storage test double, so it can run without network navigation:

```bash
CHROMIUM_PATH=/usr/bin/chromium python tests/browser.test.py
```

For a real deployment smoke test, separately verify the HTTPS URL, saved scenarios across reloads, native mobile sharing, PWA installation, and offline reopen after initial caching. Browser emulation does not replace a physical-device test.

## Updating the offline app

When editing shipped assets, increment `VERSION` in `sw.js`. Installation caches a complete new release. The new worker waits for old app tabs/windows to close; reopening online activates the new release. This prevents mixing JS/CSS from different versions. The cache name includes this app's scope, and activation only removes this app's older caches. It never deletes another inbacklog app's cache.

## Primary references

- [GitHub Pages publishing](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)
- [GitHub file upload](https://docs.github.com/en/repositories/working-with-files/managing-files/adding-a-file-to-a-repository)
- [MDN: making PWAs installable](https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps/Guides/Making_PWAs_installable)
- [MDN: offline operation](https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps/Guides/Offline_and_background_operation)
- [Investor.gov compound-interest calculator](https://www.investor.gov/financial-tools-calculators/calculators/compound-interest-calculator) — general educational reference; this app has its own implementation and cash-flow assumptions.

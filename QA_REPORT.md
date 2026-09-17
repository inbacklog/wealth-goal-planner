# QA report — v1.1.0

## Executed checks

**29 numerical test groups passed**, including 200 seeded randomized inverse cases.

Coverage: initial target already met; no starting capital/contributions; zero and negative returns; effective annual compounding; monthly and annual annuity agreement against closed-form formulas; correct contribution timing; annual step-up in both payment modes; signed losses; multiplicative fee drag; inflation-adjusted target; inverse funding at the deadline (including negative returns); rounding up to cents; invalid input rejection; partial-year export; monotonicity checks; finite output at allowed extremes.

**51 browser interaction/layout checks passed** in headless Chromium, with no JavaScript page errors.

Coverage: Greek/English; light/dark; instant input updates; preset buttons; actual annual/monthly payment switching; inverse mode; fees/inflation/contribution growth; negative gains; non-reached horizons; already-reached target; blank/negative input rejection; reset; clickable matrix; saving/loading/deleting scenarios; duplicate protection; share-link creation and same-document hash restoration; invalid link handling; coffee destination; dialog Escape handling; methodology and installation instructions; CSV download; no document-level horizontal overflow in both modes at 1440, 1280, 844, 768, 390, 360 and 320 pixels.

Browser tests render the real HTML/CSS/JS in memory and use a localStorage test double. They do not access the remote site. Responsive viewport emulation is not testing on physical iPhone/Android hardware. Browser persistence across real reloads and native share-sheet behaviour still need a deployment smoke test.

**9 offline/packaging unit checks passed** using a mocked Cache API.

Coverage: all shell files exist; pre-cache; offline navigation and JavaScript; query-tolerant asset lookup; preservation of unrelated caches; isolation from other inbacklog applications; external donation requests excluded; non-GET requests excluded; manifest relative scope and required icon sizes.

The service-worker tests do not claim that an actual device installed the PWA. Real HTTPS install, activation and offline reopening must be checked after publication.

## Visual inspection

The generated browser screenshots were inspected for readable layout, aligned controls, correct chart endpoints, signed metrics, light/dark appearance, mobile spacing, a narrow sticky scenario-label column and horizontal-scroll guidance. The coffee icon is fixed at the lower right; the compact mobile result bar leaves room for it.

## Verified integration

The donation destination was read from the existing `inbacklog/databricks-genai-cert-prep-app` source:

`https://buymeacoffee.com/inbacklog`

No repository commits, settings changes or deployment were performed. This is a ready-to-upload source package, not a published-site confirmation.

## Post-deployment smoke test

1. Confirm the public HTTPS link loads all assets.
2. Change the target, starting capital, contribution and return; verify updates.
3. Share a scenario and open its link on a second device.
4. Save a scenario and confirm it persists after a normal browser reload.
5. Verify the coffee link opens the intended profile.
6. Install from a supported browser and test offline reopening after online caching.
7. For a future version, increment `sw.js` VERSION, close old app tabs, then reopen online.

## Model limitations

Illustrative constant returns, not forecasts. No probability of success, market volatility simulation, taxes, withdrawals or personal suitability assessment. Long-term rates, fees and inflation are user assumptions. Main timing uses discrete months and end-of-period contributions, so outputs can differ from continuous-time or annually interpolated tables.

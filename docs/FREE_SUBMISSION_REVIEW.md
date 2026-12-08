> Historical workflow: as of December 8, 2026, new free completions are closed (HTTP 410). App assessment requires $20 through the existing Stripe checkout. Existing free requests retain their original terms and history. Free-flow checks below describe the previous experiment; see SITE_OPERATIONS.md for current intake.

# Free submission review and December 4 checkpoint

Prepared December 1, 2026. Local implementation only; owner review precedes commit/push and rollout. No migration, historical reclassification, payment/refund deletion or live analytics configuration is included.

## Preview from the Android Studio Terminal

Use PowerShell in the existing repository. First run:

```powershell
Set-Location 'C:\dev\projects\workout_app_index'
npm.cmd test
npm.cmd run lint
npm.cmd run build -- --webpack
```

For an isolated preview with no live request writes or email, use the existing demo emulator configuration. This is not a new cloud project. Terminal 1:

```powershell
Set-Location 'C:\dev\projects\workout_app_index'
firebase.cmd emulators:start --only firestore --project demo-wai-commerce --config firebase.commerce-test.json
```

Terminal 2:

```powershell
Set-Location 'C:\dev\projects\workout_app_index'
$env:FIRESTORE_EMULATOR_HOST='127.0.0.1:8089'
$env:GCLOUD_PROJECT='demo-wai-commerce'
$env:SUBMISSION_NOTIFICATION_EMAIL='internal-test@example.invalid'
$env:RESEND_API_KEY=''
$env:SUBMISSION_NOTIFICATION_FROM=''
$env:WAI_CHECKOUT_ENABLED='false'
npm.cmd run dev -- --port 3017 --webpack
```

Open `http://localhost:3017/submit-app`. Leave both terminals running. Stop with Ctrl+C, then close the test terminals so their environment overrides do not carry into normal work. Do not replace `.env.local`.

Optional HTTP/emulator checks in Terminal 3:

```powershell
Set-Location 'C:\dev\projects\workout_app_index'
$env:FIRESTORE_EMULATOR_HOST='127.0.0.1:8089'
$env:GCLOUD_PROJECT='demo-wai-commerce'
npm.cmd run test:commerce
```

## Browser checklist

1. **Free:** First page says submission is free and explains queue limits. Enter a clearly marked internal test app once, save details, then choose Submit for free. Confirm the completion message, no payment requirement, and no promised testing/publication/response deadline. Reload: the same request resumes its confirmation. Starting a different submission clears only the browser capability; it does not delete the saved record. In admin, free completion differs from Details saved/no completed choice, and the request still needs research rather than appearing as completed admin work.
2. **Paid:** Save another test app, select Expedite assessment — $20, check the five-business-day/access conditions, full-refund and publication terms, and terms checkbox. In the isolated configuration checkout is intentionally unavailable; free/service paths must still work. Full embedded payment verification requires your existing **Stripe sandbox** configuration in a separate local preview, with checkout enabled and matching `pk_test_`/`sk_test_` and sandbox webhook secret as described in `DEPLOYMENT.md`. Do not run a real charge. In sandbox, verify terms are required, checkout displays $20 USD, cancel retains the same details, successful payment is confirmed by server reconciliation, and a free-to-paid upgrade retains the free-completion timestamp. Refunds remain recorded rather than clearing purchase history.
3. **Larger service:** Save another test app, select exactly one larger service, submit the inquiry and confirm its saved message. Reload/back retains the details and selected service; no payment, signed agreement or publication is inferred. Existing service requests and subsequent paid orders remain separate history.
4. **Reporting/privacy:** With consent denied, free completion still works and no custom funnel events fire. With consent granted and analytics ready, new events use developer-2; `submission_completed` remains a details-save event and `submission_free_completed` is the explicit free action. No contact fields, free text, cookie secrets or payment credentials go to GA. Repeat free clicks/refresh preserve the original timestamp and do not create another request/order. Inspect `/admin/reports?includeTest=true` for emulator data using dates covering the test; normal reporting excludes tests. Owner login is still required.

## December 4 comparison

- Record the actual release timestamp after owner-authorized rollout; the commit/build date is not evidence of deployment. Compare equal UTC windows before/after, and show raw counts because the post-release sample may be very small.
- **All traffic:** `/admin/reports?start=2026-12-01&end=2026-12-04` (or its authenticated JSON API) shows saved requests, free completions, paid orders, refunds and requests with no completed choice. Use a matching pre-release range as appropriate. These totals include nonconsenting developers; do not divide them by GA pageviews. Test data is excluded by default. Reconciled paid orders include historical refunded purchases; report gross/refund/net separately and exclude owner-funded tests from external business validation.
- **Comparable traffic:** Run the prepared, bounded `reporting/ga4_submission_funnel.sql` after verifying stream/export availability, dry-running and setting a bytes cap. Supply the actual release timestamp and identical date bounds. It reports consented submission pageviews, saved requests, explicit free completions and server-confirmed purchase events using the same first-user source/medium definitions. Compare matching source/medium groups; do not substitute GSC organic impressions for all-source submission visits. A missing source is unknown, not assumed organic/direct. Browser purchase events are not accounting orders. Apply already-configured internal-traffic exclusions consistently; do not claim historical tests can all be removed from GA if those filters were absent.
- Pageviews are views, not unique developers; offer-step history changes/reloads may add views. New completions can belong to earlier saves. Use the existing seven-day request-cohort query/report for matured conversion analysis. Free and paid completion totals can overlap when a developer upgrades; exclusive seven-day outcomes prioritize purchase/inquiry before free-only. Saved/no completed choice means unfinished or unknown, not proven abandonment.
- December 4 is an early checkpoint: a rollout during December 1–4 cannot produce mature seven-day cohorts by December 4. Show pending cohorts and coverage limitations; historical page-one saves cannot be reconstructed as completed free submissions. Analytics can be missing because of consent, blockers, tag readiness or export delay. No live data/export arrival is verified by this implementation.

The free action only appends `freeSubmittedAt` to an authorized existing app request. It does not alter payment/refund amounts, service history, publication or owner decisions. Historical records are preserved; no backfill is run.

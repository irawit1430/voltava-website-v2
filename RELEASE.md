# Voltava website release and rollback

Keep production on hold until the founder approves the exact commit, deployment target and evidence. The review branch is based on scooter-home at 7b0ee03, the merged energy homepage tree. Confirm this is the intended Vision 2036 revision. The live Cloud article and its cover were recovered from voltava.in because they were absent from that tree.

## Review

1. Use Node 24 with the lockfile. Run `npm ci`, `npm run lint` and `npm run build`. This is a static Next export in out. The package deploy script targets GitHub Pages. Do not use it for Firebase.
2. Serve a disposable copy of out with clean URLs at localhost port 3000. With Python Playwright and Chromium on PATH, run `python tests/release.py`. The test writes screenshots to out/review, so rebuild from a clean checkout before publishing. Run Lighthouse on the export without preview-only noindex headers.
3. Resolve JavaScript type diagnostics. Review product targets, scooter availability, jobs and facility status with the founder. Check full navigation, responsive layouts, external destinations, keyboard control and the live URL inventory. Compare sitemap and canonical URLs. Confirm /contact.html and /contact/ redirect to /contact, and verify www and HTTP behavior on the actual host.
4. The shared form posts to Web3Forms. With corporate administration (voltava.one@gmail.com), verify the key owner, authorised recipient gaurav@voltava.in, processor terms, access controls, encryption, retention, deletion and abuse protection. Require recorded evidence of receipt and protected storage for synthetic OEM, dealer, BESS, careers and partnership tests. Intercepted browser tests cannot establish these. No database rules or mail configuration are deployed by this procedure.
5. Confirm voltava-1 and the Hosting site bound to voltava.in in Firebase. Both local aliases point to the same project. For an authorised Firebase preview, use `firebase hosting:channel:deploy vision-review --expires 7d --project voltava-1` from the clean build. Verify the generated preview URL, redirects and asset caching. Keep production data and real submissions out of preview tests.

## Approved release only

Record the current live Hosting release ID, site, timestamp and known-good build. After founder approval, verify the Git SHA and the previous release is available for rollback. Promote the tested immutable version using `firebase hosting:clone SITE_ID:@VERSION_ID SITE_ID:live --project voltava-1` with the confirmed site and tested version. Recheck the homepage, product routes, contact flow, blog, sitemap, robots, redirects and static assets. Record the new release ID.

## Rollback

For broken routes, incorrect claims, lost enquiries or asset failures, stop promotion. If already live, use Firebase Hosting release history for the verified site, select the recorded prior release and choose Roll back. Verify the release ID, repeat smoke checks and record the incident. Hosting rollback does not undo provider configuration or recover submissions. Restrict access and reconcile affected enquiries separately with corporate administration.

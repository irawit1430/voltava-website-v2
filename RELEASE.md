# Voltava release and rollback

Keep production on hold until the founder approves the exact commit and deployment plan. The review branch starts from scooter-home at 7b0ee03, the merged energy homepage. Confirm the Vision 2036 baseline, brand, product specifications, manufacturing plans and hiring information against approved company records. The live Cloud article and cover were recovered from voltava.in.

## Clean validation

Use Node 22 for the Functions runtime, a compatible Firebase CLI and Java for the Firestore emulator. Install dependencies in both packages with npm ci and npm ci --prefix functions. Run npm run typecheck, npm run lint and npm run build. Both website and backend JavaScript are checked. The GitHub Pages deploy script does not provision this Firebase application.

Serve out on localhost port 3000 with clean URLs. Run npm test with Python Playwright and Chromium installed. This check intercepts form requests and writes screenshots under out/review, which Hosting ignores. Run mobile Lighthouse on the export without the preview-only noindex header. Check all live sitemap paths and the www, HTTP, slash and HTML redirects.

For local backend tests, start a fresh emulator with `firebase emulators:start --project demo-voltava --only firestore`. In a second terminal run `FIRESTORE_EMULATOR_HOST=127.0.0.1:8181 npm run test:enquiries`. These tests use synthetic input, real emulator transactions and a simulated mail transport.

For end-to-end testing start Hosting, Functions and Firestore together with `firebase emulators:start --project demo-voltava --only hosting,functions,firestore`. Supply ENQUIRY_CONFIG in the ignored functions/.secret.local file as one JSON line pointing to a local TLS SMTP capture server. Trust its test certificate locally. Keep all credentials and captured messages outside version control. Open http://127.0.0.1:5000/contact and submit synthetic enquiries for each topic. Verify five records and five captured envelopes. A successful SMTP response means the relay accepted the message. It cannot establish inbox delivery.

## Isolated staging

1. Confirm a separate staging project and site with corporate administration (voltava.one@gmail.com). Both existing project aliases point to voltava-1. Always specify the project explicitly. A Hosting preview channel shares backend services in its project.
2. Create a dedicated Firestore Native database named enquiries in the approved region. Never apply these deny-all client rules to the default database. Review the runtime identity and restrict IAM to necessary database operations and secret access. Verify the database has no public access and approve data location, retention and deletion procedures.
3. Enable Firestore TTL on the expiresAt field for collection groups enquiries and limits in the named database. Proposed expiry is 30 days for submissions and 20 minutes for counters. TTL is asynchronous and must be configured separately. Confirm mailbox retention separately. Review the five-per-ten-minute hashed IP limit behind Hosting and add edge abuse controls if needed.
4. Set ENQUIRY_CONFIG using `firebase functions:secrets:set ENQUIRY_CONFIG --project STAGING_ID`. Supply a JSON object with host, port (implicit TLS, default 465), user, pass, sender and an independent random salt of at least 32 characters. Start with a capture relay. Only a verified sender may be used. The business recipient is fixed server-side to gaurav@voltava.in.
5. After confirming database and project isolation, run `firebase deploy --only firestore:rules,functions:enquiries --project STAGING_ID` and `firebase hosting:channel:deploy vision-review --expires 7d --project STAGING_ID`. Verify the Hosting rewrite to submitEnquiry in asia-south1, no public database reads or writes, HTTPS, redirects, sitemap, assets and all five flows. Test with the approved relay and explicit permission for synthetic mail. Confirm receipt in the business inbox. Monitor delivery_failed and stale pending records, reconcile before retrying and avoid duplicate sends. Never paste enquiry contents into logs.
6. The static Cloud review URL has no live backend. Do not collect customer data there.

## Founder-approved production only

Record the verified production project, hosting site, current release ID, backend revision, secret version, rules and known-good artifact. Confirm the production domain binding and www DNS/TLS. Provision the isolated named database, TTL, IAM and secret in the confirmed project. Deploy the reviewed backend and rules with the explicit production project ID. Verify backend health before publishing the same clean, reviewed export with `firebase deploy --only hosting --project CONFIRMED_PRODUCTION_ID`. Recheck live routes, business delivery, static asset versions and redirects. Record the new release ID.

## Rollback

Stop promotion on broken links, incorrect claims, storage failures or misrouting. If already live, select the prior verified release in Firebase Hosting release history and choose Roll back. If that version contains an unverified third-party form, use an approved contact-only fallback instead. Restore the known-good function and secret versions independently. Keep private records protected, preserve pending submissions and never delete the database to roll back code. Recheck the release ID, repeat smoke tests and reconcile mail and data with corporate administration.

# Voltava Energy review candidate

This branch captures the local site based on scooter-home at 7b0ee03. It includes the Cloud article, shared styling, product status language, enquiry draft fallback and browser checks. No signed Vision 2036 specification was available. The name identifies the review cycle. No factory or product milestone for 2036 has been inferred.

## Review only

The site is a static Next export. Never merge this branch over the private enquiry implementation in PR #3. Reconcile the overlapping changes first. Production requires founder approval for the exact integrated commit. Do not clone this preview to live because it carries a noindex header. The package deploy shortcut targets GitHub Pages and is unsuitable for this Firebase site.

Use Node 24, Google Chrome and the Firebase CLI. Leave NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY unset. Keep real enquiry data out of testing. Run these from the repository root.

```sh
npm ci
npm run lint
npm run typecheck
npm run build
npm test
firebase hosting:channel:deploy vision-2036-review --expires 7d --no-authorized-domains --project voltava-1 --config firebase.preview.json
```

Set PREVIEW_URL to the returned origin without a trailing slash and rerun npm test. Set SCREEN_DIR to a directory outside out for optional screenshots. Run Lighthouse on the homepage with mobile and desktop profiles. Track staging and live config differences. Confirm the preview-only X-Robots-Tag and production canonicals. Review 404s, all sitemap links, HTML extensions, trailing slashes and both hostnames.

## Enquiry gate

The five contact topics prepare drafts to gaurav@voltava.in. No mail is sent by the test. The user must send from an email app. No secure server-side archive, delivery or retention guarantee exists in this candidate. Do not enable the optional external provider until its destination, data processing, deletion and abuse controls have been approved. Corporate administration uses voltava.one@gmail.com. Never expose mailbox credentials or service secrets to client code.

Before release, integrate the approved backend in isolated staging. Verify unauthorised reads are denied, server validation, rate limits, retention and deletion, retry and duplicate handling. Use approved synthetic messages and confirm all five receipts and restricted storage with the administrators. Have engineering sign off product targets, historical article claims, hiring and the proposed Tholai facility. Resolve www routing separately with domain-owner approval.

## Future deployment and rollback

1. After founder approval and backend validation, record the approved commit, build checksum, project, current live release and version using firebase hosting:channel:list --project voltava-1 --json. Retain the last known good build.
2. Check the production configuration against the validated backend. Make sure the noindex preview header is absent. Publish only the approved artifact via firebase deploy --only hosting --project voltava-1 --config firebase.json. Do not use a static draft as a substitute for the integrated backend.
3. Repeat canonical, redirect, product, form and mobile checks. Record the new live release ID.
4. If navigation, content or enquiry routing regresses, pause promotion and use Firebase Hosting release history to roll back to the recorded verified version. If its form destination is unverified, use an approved contact-only fallback. Verify restored release, domains and forms. Preserve stored records. Backend rollback requires a separate reviewed plan.

The observed live release was 1797278639251000. Re-read it before any future production action.

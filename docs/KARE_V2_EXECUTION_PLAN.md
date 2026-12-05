# Kare V2 — execution plan and initial audit

## Safety rules
- All work in `kare-v2`; never push directly to `main`.
- Do not merge or deploy without owner approval.
- Preserve the existing feature set and current production deployment.
- Make small, reviewable commits. Do not change Firestore rules until the matching client data model and migration have been reviewed together.
- Do not put credentials, tokens, private user data, or production secrets in this repository.

## Repository baseline inspected
- Front end: `index.html`, `app.js`, `app.css`
- Backend/data: Firebase Authentication + Cloud Firestore; rules in `firestore.rules`
- Media: direct browser-to-Cloudinary upload using an unsigned upload preset
- PWA: `manifest.webmanifest` and `sw.js`
- The app currently contains social profiles/follows, posts, comments, likes, stories, highlights, Reels, saved items, notifications, chats, and audio/video call signaling.

## Confirmed findings

### Security — high priority
1. `firestore.rules` permits every verified account to read every root `users/{uid}` document. The client currently subscribes to the entire users collection (`watchUsers`) and stores profile and relationship fields together. Tightening this rule alone would break existing app flows. The safe fix is a staged public/private user-data split, client query migration, backfill, tests, then rules tightening.
2. A user can update their own root user document with a broad field set. The app currently writes many root fields (profile, follows, blocks, muted users, privacy approvals, presence, notes, and other preferences). A strict allowlist must be derived from every write path and validated against real stored document shapes before rollout.
3. Post `cc` comment-count updates are currently allowed as a standalone +/-1 change. The app increments/decrements this counter in the same batch as comment create/delete, but the rule does not prove that a matching comment mutation occurred. A robust redesign should derive counts from trusted server-side logic or use a transaction-safe data model; do not simply deny the existing batch or comments will break.
4. Cloudinary upload is performed from the browser with an unsigned preset. The preset's allowed formats, maximum file size, transformations, and abuse controls must be checked in the Cloudinary console. No claim is made that the preset is currently unrestricted.
5. Firestore rules need adversarial tests for follows/private profiles, blocks, stories/close-friends audiences, DMs/group membership, message edits/deletes, call signaling, notifications, and report creation.

### Performance — confirmed hotspots
1. `watchUsers` subscribes to the full `users` collection. This is both a data-minimization concern and a scaling/cost hotspot.
2. Reels listener is capped at 100; message listener loads the last 500 messages; comments listener loads the last 500 comments. Add cursor pagination and load older items on demand without changing visible behavior.
3. Repeated listeners and re-renders should be profiled before refactoring the large single-file `app.js`.
4. Service worker currently uses network-first for same-origin GET requests and falls back to cached content. Cache versioning is explicit; offline and stale-cache behavior needs device testing.

### Compatibility constraints
- Keep Firebase Authentication, Firestore, Cloudinary, GitHub Pages, current PWA install behavior, and the existing UI/feature set.
- Preserve existing collection/document names until a migration is explicitly prepared and tested.
- Do not expose Firebase admin credentials or private keys in client code. The Firebase web API key is a client identifier, not an admin secret; Firebase Security Rules and project restrictions are the security boundary.

## Delivery phases

### Phase 0 — baseline and test harness
- Capture current branch/commit and verify `kare-v2` starts from `main`.
- Add a repeatable browser smoke-test checklist and Firestore rules emulator tests.
- Record existing flows and known-good behavior before changes.

### Phase 1 — security
- Inventory every Firestore read/write path and actual document field.
- Design public/private user data separation and backward-compatible migration.
- Tighten rules with emulator tests; verify private accounts, blocks, stories, chat membership, and calls.
- Verify Cloudinary preset settings and add client-side file validation as defense-in-depth (not as the security boundary).
- Add abuse controls/rate-limiting strategy for uploads, reports, notifications, and account creation.

### Phase 2 — performance
- Replace whole-collection subscriptions with bounded, indexed queries and explicit profile lookup/search.
- Paginate messages, comments, user posts, and Reels.
- Reduce duplicate listeners and avoid unnecessary full-screen renders.
- Review image/video sizes, responsive Cloudinary transformations, and memory cleanup.
- Test service-worker cache invalidation and offline recovery on iOS Safari and Android Chrome.

### Phase 3 — maintainability and feature quality
- Split `app.js` into modules only after regression tests exist.
- Add accessible labels/focus states and robust loading/error/empty states.
- Test all existing social, media, story, Reels, chat, notification, and call flows.
- Add regression tests for privacy and authorization boundaries.

### Phase 4 — release
- Run automated and manual tests on `kare-v2`.
- Review diff and deployment configuration.
- Open a draft pull request to `main`; do not merge or deploy until the owner explicitly approves.

## Claude second-review task
Review the current `kare-v2` branch independently, especially `firestore.rules` and the Firestore adapter in `app.js`. Do not edit files. Return:
1. every security-rule weakness with exact rule block and exploit scenario;
2. all root `users/{uid}` fields written by the client, grouped by public/private/sensitive;
3. every client operation that would break if user reads or writes were restricted;
4. a migration plan that preserves current users and features;
5. emulator test cases for allow/deny behavior;
6. performance hotspots and safe query/pagination changes.
Do not assume the Cloudinary preset settings; list what must be verified in its dashboard.

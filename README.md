# BD077 live Firestore setup

The app's realtime hooks use Firestore `onSnapshot` listeners for online users, room documents/member subcollections, participant messages, wallets, gift transactions, VIP, rankings, families, notifications, and the admin analytics dashboard. Deploy the included `firestore.rules` before testing. Rules intentionally restrict private messages, wallets, VIP documents, notifications, and staff data.

## Required setup

1. Configure Firebase Web values in `.env.local` / Vercel environment as documented in `.env.example`.
2. Enable Firebase Authentication and Firestore; create collections with the documented fields used by the app.
3. Deploy `firestore.rules`. Assign admin/moderator custom claims only from a trusted server.
4. Provide a persistent wallet ledger and trusted server-side write paths for room presence/membership, gift transactions, VIP, rankings, and notifications. Client listeners are read-only for financial and privileged data.
5. Presence writes a Firestore heartbeat about every 30 seconds; `onlineUntil` expires after 90 seconds. Firestore cannot guarantee immediate offline detection after a browser/device crash. For production-grade multi-device presence, use Firebase Realtime Database `onDisconnect` and mirror status to Firestore.

Dashboard snapshots read the listed collections and calculate counts on the client; this is appropriate for a small admin dataset. Large deployments should maintain trusted aggregate analytics documents with Cloud Functions and listen to those documents instead of downloading every record. Revenue is only an estimate from stored wallet/gift fields, not accounting data.

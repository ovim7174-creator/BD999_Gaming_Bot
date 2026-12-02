# BD999 Gaming

Next.js gaming and social web app: home, login/register, player profile, voice rooms, wallet, ranking, gifts, VIP, families, and staff panels.

## Local development

```bash
cp .env.example .env.local
# Fill in Firebase and (for voice) LiveKit values.
npm install
npm run dev
```

## Firebase setup

1. Create a Firebase project, enable Email/Password Authentication, and create Firestore.
2. Add the `NEXT_PUBLIC_FIREBASE_*` settings to `.env.local` (or deployment environment variables).
3. Deploy `firestore.rules` using the Firebase CLI: `firebase deploy --only firestore:rules`.
4. Configure Firebase Admin credentials as server-only environment variables: `FIREBASE_ADMIN_PROJECT_ID`, `FIREBASE_ADMIN_CLIENT_EMAIL`, and `FIREBASE_ADMIN_PRIVATE_KEY`.
5. Set staff custom claims from a trusted, access-controlled server process. This application deliberately provides no client-side role escalation.

Gifts debit the sender's server-managed wallet atomically. Wallet funding and VIP purchases are not implemented as free client actions; connect a payment processor and add verified webhook fulfillment before enabling sales. Family creation/joining is processed on the server. Review and adapt Firestore rules to your deployment needs.

## Live voice

Create a LiveKit project. Set `LIVEKIT_API_KEY`, `LIVEKIT_API_SECRET` (server-only) and `NEXT_PUBLIC_LIVEKIT_URL`. The token route verifies Firebase ID tokens before issuing a room-scoped, one-hour token. HTTPS and a configured LiveKit deployment are required for production.

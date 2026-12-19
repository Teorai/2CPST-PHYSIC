# Firebase setup

The project is configured for Firebase project `physic-2cpst`.

## Console actions

1. Firebase Authentication → Sign-in method: enable Email/Password.
2. Authentication → Settings → Authorized domains: add the production hostname and any preview hostnames.
3. Authentication → Templates: select the language appropriate to the route and include the verify/reset action links.
4. Google Cloud → APIs & Services → Credentials: restrict the browser API key by HTTP referrer and the required Firebase/Identity Toolkit APIs.
5. Firestore: deploy the rules and indexes:
   `npx firebase use physic-2cpst`
   `npx firebase deploy --only firestore`
6. Create a professor account normally, then give that uid the `admin` custom claim:
   `set GOOGLE_APPLICATION_CREDENTIALS=C:\secure\service-account.json`
   `npx vite-node scripts/set-admin.ts <firebase-auth-uid>`
   Sign out and sign in again so the custom claim is refreshed.

## Local emulator

Set `VITE_USE_EMULATORS=true` in `.env`, then run `npm run emulators`. The app connects to Auth at port 9099 and Firestore at port 8080.

## Security notes

- Never commit `.env`, service-account JSON or passwords.
- `.env` contains public Firebase web identifiers only.
- The matricule lock prevents two accounts from reserving the same 8-digit matricule.
- The leaderboard requires verified ENSH email and Firestore token verification.

import { cert, getApps, initializeApp } from 'firebase-admin/app'
import { getAuth } from 'firebase-admin/auth'
import fs from 'node:fs'

const uid = process.argv[2]
const credentialsPath = process.env.GOOGLE_APPLICATION_CREDENTIALS
if (!uid) throw new Error('Usage: npx vite-node scripts/set-admin.ts <firebase-auth-uid>')
if (!credentialsPath || !fs.existsSync(credentialsPath)) {
  throw new Error('Set GOOGLE_APPLICATION_CREDENTIALS to a local service-account JSON file.')
}

const app = getApps()[0] ?? initializeApp({ credential: cert(credentialsPath) })
await getAuth(app).setCustomUserClaims(uid, { admin: true })
console.log(`Admin claim set for uid ${uid}.`)

// Firebase config for the shared oriz.in project. Only public web keys (PUBLIC_*) ship to the browser.
import { firebaseConfigFromEnv } from '@chirag127/auth'

const env = import.meta.env

export const firebaseConfig = firebaseConfigFromEnv({
  PUBLIC_FIREBASE_API_KEY: env.PUBLIC_FIREBASE_API_KEY,
  PUBLIC_FIREBASE_AUTH_DOMAIN: env.PUBLIC_FIREBASE_AUTH_DOMAIN,
  PUBLIC_FIREBASE_PROJECT_ID: env.PUBLIC_FIREBASE_PROJECT_ID,
  PUBLIC_FIREBASE_APP_ID: env.PUBLIC_FIREBASE_APP_ID,
  PUBLIC_FIREBASE_STORAGE_BUCKET: env.PUBLIC_FIREBASE_STORAGE_BUCKET,
  PUBLIC_FIREBASE_MESSAGING_SENDER_ID: env.PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
})

export const turnstileSiteKey = env.PUBLIC_TURNSTILE_SITE_KEY || ''
/** POST /auth/email-link on the shared oriz-auth Worker. Empty until that Worker is deployed. */
export const emailLinkEndpoint = env.PUBLIC_AUTH_EMAIL_ENDPOINT || ''

/** Reads or writes one document under users/{uid}/ (the kit firestore.rules allow only the owner). */
export async function userDoc(uid: string, ...segments: [string, string]) {
  const [{ getApp }, fs] = await Promise.all([import('firebase/app'), import('firebase/firestore')])
  const db = fs.getFirestore(getApp())
  const ref = fs.doc(db, 'users', uid, ...segments)
  return {
    read: async <T>() => {
      const snap = await fs.getDoc(ref)
      return snap.exists() ? (snap.data() as T) : null
    },
    write: (data: Record<string, unknown>) => fs.setDoc(ref, data, { merge: true }),
  }
}

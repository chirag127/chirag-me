// Sign-in with the shared oriz.in Firebase project (Google first, email link under "Other options").
import { AccountPanel, AuthProvider } from '@chirag127/auth/react'
import { emailLinkEndpoint, firebaseConfig, turnstileSiteKey } from '~/lib/auth'

export default function Account() {
  if (!firebaseConfig) {
    return <p className="text-sm text-muted-foreground">Sign-in is not configured on this build. Every public page works without an account.</p>
  }
  return (
    <AuthProvider firebaseConfig={firebaseConfig}>
      <AccountPanel
        turnstileSiteKey={turnstileSiteKey}
        emailLinkEndpoint={emailLinkEndpoint}
        title="Sign in to Oriz"
        description="One account for oriz.in. It syncs your pinned pages. Every public page works without it."
      />
    </AuthProvider>
  )
}

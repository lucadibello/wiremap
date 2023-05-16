// Create a provider to check if the user is logged in

import { signIn, useSession } from "next-auth/react";
import { useEffect } from "react";

interface SessionCheckerProviderProps {
  children: React.ReactNode
}

export const SessionCheckerProvider = ({ children }: SessionCheckerProviderProps) => {
  const { data: session } = useSession();

  useEffect(() => {
    if (session?.error === "RefreshAccessTokenError") {
      signIn('keycloak', { callbackUrl: '/homepage' }) // Force sign in to hopefully resolve error
    }
  }, [session]);

  return (
    <>
      {children}
    </>
  )
}
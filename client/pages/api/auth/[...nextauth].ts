import { refreshToken } from '@/lib/keycloak'
import NextAuth from 'next-auth'
import KeycloakProvider from 'next-auth/providers/keycloak'

// Ensure that the environment variables are available
if (!process.env.KEYCLOAK_CLIENT_ID) {
  throw new Error('KEYCLOAK_CLIENT_ID is not defined')
}
if (!process.env.KEYCLOAK_CLIENT_SECRET) {
  throw new Error('KEYCLOAK_CLIENT_SECRET is not defined')
}
if (!process.env.KEYCLOAK_ISSUER) {
  throw new Error('KEYCLOAK_ISSUER is not defined')
}

export default NextAuth({
  providers: [
    KeycloakProvider({
      clientId: process.env.KEYCLOAK_CLIENT_ID,
      clientSecret: process.env.KEYCLOAK_CLIENT_SECRET,
      issuer: process.env.KEYCLOAK_ISSUER,
    }),
  ],
  // Source: https://stackoverflow.com/questions/69068495/how-to-get-the-provider-access-token-in-next-auth
  callbacks: {
    async jwt({ token, account }) {
      if (account) {
        // Save the access token + refresh token + expiration date on first login
        return {
          ...token,
          access_token: account.access_token,
          refresh_token: account.refresh_token,
          expires_at: account.expires_in
            ? Math.floor(Date.now() / 1000 + (account.expires_in as number))
            : account.expires_at,
        }
      } else if (token.expires_at && Date.now() < token.expires_at * 1000) {
        return token
      } else {
        try {
          // Ensure that the refresh token is actually defined
          if (!token.refresh_token) {
            throw new Error('Refresh token is not defined')
          }

          // Now, refresh the access token using the refresh token issued by Keycloak
          const tokens = await refreshToken(
            {
              clientId: process.env.KEYCLOAK_CLIENT_ID!,
              clientSecret: process.env.KEYCLOAK_CLIENT_SECRET!,
            },
            token.refresh_token
          )

          // return the new tokens and keep the current token properties
          return {
            ...token,
            access_token: tokens.access_token,
            // Fallback to the old refresh token if the new one is not defined
            refresh_token: tokens.refresh_token ?? token.refresh_token,
            expires_at: tokens.expires_in
              ? Math.floor(Date.now() / 1000 + (tokens.expires_in as number))
              : tokens.expires_at,
          }
        } catch (error) {
          console.error('Error while refreshing access token: ', error)
          return {
            ...token,
            error: 'RefreshAccessTokenError' as const,
          }
        }
      }
    },
    async session({ session, token }) {
      // Save the access token
      token.access_token && (session.accessToken = token.access_token)

      // Save error if any
      token.error && (session.error = token.error)

      // Return the session with the updated fields
      return session
    },
  },
})

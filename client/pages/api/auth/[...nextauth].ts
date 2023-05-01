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
        token.accessToken = account.access_token
      }
      return token
    },
    async session({ session, token }) {
      session.user.accessToken = token.accessToken
      return session
    },
  },
})

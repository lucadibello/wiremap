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

console.log('KEYCLOAK_CLIENT_ID', process.env.KEYCLOAK_CLIENT_ID)
console.log('KEYCLOAK_CLIENT_SECRET', process.env.KEYCLOAK_CLIENT_SECRET)
console.log('KEYCLOAK_ISSUER', process.env.KEYCLOAK_ISSUER)

export default NextAuth({
  providers: [
    KeycloakProvider({
      clientId: process.env.KEYCLOAK_CLIENT_ID,
      clientSecret: process.env.KEYCLOAK_CLIENT_SECRET,
      issuer: process.env.KEYCLOAK_ISSUER,
    }),
  ],
})

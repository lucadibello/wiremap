// eslint-disable-next-line unused-imports/no-unused-imports
import NextAuth, { DefaultSession } from 'next-auth'
// eslint-disable-next-line unused-imports/no-unused-imports
import { JWT } from 'next-auth/jwt'

declare module 'next-auth' {
  /**
   * Returned by `useSession`, `getSession` and received as a prop on the `SessionProvider` React Context
   */
  // eslint-disable-next-line unused-imports/no-unused-vars
  interface Session {
    user: {
      /**
       * The user's access token from the provider (if applicable)
       * */
      accessToken?: string
    } & DefaultSession['user']
  }
}

declare module 'next-auth/jwt' {
  /** Returned by the `jwt` callback and `getToken`, when using JWT sessions */
  // eslint-disable-next-line unused-imports/no-unused-vars
  interface JWT {
    /**
     *  Access token from the provider (if applicable)
     */
    accessToken?: string
  }
}

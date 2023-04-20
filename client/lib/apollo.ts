import { ApolloClient, InMemoryCache, HttpLink } from '@apollo/client'
import { createPersistedQueryLink } from '@apollo/client/link/persisted-queries'
import { sha256 } from 'crypto-hash'

// If not, throw an error
if (!process.env.NEXT_PUBLIC_API_GATEWAY_URL) {
  throw new Error('API_GATEWAY_URL environment variable is not set')
}

const linkChain = createPersistedQueryLink({ sha256 }).concat(
  new HttpLink({
    uri: process.env.NEXT_PUBLIC_API_GATEWAY_URL,
    credentials: 'include',
  })
)

export type PaginatedResponse<K extends string | number | symbol, T> = {
  [_key in K]: {
    totalCount: number
    edges: {
      node: T
    }[]
  }
}

export const client = new ApolloClient({
  //link: linkChain,
  uri: process.env.NEXT_PUBLIC_API_GATEWAY_URL,
  cache: new InMemoryCache(),
})

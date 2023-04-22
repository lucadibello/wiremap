import { ApolloClient, InMemoryCache } from '@apollo/client'

// If not, throw an error
if (!process.env.NEXT_PUBLIC_API_GATEWAY_URL) {
  throw new Error('API_GATEWAY_URL environment variable is not set')
}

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

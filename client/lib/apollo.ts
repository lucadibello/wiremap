import { ApolloClient, HttpLink, InMemoryCache, from } from '@apollo/client'
import { setContext } from '@apollo/client/link/context'
import { Session } from 'next-auth'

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

const httpLink = new HttpLink({
  uri: process.env.NEXT_PUBLIC_API_GATEWAY_URL,
})

const authMiddleware = setContext(async (_operation, { headers }) => {
  const response: Session = await fetch('/api/auth/session')
    .then(res => res.json())
    .catch(err => {
      console.error('Error while fetching session: ', err)
      return null
    })

  if (!response || !response.user || !response.accessToken) {
    return {
      headers: {
        ...headers,
      },
    }
  } else {
    return {
      headers: {
        ...headers,
        authorization: `Bearer ${response.accessToken}`,
      },
    }
  }
})

export const client = new ApolloClient({
  //link: linkChain,
  cache: new InMemoryCache(),
  link: from([authMiddleware, httpLink]),
})

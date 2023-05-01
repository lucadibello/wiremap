import AllProviders from '@/contexts/AllProviders'
import '@/styles/globals.css'
import type { AppProps } from 'next/app'
import theme from '@/util/theme'
import { NextComponentType, NextPage, NextPageContext } from 'next'
import { ReactElement, ReactNode } from 'react'
import { NetworkGraphNode } from '@/service/networkgraph/service'

// App with layout
export type NextPageWithLayout<P = {}, IP = P> = NextPage<P, IP> & {
  getLayout?: (_page: ReactElement) => ReactNode
}

// export type NextPageWithLayout<P = {}, IP = P> = NextComponentType<
//   NextPageContext,
//   IP,
//   P
// > & {
//   getLayout: (
//     page: ReactElement<P>,
//     networkGraphData?: NetworkGraphNode
//   ) => ReactNode
// }

type AppPropsWithLayout = AppProps & {
  Component: NextPageWithLayout
}

export default function App({
  Component,
  pageProps: { session, ...pageProps },
}: AppPropsWithLayout) {
  // If available, use getLayout from the page-level component
  const getLayout = Component.getLayout ?? (page => page)

  return (
    <AllProviders theme={theme} session={session}>
      {getLayout(<Component {...pageProps} />)}
    </AllProviders>
  )
}

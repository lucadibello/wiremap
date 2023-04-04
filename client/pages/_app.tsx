import AllProviders from '@/contexts/AllProviders'
import '@/styles/globals.css'
import type { AppProps } from 'next/app'
import theme from '@/util/theme'

export default function App({ Component, pageProps }: AppProps) {
  return (
    <AllProviders theme={theme}>
      <Component {...pageProps} />
    </AllProviders>
  )
}

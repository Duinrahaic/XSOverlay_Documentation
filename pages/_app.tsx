import type { AppProps } from 'next/app'
import { SectionLinkCopy } from '../components/section-link-copy'
import '../styles/reference.css'
import '../styles/section-links.css'

export default function App({ Component, pageProps }: AppProps) {
  return (
    <>
      <Component {...pageProps} />
      <SectionLinkCopy />
    </>
  )
}

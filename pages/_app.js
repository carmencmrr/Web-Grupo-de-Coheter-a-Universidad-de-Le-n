import TqCollapsibleTextOverflow from '../components/tq-collapsible-text-overflow';
import TqBodyCode from '../components/tq-body-code';
import NavActiveLinks from '../components/nav-active-links';
import AnalyticsTracker from '../components/analytics/AnalyticsTracker';
import SiteNavigation from '../components/site-navigation';
import SiteFooter from '../components/site-footer';
import './style.css'

import Head from 'next/head'
import { GlobalProvider } from '../global-context'
import { NextIntlProvider } from 'next-intl'
export default function MyApp({ Component, pageProps }) {
  return (
    <><><><><>
      <Head>
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      </Head>
      <NextIntlProvider
        messages={pageProps?.messages}
        locale={pageProps?.locale}
      >
        <GlobalProvider>
          <SiteNavigation />
          <Component {...pageProps} />
          <SiteFooter />
        </GlobalProvider>
      </NextIntlProvider>
    </>
  <AnalyticsTracker /></><NavActiveLinks /></><TqBodyCode /></><TqCollapsibleTextOverflow /></>)
}

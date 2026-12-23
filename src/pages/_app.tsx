import { CssBaseline } from '@mui/material';
import '../styles/globals.css'
import { ThemeProvider } from '@mui/material/styles';
import App from 'next/app';
import {AppCacheProvider} from '@mui/material-nextjs/v16-pagesRouter'
import {theme} from '../theme'
export {theme} from '../theme'
import Head from 'next/head';
import axios from 'axios'
import Nprogress from 'nprogress'
import 'nprogress/nprogress.css'
import Router from 'next/router'
import { Analytics } from '@vercel/analytics/next'

Nprogress.configure({showSpinner: false})

Router.events.on('routeChangeStart', () => {
    Nprogress.start()
})

Router.events.on('routeChangeComplete', () => {
     Nprogress.done()
})

Router.events.on('routeChangeError', () => {
    Nprogress.done()
})

axios.defaults.baseURL = process.env.BASE_URL
axios.defaults.headers.post['Content-Type'] = 'application/json'
axios.defaults.withCredentials = true


export default class MyApp extends App {
  render() {
    const { Component, pageProps } = this.props;

    return (
      <AppCacheProvider {...this.props}>
        <Head>
          <title>Spanish Bites</title>
          <meta
            name="viewport"
            content="minimum-scale=1, initial-scale=1, width=device-width"
          />
          <link rel="icon" type="svg" href="/logo3.svg" />
        </Head>
        <ThemeProvider theme={theme}>
          {/* CssBaseline kickstart an elegant, consistent, and simple baseline to build upon. */}
          <CssBaseline />
            <style jsx global>{`
              #nprogress .bar {
                background: hsl(229, 100%, 81%);
              }
            `}</style>

              <Component {...pageProps} />
              {/* Production only: preview deployments would also count toward the usage quota. */}
              {process.env.NEXT_PUBLIC_VERCEL_ENV === 'production' && <Analytics />}

        </ThemeProvider>
      </AppCacheProvider>
    );
  }
}

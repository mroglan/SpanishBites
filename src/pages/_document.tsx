import Document, {Head, Main, NextScript, Html, DocumentContext} from 'next/document'
import {DocumentHeadTags, documentGetInitialProps, DocumentHeadTagsProps} from '@mui/material-nextjs/v16-pagesRouter'
import {theme} from '../theme'

export default class MyDocument extends Document<DocumentHeadTagsProps> {
    static getInitialProps(ctx: DocumentContext) { return documentGetInitialProps(ctx) }
    render() {
        return <Html lang="en"><Head>
            <DocumentHeadTags {...this.props} />
            <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-3903271828101712" crossOrigin="anonymous" />
            <meta name="theme-color" content={theme.palette.primary.main} />
            <link rel="stylesheet" href="https://fonts.googleapis.com/css?family=Roboto:300,400,500,700&display=swap" />
            <link rel="stylesheet" href="https://fonts.googleapis.com/css?family=Catamaran" />
        </Head><body><Main /><NextScript /></body></Html>
    }
}

import {bookCards, bookDetail} from '../../../content/catalog'
import { GetStaticPaths, GetStaticProps, GetStaticPropsContext } from "next";
import {BookDetail} from '../../../content/types'
import axios from 'axios'
import Head from 'next/head'
import Link from 'next/link'
import styles from '../../../styles/Resource.module.css'
import {Paper, Box, Typography, Divider} from '@material-ui/core'
import {SecondaryLink} from '../../../components/items/links'
import {BulletList} from '../../../components/items/lists'
import MainHeader from '../../../components/nav/MainHeader'
import MainFooter from '../../../components/nav/MainFooter'
import TextDisplay from '../../../components/markdown/TextDisplay'
import ResourceNotFound from '../../../components/error/ResourceNotFound'
import Main from '../../../components/library/books/indiv/Main'

interface Props {
    book: BookDetail;
}

export default function Book({book}:Props) {

    if(!book || !book.slug) {
        return <ResourceNotFound />
    }



    return (
        <>
            <Head>
                <title>{book.title} | Spanish Bites</title>
            </Head>
            <div className={styles.root}>
                <div className={styles.header}>
                    <MainHeader bg="none" />
                </div>
                <div className={styles.content}>
                    <Main book={book} />
                </div>
                <div className={styles.footer}>
                    <MainFooter />
                </div>
            </div>
        </>
    )
}

export const getStaticProps:GetStaticProps = (ctx:GetStaticPropsContext) => {
    const id = ctx.params.slug as string
    
    const book = bookDetail(id)

    return {props: {book: JSON.parse(JSON.stringify(book || {}))}, revalidate: 1800}
}

export const getStaticPaths:GetStaticPaths = () => ({paths: bookCards.map(r => ({params: {slug: r.slug}})), fallback: false})

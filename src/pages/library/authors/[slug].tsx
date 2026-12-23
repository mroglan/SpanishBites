import {authorCards, authorDetail} from '../../../content/catalog'
import { GetStaticPaths, GetStaticProps } from "next";
import {AuthorDetail} from '../../../content/types'
import Head from 'next/head'
import styles from '../../../styles/Resource.module.css'
import MainHeader from '../../../components/nav/MainHeader'
import MainFooter from '../../../components/nav/MainFooter'
import ResourceNotFound from '../../../components/error/ResourceNotFound'
import Main from '../../../components/library/authors/indiv/Main'

interface Props {
    author: AuthorDetail;
}

export default function Author({author}:Props) {

    if(!author || !author.slug) {
        return <ResourceNotFound />
    }



    return (
        <>
            <Head>
                <title>{`${author.firstName} ${author.lastName} | Spanish Bites`}</title>
            </Head>
            <div className={styles.root}>
                <div className={styles.header}>
                    <MainHeader bg="none" />
                </div>
                <div className={styles.content}>
                    <Main author={author}/>
                </div>
                <div className={styles.footer}>
                    <MainFooter />
                </div>
            </div>
        </>
    )
}

export const getStaticProps:GetStaticProps = (ctx) => {

    try {
        const id = ctx.params.slug as string

        const author = authorDetail(id)

        return {props: {author}, revalidate: 1800}
    } catch(e) {
        return {props: {author: {}}}
    }
}

export const getStaticPaths:GetStaticPaths = () => ({paths: authorCards.map(r => ({params: {slug: r.slug}})), fallback: false})

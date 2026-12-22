import {authorList} from '../../../content/catalog'
import { GetStaticPaths, GetStaticProps } from "next";
import {AuthorDetail} from '../../../content/types'
import styles from '../../../styles/ResourceList.module.css'
import Head from 'next/head'
import Link from 'next/link'
import MainHeader from '../../../components/nav/MainHeader'
import MainFooter from '../../../components/nav/MainFooter'
import Main from '../../../components/library/authors/indexPage/Main'

interface Props {
    authors: AuthorDetail[];
}

export default function Authors({authors}:Props) {


    return (
        <>
            <Head>
                <title>Authors | Spanish Bites</title>
            </Head>
            <div className={styles.root}>
                <div className={styles.header}>
                    <MainHeader bg="none" />
                </div>
                <div>
                    <Main authors={authors} />
                </div>
                <div>
                    <MainFooter />
                </div>
            </div>
        </>
    )
}

export const getStaticProps:GetStaticProps = () => {

    const authors = authorList

    return {props: {authors}, revalidate: 1800}
}
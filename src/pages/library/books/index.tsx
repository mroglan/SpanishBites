import {bookList} from '../../../content/catalog'
import {GetStaticProps} from 'next'
import {BookListItem} from '../../../content/types'
import styles from '../../../styles/ResourceList.module.css'
import Head from 'next/head'
import MainHeader from '../../../components/nav/MainHeader'
import MainFooter from '../../../components/nav/MainFooter'
import Main from '../../../components/library/books/indexPage/Main'

interface Props {
    books: BookListItem[];
}

export default function Books({books}:Props) {


    return (
        <>
            <Head>
                <title>Books | Spanish Bites</title>
            </Head>
            <div className={styles.root}>
                <div className={styles.header}>
                    <MainHeader bg="none" />
                </div>
                <div>
                    <Main books={books} />
                </div>
                <div>
                    <MainFooter />
                </div>
            </div>
        </>
    )
}

export const getStaticProps:GetStaticProps = () => {

    const books = bookList

    return {props: {books: JSON.parse(JSON.stringify(books))}, revalidate: 1800}
}
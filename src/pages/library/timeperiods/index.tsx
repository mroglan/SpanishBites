import {authorCards, bookCards, timePeriods} from '../../../content/catalog'
import {GetStaticProps} from 'next'
import {TimePeriod, AuthorDetail, AuthorCard, BookCard} from '../../../content/types'
import Head from 'next/head'
import styles from '../../../styles/ResourceList.module.css'
import MainHeader from '../../../components/nav/MainHeader'
import MainFooter from '../../../components/nav/MainFooter'
import Main from '../../../components/library/timePeriods/indexPage/Main'

interface Props {
    timePeriods: TimePeriod[];
    authors: AuthorCard[];
    books: BookCard[];
}

export default function TimePeriods({timePeriods, authors, books}:Props) {


    return (
        <>
            <Head>
                <title>Time Periods | Spanish Bites</title>
            </Head>
            <div className={styles.root}>
                <div className={styles.header}>
                    <MainHeader bg="none" />
                </div>
                <div>
                    <Main timePeriods={timePeriods} authors={authors} books={books} />
                </div>
                <div>
                    <MainFooter />
                </div>
            </div>
        </>
    )
}

export const getStaticProps:GetStaticProps = () => {

    const authors = authorCards
    const books = bookCards

    return {props: {timePeriods, authors, books}, revalidate: 1800}
}
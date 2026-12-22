import {authorCards, bookCards, passageCards, timePeriods, genres} from '../../content/catalog'
import React from 'react'
import Head from 'next/head'
import styles from '../../styles/Library.module.css'
import { GetServerSideProps } from 'next'
import {AuthorCard, BookCard, Genre, TimePeriod, PassageCard, FeaturedBite} from '../../content/types'

import MainHeader from '../../components/nav/MainHeader'
import MainFooter from '../../components/nav/MainFooter'
import MainWrapper from '../../components/library/indexPage/MainWrapper'

import {getTodayBite} from '../../content/schedule'

export interface LibraryItems {
    authors: AuthorCard[];
    books: BookCard[];
    timePeriods: TimePeriod[];
    genres: Genre[];
    passages: PassageCard[];
    bite: FeaturedBite;
}

export interface Props {
    items: LibraryItems;
}

export const initialSettings = {
    viewMode: 'carousel', 
    transitions: true
}

export default function Library({items}:Props) {

    
    return (
        <>
            <Head>
                <title>
                    Spanish Bites Library
                </title>
            </Head>
            <div className={styles.root}>
                <div style={{position: 'sticky', top: 0, zIndex: 2000}}>
                    <MainHeader bg="none" />
                </div>
                <div>
                    <MainWrapper items={items} />
                </div>
            </div>
            <div>
                <MainFooter />
            </div>
        </>
    )
}

export const getServerSideProps:GetServerSideProps = async () => {

    const authors = authorCards
    const books = bookCards
    const passages = passageCards
    const bite = getTodayBite()

    return {props: {
        items: {
            authors: JSON.parse(JSON.stringify(authors)),
            books: JSON.parse(JSON.stringify(books)),
            timePeriods: JSON.parse(JSON.stringify(timePeriods)),
            genres: JSON.parse(JSON.stringify(genres)),
            passages: JSON.parse(JSON.stringify(passages)),
            bite: JSON.parse(JSON.stringify(bite))
        },
    }}
}
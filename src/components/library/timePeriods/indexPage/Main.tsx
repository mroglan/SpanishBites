import React from 'react'
import {TimePeriod, AuthorDetail, AuthorCard, BookCard} from '../../../../content/types'
import {Box, Typography} from '@mui/material'
import List from './List'
import TabNav from './TabNav'
import styles from '../../../../styles/ResourceList.module.css'
import {useMemo, useCallback} from 'react'

interface Props {
    timePeriods: TimePeriod[];
    authors: AuthorCard[];
    books: BookCard[];
}

export default function Main({timePeriods, authors, books}:Props) {

    const sortItems = useCallback((periods, items) => {
        const newItemsArray = periods.map(() => [])
        items.forEach(item => {
            for(let i = 0; i < periods.length; i++) {
                if(item.timePeriod === timePeriods[i].slug) {
                    newItemsArray[i].push(item)
                    break 
                }
            }
        })
        return newItemsArray
    }, [])

    const sortedAuthors = useMemo(() => {
        return sortItems(timePeriods, authors)
    }, [timePeriods, authors]) 

    const sortedBooks = useMemo(() => {
        const popBooks = books.map(book => ({...book, authors: book.authors.map(author => {
            return authors.find(a => a.slug === author) || {}
        })}))
        return sortItems(timePeriods, popBooks)
    }, [timePeriods, books]) 

    return (
        <Box className={styles['timeline-root']}>
            <div data-testid="timePeriodTabNav">
                <TabNav timePeriods={timePeriods} />
            </div>
            <Box>
                <Box sx={{
                    textAlign: "center"
                }}>
                    <Typography variant="h2" component="h1">
                        Time Periods
                    </Typography>
                </Box>
                <Box
                    sx={{
                        mx: "auto",
                        maxWidth: 600
                    }}>
                    <List timePeriods={timePeriods} authors={sortedAuthors} books={sortedBooks} />
                </Box>
            </Box>
        </Box>
    );
}
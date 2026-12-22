import React, {useState, useReducer, useMemo, useCallback} from 'react'
import {BookListItem} from '../../../../content/types'
import {Box, Typography, Grid} from '@mui/material'
import Link from 'next/link'
import {PrimaryLink} from '../../../items/links'
import {findDate} from '../../../../utils/dates'
import styles from '../../../../styles/ResourceList.module.css'
import {matchesSearch} from '../../../../utils/regex'
import Filters from './Filters'
import ListItem from '../../basic/ListItem'

interface Props {
    books: BookListItem[];
}

interface Filter {
    search: string;
    mode: string;
}

interface Action {
    type: string;
    payload: any;
}

const filtersReducer = (state:Filter, {type, payload}:Action) => {
    switch(type) {
        case 'CHANGE_SEARCH':
            return {...state, search: payload}
        case 'CHANGE_MODE':
            return {...state, mode: payload}
        default:
            return state
    }
}

const defaultFilters = {
    search: '',
    mode: 'detailed'
}

export default function Main({books}:Props) {

    const [filters, filtersDispatch] = useReducer(filtersReducer, defaultFilters)

    const filteredBooks = useMemo(() => {
        return books.filter(book => (
            matchesSearch(book.title, filters.search)
        ))
    }, [filters])

    return (
        <Box sx={{
            px: 3
        }}>
            <Box sx={{
                textAlign: "center"
            }}>
                <Typography variant="h2" component="h1">
                    Books
                </Typography>
            </Box>
            <Box>
                <Filters filters={filters} dispatch={filtersDispatch} />
            </Box>
            {filters.mode === 'list' ? <Box className={styles['list-container']} sx={{
                mt: 3
            }}>
                {filteredBooks.map(book => (
                    <Box key={book.slug} sx={{
                        my: 1
                    }}>
                        <div data-testid="list-book-item">
                            <Link href="/library/books/[slug]" as={`/library/books/${book.slug}`} data-testid="book-name">

                                <PrimaryLink variant="body1">
                                    {book.title}
                                </PrimaryLink>

                            </Link>
                        </div>
                    </Box>
                ))}
            </Box> : <Box className={styles['detailed-list-container']}>
                    {filteredBooks.map(book => (
                        <div data-testid="listitem-container" key={book.slug}>
                            <ListItem title={book.title} subtitle={book.authors.map((author, i) => (
                                author.firstName + ' ' + author.lastName
                            )).join(', ')} image={book.image} link={{href: '/library/books/[slug]', as: `/library/books/${book.slug}`}} />
                        </div>
                    ))}
            </Box>}
        </Box>
    );
}


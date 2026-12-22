import React from 'react'
import {AuthorDetail} from '../../../../content/types'
import {Box, Typography, Grid} from '@mui/material'
import Link from 'next/link'
import {PrimaryLink} from '../../../items/links'
import {findDate} from '../../../../utils/dates'
import styles from '../../../../styles/ResourceList.module.css'
import {useState, useReducer, useMemo, useCallback} from 'react'
import Filters from './Filters'
import {matchesSearch} from '../../../../utils/regex'
import ListItem from '../../basic/ListItem'

interface Props {
    authors: AuthorDetail[];
}

interface Author extends AuthorDetail {
    numDOB: number;
    numDOD: number;
}

interface Filter {
    search: string;
    sort: string;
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
        case 'CHANGE_SORT':
            return {...state, sort: payload}
        case 'CHANGE_MODE':
            return {...state, mode: payload}
        default:
            return state
    }
}

const defaultFilters = {
    search: '',
    sort: 'lastName',
    mode: 'detailed'
}

const sortAuthors = (type:string, {a, b}:{a:Author; b:Author;}) => {
    if(type === 'firstName') {
        return a.firstName.localeCompare(b.firstName)
    }
    if(type === 'lastName') {
        return a.lastName.localeCompare(b.lastName)
    }
    if(type === 'dob') {
        return a.numDOB - b.numDOB
    }
    if(type === 'dod') {
        return a.numDOD - b.numDOD
    }
    return 0
}

export default function Main({authors:inputAuthors}:Props) {

    const authors = useMemo(() => {
        return inputAuthors.map(author => ({...author, numDOB: findDate(author.birthDate), numDOD: findDate(author.deathDate) || Infinity}))
    }, [inputAuthors])

    const [filters, filtersDispatch] = useReducer(filtersReducer, defaultFilters)

    const filteredAuthors = useMemo(() => {
        return authors.filter(author => (
            matchesSearch(author.firstName + ' ' + author.lastName, filters.search)
        )).sort((a, b) => sortAuthors(filters.sort, {a, b}))
    }, [filters])

    return (
        <Box sx={{
            px: 3
        }}>
            <Box sx={{
                textAlign: "center"
            }}>
                <Typography variant="h2" component="h1">
                    Authors
                </Typography>
            </Box>
            <Box>
                <Filters filters={filters} dispatch={filtersDispatch} />
            </Box>
            {filters.mode === 'list' ? <Box className={styles['list-container']} sx={{
                mt: 3
            }}>
                {filteredAuthors.map(author => (
                    <Box key={author.slug} sx={{
                        my: 1
                    }}>
                        <div data-testid="listAuthorItem">
                            <Link href="/library/authors/[slug]" as={`/library/authors/${author.slug}`} data-testid="authorName">

                                <PrimaryLink variant="body1">
                                    {author.firstName} {author.lastName}
                                </PrimaryLink>

                            </Link>
                        </div>
                    </Box>
                ))}
            </Box> : <Box className={styles['detailed-list-container']}>
                    {filteredAuthors.map(author => (
                        <div data-testid="listitem-container" key={author.slug}>
                            <ListItem title={author.firstName + ' ' + author.lastName} subtitle={author.birthDate + ' - ' + author.deathDate}
                            image={author.image} link={{href: '/library/authors/[slug]', as: `/library/authors/${author.slug}`}} />
                        </div>
                    ))}
            </Box>}
        </Box>
    );
}
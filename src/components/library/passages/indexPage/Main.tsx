import React, {useState, useReducer, useMemo, useCallback} from 'react'
import {PassageCard} from '../../../../content/types'
import {Box, Typography, Grid} from '@mui/material'
import Link from 'next/link'
import {PrimaryLink} from '../../../items/links'
import {findDate} from '../../../../utils/dates'
import styles from '../../../../styles/ResourceList.module.css'
import {matchesSearch} from '../../../../utils/regex'
import Filters from '../../books/indexPage/Filters'
import ListItem from '../../basic/ListItem'

interface Props {
    passages: PassageCard[];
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

export default function Main({passages}:Props) {

    const [filters, filtersDispatch] = useReducer(filtersReducer, defaultFilters)

    const filteredPassages = useMemo(() => {
        return passages.filter(passage => matchesSearch(passage.name, filters.search))
    }, [filters])

    return (
        <Box sx={{
            px: 3
        }}>
            <Box sx={{
                textAlign: "center"
            }}>
                <Typography variant="h2" component="h1">
                    Passages
                </Typography>
            </Box>
            <Box>
                <Filters filters={filters} dispatch={filtersDispatch} />
            </Box>
            {filters.mode === 'list' ? <Box className={styles['list-container']} sx={{
                mt: 3
            }}>
                {filteredPassages.map(passage => (
                    <Box key={passage.slug} sx={{
                        my: 1
                    }}>
                        <div data-testid="list-passage-item">
                            <Link href="/library/passages/[slug]" as={`/library/passages/${passage.slug}`} data-testid="passage-name">

                                <PrimaryLink variant="body1">
                                    {passage.name}
                                </PrimaryLink>

                            </Link>
                        </div>
                    </Box>
                ))}
            </Box> : <Box className={styles['detailed-list-container']}>
                    {filteredPassages.map(passage => (
                        <div data-testid="listitem-container" key={passage.slug}>
                            <ListItem title={passage.name} subtitle={passage.book?.title} image={passage.book?.image}
                            link={{href: '/library/passages/[slug]', as: `/library/passages/${passage.slug}`}} />
                        </div>
                    ))}
            </Box>}
        </Box>
    );
}
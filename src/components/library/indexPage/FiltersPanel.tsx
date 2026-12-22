import React, {useState, useReducer, useContext, useMemo} from 'react'
import styles from '../../../styles/Library.module.css'
import {Grid, Typography, Box, FormControl, Select, MenuItem, InputLabel, TextField} from '@mui/material'
import Autocomplete from '@mui/material/Autocomplete'
import {AuthorCard, BookCard, Genre, TimePeriod} from '../../../content/types'

import {LibraryItemsContext} from './Main'
import {GrayDenseButton, BlueDenseButton} from '../../items/buttons'

export interface Filters {
    libraryItem: string;
    timePeriods: string[];
    birthDate: string;
    deathDate: string;
    authors: string[];
    genres: string[];
    books: string[];
    bite: boolean;
    favorites: boolean;
}

export const initialFilters = {
    libraryItem: 'none',
    timePeriods: [],
    birthDate: '',
    deathDate: '',
    authors: [],
    genres: [],
    books: [],
    bite: false,
    favorites: false
}

function filtersReducer(state, {type, payload}:{type:string;payload:string|string[];}) {
    switch(type) {
        case 'CHANGE_LIBRARY_ITEM':
            return {...initialFilters, libraryItem: payload, favorites: state.favorites}
        case 'CHANGE_TIME_PERIODS':
            return {...state, timePeriods: payload}
        case 'CHANGE_BIRTHDATE':
            return {...state, birthDate: payload}
        case 'CHANGE_DEATHDATE':
            return {...state, deathDate: payload}
        case 'CHANGE_AUTHORS':
            return {...state, authors: payload}
        case 'CHANGE_GENRES':
            return {...state, genres: payload}
        case 'CHANGE_BOOKS':
            return {...state, books: payload}
        default:
            return state
    }
}

interface TimePeriodSelectProps {
    value: string[];
    dispatch: any;
    periods: TimePeriod[];
}

interface LifeSpanProps {
    birthDate: string;
    deathDate: string;
    dispatch: any;
}

interface AuthorSelectProps {
    value: string[];
    dispatch: any;
    authors: AuthorCard[];
}

interface GenreSelectProps {
    value: string[];
    dispatch: any;
    genres: Genre[];
}

interface BookSelectProps {
    value: string[];
    dispatch: any;
    books: BookCard[];
}

export function BookSelect({value, dispatch, books}:BookSelectProps) {

    const options = books.map(book => ({slug: book.slug, label: book.title}))

    const valArray = value.map(val => options.find(option => option.slug === val))

    const updateFilter = (e, values:{slug:string;label:string}[]) => {
        const ids = values.map(value => value.slug)
        dispatch({type: 'CHANGE_BOOKS', payload: ids})
    }

    return (
        <Grid container wrap="nowrap" spacing={3} sx={{
            alignItems: "center"
        }}>
            <Grid style={{minWidth: 130}}>
                <Typography className={styles['text-faded']} variant="body1">
                    <InputLabel htmlFor="book-input">
                        From book(s)
                    </InputLabel>
                </Typography>
            </Grid>
            <Grid style={{flexGrow: 1}}>
                <FormControl fullWidth>
                    <Autocomplete multiple id="book-input" options={options} getOptionLabel={(option:any) => option.label}
                    isOptionEqualToValue={(option, value) => option.slug === value.slug}
                    renderInput={(params) => (
                        <TextField {...params} variant="standard" />
                    )} onChange={updateFilter} value={valArray} data-testid="book-select-input"
                    />
                </FormControl>
            </Grid>
        </Grid>
    );
}

export function GenreSelect({value, dispatch, genres}:GenreSelectProps) {

    const options = genres.map(genre => ({slug: genre.slug, label: genre.name}))

    const valArray = value.map(val => options.find(option => option.slug === val))

    const updateFilter = (e, values:{slug:string;label:string;}[]) => {
        const ids = values.map(value => value.slug)
        dispatch({type: 'CHANGE_GENRES', payload: ids})
    }

    return (
        <Grid container wrap="nowrap" spacing={3} sx={{
            alignItems: "center"
        }}>
            <Grid style={{minWidth: 130}}>
                <Typography className={styles['text-faded']} variant="body1">
                    <InputLabel htmlFor="genre-input">
                        With genre(s)
                    </InputLabel>
                </Typography>
            </Grid>
            <Grid style={{flexGrow: 1}}>
                <FormControl fullWidth>
                    <Autocomplete multiple id="genre-input" options={options} getOptionLabel={(option:any) => option.label}
                    isOptionEqualToValue={(option, value) => option.slug === value.slug}
                    renderInput={(params) => (
                        <TextField {...params} variant="standard" />
                    )} onChange={updateFilter} value={valArray}
                    />
                </FormControl>
            </Grid>
        </Grid>
    );
}

export function AuthorSelect({value, dispatch, authors}:AuthorSelectProps) {

    const options = authors.map(author => ({slug: author.slug, label: author.firstName + ' ' + author.lastName}))

    const valArray = value.map(val => options.find(option => option.slug === val))

    const updateFilter = (e, values:{slug:string;label:string;}[]) => {
        const ids = values.map(value => value.slug)
        dispatch({type: 'CHANGE_AUTHORS', payload: ids})
    }

    return (
        <Grid container wrap="nowrap" spacing={3} sx={{
            alignItems: "center"
        }}>
            <Grid>
                <Typography className={styles['text-faded']} variant="body1">
                    <InputLabel htmlFor="author-input">
                        By
                    </InputLabel>
                </Typography>
            </Grid>
            <Grid style={{flexGrow: 1}}>
                <FormControl fullWidth>
                    <Autocomplete multiple id="author-input" options={options} getOptionLabel={(option:any) => option.label}
                    isOptionEqualToValue={(option, value) => option.slug === value.slug}
                    renderInput={(params) => (
                        <TextField {...params} variant="standard" />
                    )} onChange={updateFilter} value={valArray}
                    />
                </FormControl>
            </Grid>
        </Grid>
    );
}

export function LifeSpan({birthDate, deathDate, dispatch}:LifeSpanProps) {

    return (
        <Grid container wrap="nowrap" spacing={3} sx={{
            alignItems: "center"
        }}>
            <Grid style={{minWidth: 140}}>
                <Typography className={styles['text-faded']} variant="body1">
                    <InputLabel htmlFor="birthdate-input">
                        Who lived from
                    </InputLabel>
                </Typography>
            </Grid>
            <Grid style={{flexGrow: 1}}>
                <TextField variant="standard" id="birthdate-input" value={birthDate}  fullWidth
                onChange={(e) => e.target.value.length < 5 && dispatch({type: 'CHANGE_BIRTHDATE', payload: e.target.value})} />
            </Grid>
            <Grid>
                <Typography className={styles['text-faded']} variant="body1">
                    <InputLabel htmlFor="deathdate-input">
                        to
                    </InputLabel>
                </Typography>
            </Grid>
            <Grid style={{flexGrow: 1}}>
                <TextField variant="standard" id="deathdate-input" value={deathDate} fullWidth
                onChange={(e) => e.target.value.length < 5 && dispatch({type: 'CHANGE_DEATHDATE', payload: e.target.value})} />
            </Grid>
        </Grid>
    );
}

export function TimePeriodSelect({value, dispatch, periods}:TimePeriodSelectProps) {

    const options = [...periods.map(period => ({slug: period.slug, title: period.name,
         label: `${period.name} (${period.dateRange[0]}-${period.dateRange[1]})`}))]

    const valArray = value.map(val => options.find(option => option.slug === val))

    const updateFilter = (e, values:{slug:string,label:string,title:string}[]) => {
        const ids = values.map(value => value.slug)
        dispatch({type: 'CHANGE_TIME_PERIODS', payload: ids})
    }

    return (
        <Grid container wrap="nowrap" spacing={3} sx={{
            alignItems: "center"
        }}>
            <Grid style={{minWidth: 100}}>
                <Typography className={styles['text-faded']} variant="body1">
                    <InputLabel htmlFor="time-period-input">
                        From time period(s)
                    </InputLabel>
                </Typography>
            </Grid>
            <Grid style={{flexGrow: 1}}>
                <FormControl fullWidth>
                    <Autocomplete multiple id="time-period-input" options={options} getOptionLabel={(option:any) => option.title}
                    isOptionEqualToValue={(option, value) => option.slug === value.slug}
                    renderInput={(params) => (
                        <TextField {...params} variant="standard" />
                    )} onChange={updateFilter}
                    renderOption={(props, option) => {
                        const {key, ...rest} = props
                        return <li key={key} {...rest}>{option.label}</li>
                    }} value={valArray}
                    />
                </FormControl>
            </Grid>
        </Grid>
    );
}

export default function FilterPanel({filters:startFilters, setFilters, closeFilters}) {

    const libraryItems = useContext(LibraryItemsContext)

    const [filters, dispatch] = useReducer(filtersReducer, startFilters)
    const [saving, setSaving] = useState(false)

    const saveChanges = () => {
        setSaving(true)
        setFilters(filters)
    }

    return (
        <div>
            <Box sx={{
                px: 0
            }}>
                <Grid container spacing={3} sx={{
                    alignItems: "center"
                }}>
                    <Grid>
                        <Typography className={styles['text-faded']} variant="body1">
                            <InputLabel id="library-item-label">
                                Searching for
                            </InputLabel>
                        </Typography>
                    </Grid>
                    <Grid style={{flexGrow: 1}}>
                        <FormControl fullWidth>
                            <Select labelId="library-item-label" value={filters.libraryItem}
                            onChange={(e) => dispatch({type: 'CHANGE_LIBRARY_ITEM', payload: e.target.value as string})}>
                                <MenuItem value="none">All Categories</MenuItem>
                                <MenuItem value="authors">Authors</MenuItem>
                                <MenuItem value="books">Books</MenuItem>
                                <MenuItem value="passages">Passages</MenuItem>
                            </Select>
                        </FormControl>
                    </Grid>
                </Grid>
            </Box>
            {filters.libraryItem === 'authors' ? <Box>
                <Box>
                    <TimePeriodSelect value={filters.timePeriods} dispatch={dispatch} periods={libraryItems.timePeriods} />
                </Box>
                <Box>
                    <LifeSpan dispatch={dispatch} birthDate={filters.birthDate} deathDate={filters.deathDate} />
                </Box>
            </Box> : filters.libraryItem === 'books' ? <Box>
                <Box>
                    <AuthorSelect value={filters.authors} dispatch={dispatch} authors={libraryItems.authors} />
                </Box>
                <Box>
                    <GenreSelect value={filters.genres} dispatch={dispatch} genres={libraryItems.genres} />
                </Box>
                <Box>
                    <TimePeriodSelect value={filters.timePeriods} dispatch={dispatch} periods={libraryItems.timePeriods} />
                </Box>
            </Box> : filters.libraryItem === 'passages' ? <Box>
                <Box>
                    <BookSelect value={filters.books} dispatch={dispatch} books={libraryItems.books} />
                </Box>
                <Box>
                    <AuthorSelect value={filters.authors} dispatch={dispatch} authors={libraryItems.authors} />
                </Box>
                <Box>
                    <GenreSelect value={filters.genres} dispatch={dispatch} genres={libraryItems.genres} />
                </Box>
                <Box>
                    <TimePeriodSelect value={filters.timePeriods} dispatch={dispatch} periods={libraryItems.timePeriods} />
                </Box>
            </Box> : <Box>
                <Box>
                    <TimePeriodSelect value={filters.timePeriods} dispatch={dispatch} periods={libraryItems.timePeriods} />
                </Box>
            </Box>}
            <Box sx={{
                mt: 3
            }}>
                <Grid
                    container
                    spacing={3}
                    sx={{
                        justifyContent: "flex-end",
                        alignItems: "center"
                    }}>
                    <Grid>
                        <GrayDenseButton data-testid="filterspanel-cancel" disabled={saving} onClick={closeFilters}>
                            Cancel
                        </GrayDenseButton>
                    </Grid>
                    <Grid>
                        <BlueDenseButton data-testid="filterspanel-save" disabled={saving} onClick={() => saveChanges()}>
                            Save Filters
                        </BlueDenseButton>
                    </Grid>
                </Grid>
            </Box>
        </div>
    );
}

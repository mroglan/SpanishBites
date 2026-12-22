import {Filters, initialFilters} from '../components/library/indexPage/FiltersPanel'
import {ignoreCapsAndAccentsRegex} from './regex'
import {BookListItem, PassageCard, AuthorCard, BookCard, GeneralItem} from '../content/types'
import {LibraryItems} from '../pages/library/index'
import {GetServerSidePropsContext} from 'next'
import {parseCookies} from 'nookies'
import axios from 'axios'

export const getInitialSettings = async (ctx) => {
    const {librarySettings} = await parseCookies(ctx)
    return JSON.parse(librarySettings)
}

export const getQueryParams = (search:string, filters:Filters) => {
    let queryParams:any = {}

    if(filters.favorites) queryParams.favorites = filters.favorites
    if(filters.libraryItem !== 'none') queryParams.libraryItem = filters.libraryItem
    if(filters.authors.length > 0) queryParams.authors = filters.authors
    if(filters.birthDate) queryParams.birthDate = filters.birthDate
    if(filters.bite) queryParams.bite = filters.bite
    if(filters.books.length > 0) queryParams.books = filters.books
    if(filters.deathDate) queryParams.deathDate = filters.deathDate
    if(filters.genres.length > 0) queryParams.genres = filters.genres
    if(filters.timePeriods.length > 0) queryParams.timePeriods = filters.timePeriods
    if(search) queryParams.search = search

    return queryParams
}

export const getInfoFromQuery = (params) => {

    return {filters: {
        ...initialFilters,
        ...params,
        favorites: false,
        books: params.books ? Array(params.books) : [],
        authors: params.authors ? Array(params.authors) : [],
        genres: params.genres ? Array(params.genres) : [],
        timePeriods: params.timePeriods ? Array(params.timePeriods) : []
    }, search: params.search || ''}
}


function searchThruAuthors(authors:AuthorCard[], search:string, filters:Filters, favorites:GeneralItem[]) {
    return authors.filter(({firstName, lastName, timePeriod, birthDate, deathDate, slug}) => {
        if(!`${firstName} ${lastName}`.match(ignoreCapsAndAccentsRegex(search))) return false
        if(filters.favorites && !favorites.find(fav => fav.id === slug)) return false
        if(filters.timePeriods.length > 0 && !filters.timePeriods.includes(timePeriod)) return false
        if(filters.birthDate && filters.birthDate !== birthDate) return false
        if(filters.deathDate && filters.deathDate !== deathDate) return false
        return true
    }).map(author => ({...author, type: 'author'}))
}

function searchThruBooks(books:BookCard[], search:string, filters:Filters, favorites:GeneralItem[]) {
    return books.filter(({title, timePeriod, authors, genres, slug}) => {
        if(!title.match(ignoreCapsAndAccentsRegex(search))) return false
        if(filters.favorites && !favorites.find(fav => fav.id === slug)) return false
        if(filters.timePeriods.length > 0 && !filters.timePeriods.includes(timePeriod)) return false
        if(filters.authors.length > 0 && !filters.authors.find(author => authors.includes(author))) return false
        if(filters.genres.length > 0 && !filters.genres.find(genre => genres.includes(genre))) return false
        return true
    }).map(book => ({...book, type: 'book'}))
}

function searchThruPassages(passages:PassageCard[], search:string, filters:Filters, favorites:GeneralItem[]) {
    return passages.filter(({name, book, slug}) => {
        if(!name.match(ignoreCapsAndAccentsRegex(search))) return false
        if(filters.favorites && !favorites.find(fav => fav.id === slug)) return false
        if(filters.books.length > 0 && !filters.books.includes(book ? book.slug : '')) return false
        if(filters.timePeriods.length > 0 && !filters.timePeriods.includes(book?.timePeriod)) return false
        if(filters.authors.length > 0 && !filters.authors.find(author => book.authors.includes(author))) return false
        if(filters.genres.length > 0 && !filters.genres.find(genre => book.genres.includes(genre))) return false
        return true
    }).map(passage => ({...passage, type: 'passage'}))
}

function searchThruAllItems(libraryItems:LibraryItems, search:string, filters:Filters, favorites:GeneralItem[]) {
    const items = [];
    items.push(...searchThruAuthors(libraryItems.authors, search, filters, favorites))
    items.push(...searchThruBooks(libraryItems.books, search, filters, favorites))
    items.push(...searchThruPassages(libraryItems.passages, search, filters, favorites))
    return items
}

export function findDisplayItems(libraryItems:LibraryItems, search:string, filters:Filters, favorites:GeneralItem[]) {
    const {libraryItem:searchItem} = filters
    const lcSearch = search.toLowerCase()
    if(searchItem === 'none') return searchThruAllItems(libraryItems, lcSearch, filters, favorites)
    if(searchItem === 'authors') return searchThruAuthors(libraryItems.authors, lcSearch, filters, favorites)
    if(searchItem === 'books') return searchThruBooks(libraryItems.books, lcSearch, filters, favorites)
    return searchThruPassages(libraryItems.passages, lcSearch, filters, favorites)
}


function getListItemInfoForPassage(item:PassageCard&{type:string}) {
    return {
        title: item.name,
        subtitle: item.book?.title,
        image: item.book?.image,
        link: {
            href: '/library/passages/[slug]',
            as: `/library/passages/${item.slug}`
        }
    }
}

function getListInfoForBook(item:BookCard&{type:string}, authors:AuthorCard[]) {
    return {
        title: item.title,
        subtitle: item.authors.map(author => authors.find(a => a.slug === author)).map(a => `${a.firstName} ${a.lastName}`).join(', '),
        image: item.image,
        link: {
            href: '/library/books/[slug]',
            as: `/library/books/${item.slug}`
        }
    }
}

function getListInfoForAuthor(item:AuthorCard&{type:string}) {
    return {
        title: `${item.firstName} ${item.lastName}`,
        subtitle: `${item.birthDate} - ${item.deathDate}`,
        image: item.image,
        link: {
            href: '/library/authors/[slug]',
            as: `/library/authors/${item.slug}`
        }
    }
}

export function getListItemInfo(items, authors:AuthorCard[]) {
    return items.map(item => item.type === 'author' ? getListInfoForAuthor(item) : item.type === 'book' ? getListInfoForBook(item, authors) :
    getListItemInfoForPassage(item))
}

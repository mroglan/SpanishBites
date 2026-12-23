import {allAuthors, allBooks, allPassages, allTimePeriods, allGenres, allBlogPosts, allBites} from 'content-collections'

// Generated data is loaded once. Maps provide direct slug lookups; no file reads
// or generic collection queries happen while rendering a page.
export const authorsBySlug = new Map(allAuthors.map(author => [author.slug, author]))
export const booksBySlug = new Map(allBooks.map(book => [book.slug, book]))
export const passagesBySlug = new Map(allPassages.map(passage => [passage.slug, passage]))
export const periodsBySlug = new Map(allTimePeriods.map(period => [period.slug, period]))
export const genresBySlug = new Map(allGenres.map(genre => [genre.slug, genre]))
export const postsBySlug = new Map(allBlogPosts.map(post => [post.slug, post]))
export const bitesBySlug = new Map(allBites.map(bite => [bite.slug, bite]))

function periodSummary(slug: string) { const period = periodsBySlug.get(slug); return period ? {slug: period.slug, name: period.name} : null }

// Explicit page view models. Source records retain their slug relationships.
const withoutMeta = <T extends {_meta: unknown}>(record: T): Omit<T, '_meta'> => { const {_meta, ...content} = record; return content }
// Lists and previews omit the author's Detailed Info text (the Markdown body); only
// the author page needs it.
const withoutBody = <T extends {_meta: unknown; content: string}>(record: T): Omit<T, '_meta'|'content'> => { const {_meta, content, ...rest} = record; return rest }
export const authorCards = allAuthors.map(a => ({...withoutBody(a), timePeriod: a.timePeriodSlug}))
export const bookCards = allBooks.map(b => ({...withoutBody(b), desc: b.content, authors: b.authorSlugs, genres: b.genreSlugs, timePeriod: b.timePeriodSlug}))
export function authorSummary(slug: string) {
    const a = authorsBySlug.get(slug)
    return a ? {...withoutBody(a), timePeriod: periodSummary(a.timePeriodSlug)} : null
}
export function authorDetail(slug: string) {
    const a = authorsBySlug.get(slug)
    return a ? {...withoutMeta(a), detailedInfo: a.content, timePeriod: periodSummary(a.timePeriodSlug)} : null
}
export function bookDetail(slug: string) {
    const b = booksBySlug.get(slug)
    return b ? {...withoutMeta(b), desc: b.content, authors: b.authorSlugs.map(authorDetail),
        genres: b.genreSlugs.map(s => genresBySlug.get(s)), timePeriod: periodSummary(b.timePeriodSlug)} : null
}
export const bookList = bookCards.map(b => ({...b, authors: b.authorSlugs.map(authorSummary)}))
const bookCardsBySlug = new Map(bookCards.map(book => [book.slug, book]))
export const passageCards = allPassages.map(({content: _analysis, ...p}) => ({...withoutMeta(p),
    book: bookCardsBySlug.get(p.bookSlug) || null, authors: p.authorSlugs.map(authorSummary)}))
export function passageDetail(slug: string) {
    const p = passagesBySlug.get(slug)
    return p ? {...withoutMeta(p), commentary: p.content, book: bookDetail(p.bookSlug), authors: p.authorSlugs.map(authorDetail)} : null
}
export const authorList = allAuthors.map(a => authorSummary(a.slug))
// Chronological by start year, as on the old site; on a tie the longer period comes first.
const endYear = (p: {dateRange: string[]}) => Number(p.dateRange[1]) || Infinity
export const timePeriods = allTimePeriods.map(withoutMeta)
    .sort((a, b) => Number(a.dateRange[0]) - Number(b.dateRange[0]) || endYear(b) - endYear(a))
export const genres = allGenres.map(withoutMeta)
export const blogPosts = [...allBlogPosts].sort((a,b) => b.releaseDate.localeCompare(a.releaseDate))

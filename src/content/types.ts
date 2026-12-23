import type {Author as SourceAuthor, Book as SourceBook, Passage as SourcePassage, TimePeriod as SourcePeriod, Genre as SourceGenre, BlogPost as SourcePost, Bite as SourceBite} from 'content-collections'
// Presentation contracts select only the data a component consumes. The schema
// remains the source of truth for each content field's type.
export type Author = Omit<SourceAuthor, '_meta'>
export type Book = Omit<SourceBook, '_meta'>
export type Passage = Omit<SourcePassage, '_meta'>
export type TimePeriod = Omit<SourcePeriod, '_meta'>
export type Genre = Omit<SourceGenre, '_meta'>
export type BlogPost = Omit<SourcePost, '_meta'>
export type Bite = Omit<SourceBite, '_meta'>
export type TimelineEvent = TimePeriod['spainEvents'][number]
// List and preview data leave out the author's Detailed Info text; only the
// author page (AuthorDetail) carries it.
export type AuthorCard = Pick<Author, 'slug'|'firstName'|'lastName'|'birthDate'|'deathDate'|'image'|'keyPoints'|'relevantWorks'> & {timePeriod: string}
export type AuthorSummary = Omit<AuthorCard, 'timePeriod'> & {timePeriod: Pick<TimePeriod, 'slug'|'name'> | null}
export type AuthorDetail = AuthorSummary & {detailedInfo: string}
export type BookCard = Pick<Book, 'slug'|'title'|'image'|'detailedInfo'> & {desc: string; authors: string[]; genres: string[]; timePeriod: string}
export type BookListItem = Omit<BookCard, 'authors'> & {authors: AuthorSummary[]}
export type BookDetail = Omit<BookCard, 'authors'|'genres'|'timePeriod'> & {authors: AuthorDetail[]; genres: Genre[]; timePeriod: Pick<TimePeriod, 'slug'|'name'> | null}
export type PassageCard = Pick<Passage, 'slug'|'name'|'desc'|'spanishText'|'englishText'|'vocab'> & {book: BookCard | null; authors?: AuthorSummary[]}
export type PassageDetail = Omit<PassageCard, 'book'> & {commentary: string; book: BookDetail | null}
export type FeaturedBite = Omit<Bite, 'content'> & {text: string}
export interface GeneralItem {type: string; id: string}

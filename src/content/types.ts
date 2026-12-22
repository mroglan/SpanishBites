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
export type AuthorCard = Pick<Author, 'slug'|'firstName'|'lastName'|'birthDate'|'deathDate'|'image'|'keyPoints'|'relevantWorks'> & {timePeriod: string; detailedInfo: string}
export type AuthorDetail = Omit<AuthorCard, 'timePeriod'> & {timePeriod: Pick<TimePeriod, 'slug'|'name'> | null}
export type BookCard = Pick<Book, 'slug'|'title'|'image'|'detailedInfo'> & {desc: string; authors: string[]; genres: string[]; timePeriod: string}
export type BookListItem = Omit<BookCard, 'authors'> & {authors: AuthorDetail[]}
export type BookDetail = Omit<BookCard, 'authors'|'genres'|'timePeriod'> & {authors: AuthorDetail[]; genres: Genre[]; timePeriod: Pick<TimePeriod, 'slug'|'name'> | null}
export type PassageCard = Pick<Passage, 'slug'|'name'|'desc'|'spanishText'|'englishText'|'vocab'> & {commentary: string; book: BookCard | null; authors?: AuthorDetail[]}
export type PassageDetail = Omit<PassageCard, 'book'> & {book: BookDetail | null}
export type FeaturedBite = Omit<Bite, 'content'> & {text: string}
export interface GeneralItem {type: string; id: string}

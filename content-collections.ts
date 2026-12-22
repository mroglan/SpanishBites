import {defineCollection, defineConfig} from '@content-collections/core'
import {z} from 'zod'
import schedule from './config/bite-schedule.json'

const slug = z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/)
const optionalSlug = z.union([slug, z.literal('')])
const text = z.string()
const link = z.object({name: text, link: text})
const event = z.object({title: text, desc: text, location: text, image: text, date: text})
const identity = <T extends {_meta: {path: string}}>(document: T) => ({...document, slug: slug.parse(document._meta.path)})

function checkReferences(owner: string, references: string[], documents: {_meta: {path: string}}[]) {
    const available = new Set(documents.map(doc => doc._meta.path))
    for (const ref of references) if (ref && !available.has(ref)) throw new Error(`${owner}: missing reference ${ref}`)
}

const authors = defineCollection({
    name: 'authors', typeName: 'Author', directory: 'content/authors', include: '*.md',
    schema: z.object({firstName: text, lastName: text, birthDate: text, deathDate: text,
        image: text, keyPoints: z.array(text), relevantWorks: z.array(link), influences: z.array(link).default([]),
        timePeriodSlug: optionalSlug, content: text}),
    transform: (doc, context) => {
        checkReferences(doc._meta.path, [doc.timePeriodSlug], context.documents(timePeriods))
        return identity(doc)
    },
})
const books = defineCollection({
    name: 'books', typeName: 'Book', directory: 'content/books', include: '*.md',
    schema: z.object({title: text, image: text, detailedInfo: text, authorSlugs: z.array(slug),
        genreSlugs: z.array(slug), timePeriodSlug: optionalSlug, content: text}),
    transform: (doc, context) => {
        checkReferences(doc._meta.path, doc.authorSlugs, context.documents(authors))
        checkReferences(doc._meta.path, doc.genreSlugs, context.documents(genres))
        checkReferences(doc._meta.path, [doc.timePeriodSlug], context.documents(timePeriods))
        return identity(doc)
    },
})
const passages = defineCollection({
    name: 'passages', typeName: 'Passage', directory: 'content/passages', include: '*.md',
    schema: z.object({name: text, desc: text, authorSlugs: z.array(slug), bookSlug: optionalSlug,
        spanishText: text, englishText: text, vocab: z.array(z.object({term: text, def: text})), content: text}),
    transform: (doc, context) => {
        checkReferences(doc._meta.path, doc.authorSlugs, context.documents(authors))
        checkReferences(doc._meta.path, [doc.bookSlug], context.documents(books))
        return identity(doc)
    },
})
const timePeriods = defineCollection({
    name: 'timePeriods', typeName: 'TimePeriod', directory: 'content/time-periods', include: '*.md',
    schema: z.object({name: text, dateRange: z.array(text), spainEvents: z.array(event), worldEvents: z.array(event), content: text}),
    transform: doc => identity(doc),
})
const genres = defineCollection({
    name: 'genres', typeName: 'Genre', directory: 'content/genres', include: '*.md',
    schema: z.object({name: text, content: text}), transform: doc => identity(doc),
})
const blogPosts = defineCollection({
    name: 'blogPosts', typeName: 'BlogPost', directory: 'content/blog', include: '*.md',
    schema: z.object({title: text, subtitle: text, releaseDate: text, keyWords: z.array(text), content: text}), transform: doc => identity(doc),
})
const bites = defineCollection({
    name: 'bites', typeName: 'Bite', directory: 'content/bites', include: '*.md',
    schema: z.object({name: text, author: text, image: text, work: text, desc: text, dates: z.array(text), content: text}), transform: doc => identity(doc),
    onSuccess: documents => {
        new Intl.DateTimeFormat('en-US', {timeZone: schedule.timezone})
        const available = new Set(documents.map(doc => doc._meta.path))
        for (const [date, bite] of Object.entries(schedule.schedule)) {
            if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || Number.isNaN(Date.parse(date)) || new Date(date).toISOString().slice(0, 10) !== date) throw new Error(`Invalid scheduled date: ${date}`)
            if (!available.has(bite)) throw new Error(`Schedule ${date}: missing bite ${bite}`)
        }
    },
})
export default defineConfig({content: [authors, books, passages, timePeriods, genres, blogPosts, bites]})

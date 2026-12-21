import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'

const folders = {authors: 'authors', books: 'books', passages: 'passages', timePeriods: 'time-periods', genres: 'genres', blogPosts: 'blog', bites: 'bites'}
const fields = {authors: ['detailedInfo'], books: ['desc', 'detailedInfo'], passages: ['spanishText', 'englishText', 'commentary'], timePeriods: ['intro'], genres: [], blogPosts: ['content'], bites: ['text']}

export function readRecords(name: string): any[] {
    if (!folders[name]) throw new Error(`Unknown content collection: ${name}`)
    const directory = path.join(process.cwd(), 'content', folders[name])
    return fs.readdirSync(directory).filter(file => file.endsWith('.md')).sort().map(file => {
        const slug = file.slice(0, -3)
        if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) throw new Error(`Invalid slug: ${file}`)
        const {data, content} = matter(fs.readFileSync(path.join(directory, file), 'utf8'))
        const record: any = {...data, _id: slug}
        const bodyFields = fields[name]
        if (bodyFields.length === 1) record[bodyFields[0]] = content.trim()
        if (bodyFields.length > 1) {
            const parts = content.split(/<!-- field: (\w+) -->/)
            if (parts[0].trim()) throw new Error(`Content before first field in ${file}`)
            const seen = new Set<string>()
            for (let i = 1; i < parts.length; i += 2) {
                const field = parts[i]
                if (!bodyFields.includes(field) || seen.has(field)) throw new Error(`Invalid or duplicate field ${field} in ${file}`)
                seen.add(field)
                record[field] = parts[i + 1].trim()
            }
            for (const field of bodyFields) if (!seen.has(field)) throw new Error(`Missing field ${field} in ${file}`)
        }
        return record
    })
}

// Resolve relationships from their single source record; never write populated copies.
export function collection(name: string): any[] {
    const records: {[name: string]: any[]} = {}
    const load = (type: string) => records[type] || (records[type] = readRecords(type))
    const resolve = (type: string, slug: string, owner: string) => {
        if (!slug) return null
        const record = load(type).find(r => r._id === slug)
        if (!record) throw new Error(`Broken reference ${owner} -> ${type}/${slug}`)
        return populate(type, record)
    }
    const populate = (type: string, record: any): any => {
        const r = {...record}
        if (type === 'authors' || type === 'books') r.timePeriod = resolve('timePeriods', r.timePeriod, r._id)
        if (type === 'books' || type === 'passages') r.authors = (r.authors || []).map(slug => resolve('authors', slug, r._id))
        if (type === 'books') r.genres = (r.genres || []).map(slug => resolve('genres', slug, r._id))
        if (type === 'passages') r.book = resolve('books', r.book, r._id)
        return r
    }
    return load(name).map(r => populate(name, r))
}
export const refId = (value: any): string => typeof value === 'string' ? value : value?._id || ''
export const authorRecords = () => collection('authors')
export const flatBook = (b: any) => ({...b, authors: (b.authors || []).map(refId), genres: (b.genres || []).map(refId), timePeriod: refId(b.timePeriod)})

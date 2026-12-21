import fs from 'fs'
import path from 'path'
// Temporary read-only source until the Markdown migration.
export function collection(name: string): any[] {
    return JSON.parse(fs.readFileSync(path.join(process.cwd(), 'data-recovered', 'collections', name + '.json'), 'utf8'))
}
export const refId = (value: any): string => typeof value === 'string' ? value : value?._id || value?.id || ''
export function authorRecords(): any[] {
    const authors = collection('authors')
    for (const book of collection('books')) for (const embedded of book.authors || []) {
        const author = authors.find(a => a._id === refId(embedded))
        if (author && embedded.detailedInfo && !author.detailedInfo) author.detailedInfo = embedded.detailedInfo
    }
    return authors
}
export const flatBook = (b: any) => ({...b, authors: (b.authors || []).map(refId), genres: (b.genres || []).map(refId), timePeriod: refId(b.timePeriod)})

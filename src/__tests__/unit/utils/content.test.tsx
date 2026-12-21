import React from 'react'
import {renderToStaticMarkup} from 'react-dom/server'
import {collection, readRecords} from '../../../utils/content'
import TextDisplay from '../../../components/mui-rte/TextDisplay'

describe('Markdown content', () => {
    it('loads all migrated records and resolves every relationship', () => {
        const counts = {authors: 74, books: 49, passages: 56, timePeriods: 15, genres: 31, blogPosts: 11, bites: 2}
        Object.entries(counts).forEach(([name, count]) => {
            const records = collection(name)
            expect(records).toHaveLength(count)
            expect(new Set(records.map(r => r._id)).size).toBe(count)
            records.forEach(r => expect(r._id).toMatch(/^[a-z0-9]+(?:-[a-z0-9]+)*$/))
        })
    })
    it('keeps relationships as slugs in source and resolves shared author data', () => {
        const raw = readRecords('books')[0]
        expect(typeof raw.authors[0]).toBe('string')
        const book = collection('books').find(b => b._id === raw._id)
        const author = collection('authors').find(a => a._id === raw.authors[0])
        expect(book.authors[0]).toEqual(author)
        expect(typeof raw.timePeriod).toBe('string')
    })
    it('renders lists, emphasis, links and intentional poetry line breaks without a browser', () => {
        const html = renderToStaticMarkup(<TextDisplay text={'## Themes\n\n- **Love**\n- *Nature*\n\nFirst line  \nSecond line\n\n[Read more](/library)'} />)
        expect(html).toContain('<h2>Themes</h2>')
        expect(html).toContain('<ul>')
        expect(html).toContain('<strong>Love</strong>')
        expect(html).toContain('<em>Nature</em>')
        expect(html).toContain('<br/>')
        expect(html).toContain('href="/library"')
    })
    it('does not execute raw HTML in content', () => {
        const html = renderToStaticMarkup(<TextDisplay text={'<script>alert(1)</script>'} />)
        expect(html).not.toContain('<script>')
    })
})

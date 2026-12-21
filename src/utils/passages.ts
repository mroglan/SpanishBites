import {collection, flatBook, refId} from './content'
export const getAllPassages = async () => collection('passages').map(p => ({...p, book: p.book ? flatBook(p.book) : null}))
export const getPassage = async (id: string) => {
    const p = collection('passages').find(p => p._id === id)
    if (!p) return null
    return {...p, book: collection('books').find(b => b._id === refId(p.book)) || null}
}

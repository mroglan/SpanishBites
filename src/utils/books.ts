import {collection, flatBook} from './content'
export const getAllBooks = async () => collection('books').map(b => ({...flatBook(b), authors: b.authors}))
export const getAllUnpopulatedBooks = async () => collection('books').map(flatBook)
export const getBook = async (id: string) => collection('books').find(b => b._id === id) || null

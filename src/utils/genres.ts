import {collection} from './content'
export const getAllGenres = async () => collection('genres')
export const getGenre = async (id: string) => collection('genres').find(r => r._id === id) || null

import {collection} from './content'
export const getTodayBite = async () => collection('bites')[0] || null

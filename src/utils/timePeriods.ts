import {collection} from './content'
export const getAllTimePeriods = async () => collection('timePeriods')
export const getTimePeriod = async (id: string) => collection('timePeriods').find(r => r._id === id) || null

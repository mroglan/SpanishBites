import {authorRecords, refId} from './content'
export const getAllAuthors = async () => authorRecords()
export const getAllUnpopulatedAuthors = async () => authorRecords().map(a => ({...a, timePeriod: refId(a.timePeriod)}))
export const getAuthor = async (id: string) => authorRecords().find(a => a._id === id) || null

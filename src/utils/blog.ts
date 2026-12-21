import {collection} from './content'
const posts = () => collection('blogPosts').sort((a,b) => b.releaseDate.localeCompare(a.releaseDate))
export const getPostDatesForCurrentYear = async () => posts().map(p => p.releaseDate)
export const getPostFromReleaseDate = async (date: string) => posts().find(p => p.releaseDate === date) || null
export const getInitialRecentBlogPosts = async () => posts()
export const loadMoreBlogPosts = async (after: any) => posts().filter(p => p.releaseDate < after[0])

export const getPostSlugs = async () => posts().map(p => p._id)
export const getPost = async (slug: string) => posts().find(p => p._id === slug) || null

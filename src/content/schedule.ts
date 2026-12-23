import schedule from '../../config/bite-schedule.json'
import {bitesBySlug} from './catalog'

export interface BiteSchedule {
    timezone: string;
    schedule: {[date: string]: string};
}

export function scheduledBiteSlug(config: BiteSchedule, now: Date): string | null {
    const parts = new Intl.DateTimeFormat('en-US', {
        timeZone: config.timezone, year: 'numeric', month: '2-digit', day: '2-digit'
    }).formatToParts(now)
    const part = (name: string) => parts.find(p => p.type === name)!.value
    const date = `${part('year')}-${part('month')}-${part('day')}`
    return config.schedule[date] || null
}

export const getTodayBite = (now = new Date()) => {
    const config: BiteSchedule = schedule
    const slug = scheduledBiteSlug(config, now)
    if (!slug) return null
    const bite = bitesBySlug.get(slug)
    if (!bite) throw new Error(`Scheduled bite does not exist: ${slug}`)
    return {...bite, text: bite.content}
}

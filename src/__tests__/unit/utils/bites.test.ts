import config from '../../../../config/bite-schedule.json'
import {getTodayBite, scheduledBiteSlug} from '../../../content/schedule'
import {allBites} from 'content-collections'

describe('bite schedule', () => {
    it('covers every day through 2035 with existing bites, including leap day', () => {
        const slugs = new Set(allBites.map(b => b.slug))
        let count = 0
        for (let day = new Date('2026-12-21T12:00:00Z'); day <= new Date('2035-12-31T12:00:00Z'); day.setUTCDate(day.getUTCDate() + 1)) {
            expect(slugs.has(config.schedule[day.toISOString().slice(0,10)])).toBe(true)
            count++
        }
        expect(Object.keys(config.schedule)).toHaveLength(count)
        expect(config.schedule['2028-02-29']).toBeTruthy()
        expect(config.schedule['2032-02-29']).toBeTruthy()
    })
    it('switches at Chicago midnight rather than UTC midnight', () => {
        expect(scheduledBiteSlug(config, new Date('2026-12-22T05:59:59Z'))).toBe('caesura')
        expect(scheduledBiteSlug(config, new Date('2026-12-22T06:00:00Z'))).toBe('life-as-a-sea-voyage')
        expect(scheduledBiteSlug(config, new Date('2027-07-02T04:59:59Z'))).toBe(config.schedule['2027-07-01'])
        expect(scheduledBiteSlug(config, new Date('2027-07-02T05:00:00Z'))).toBe(config.schedule['2027-07-02'])
    })
    it('returns the scheduled record and no bite outside the schedule', async () => {
        expect((await getTodayBite(new Date('2026-12-21T18:00:00Z'))).slug).toBe('caesura')
        expect(await getTodayBite(new Date('2036-01-01T18:00:00Z'))).toBeNull()
    })
})

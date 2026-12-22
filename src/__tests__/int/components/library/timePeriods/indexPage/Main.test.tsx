import React from 'react'
import {mount} from 'enzyme'

import Main from '../../../../../../components/library/timePeriods/indexPage/Main'
import styles from '../../../../../../styles/ResourceList.module.css'

describe('TimePeriods Index Page Main', () => {

    const timePeriods = [
        {slug: 'period1', name: '', dateRange: [], content: '', spainEvents: [], worldEvents: []},
        {slug: 'period2', name: '', dateRange: [], content: '', spainEvents: [], worldEvents: []}
    ]
    const authors = [{slug: '1', firstName: 'test', lastName: 'a', keyPoints: [''], relevantWorks: [], birthDate: '', deathDate: '', image: '', detailedInfo: '',
    timePeriod: 'period1'},
    {slug: '2', firstName: 'test', lastName: 'a', keyPoints: [''], relevantWorks: [], birthDate: '', deathDate: '', image: '', detailedInfo: '',
    timePeriod: 'period2'},
    {slug: '3', firstName: 'test', lastName: 'a', keyPoints: [''], relevantWorks: [], birthDate: '', deathDate: '', image: '', detailedInfo: '',
    timePeriod: 'period1'},
    {slug: '4', firstName: 'test', lastName: 'a', keyPoints: [''], relevantWorks: [], birthDate: '', deathDate: '', image: '', detailedInfo: '',
    timePeriod: 'period2'},
    {slug: '5', firstName: 'test', lastName: 'a', keyPoints: [''], relevantWorks: [], birthDate: '', deathDate: '', image: '', detailedInfo: '',
    timePeriod: 'period2'}]

    const books = [{title: '', desc: '', timePeriod: 'period1', authors: ['1'], genres: [], slug: '', image: '', detailedInfo: '' }]

    const wrapper = mount(<Main timePeriods={timePeriods} authors={authors} books={books} />)

    it('Displays correct number of time periods', () => {
        expect(wrapper.find(`.${styles['period-root']}`).length).toEqual(2)
    })

    it('Sorts authors to each Time Period', () => {
        expect(wrapper.find(`.${styles['content-list-container']}`).at(0).find('img').length).toEqual(2)
        expect(wrapper.find(`.${styles['content-list-container']}`).at(2).find('img').length).toEqual(3)
    })

    it('Sorts books into each Time Period', () => {
        expect(wrapper.find(`.${styles['content-list-container']}`).at(1).find('img').length).toEqual(1)
    })

    it('Populates TabNav with periods', () => {
        expect(wrapper.find('[data-testid="periodTabName"]').filter('p').length).toEqual(2)
    })
})
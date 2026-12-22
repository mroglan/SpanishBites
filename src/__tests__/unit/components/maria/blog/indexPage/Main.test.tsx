import React from 'react'
import {shallow} from 'enzyme'

import Main from '../../../../../../components/maria/blog/indexPage/Main'
import styles from '../../../../../../styles/Blog.module.css'

describe('IndexPage Main', () => {

    const blogPosts = [
        {slug: '1', title: '', subtitle: '', content: '', releaseDate: '01-01-2021', keyWords: []},
        {slug: '2', title: '', subtitle: '', content: '', releaseDate: '01-01-2021', keyWords: []},
        {slug: '3', title: '', subtitle: '', content: '', releaseDate: '01-01-2021', keyWords: []}
    ]

    const wrapper = shallow(<Main posts={blogPosts} />)

    it('Displays three blog posts', () => {
        expect(wrapper.find('[data-testid="post-container"]').length).toEqual(3)
    })
})
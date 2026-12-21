import React, {useMemo, useState} from 'react'
import {Box, Typography, Divider, NoSsr} from '@material-ui/core'
import Link from 'next/link'
import styles from '../../../../styles/Resource.module.css'
import {SecondaryLink} from '../../../items/links'
import TextDisplay from '../../../mui-rte/TextDisplay'
import {ClientCookieUser, FullyPopulatedClientPassage, GeneralItem} from '../../../../database/dbInterfaces'
import PassageDisplay from './PassageDisplay'
import AnalysisDisplay from './AnalysisDisplay'
import useSWR from 'swr'
import {GoldSecondaryButton} from '../../../items/buttons'

interface Props {
    passage: FullyPopulatedClientPassage;
    user: ClientCookieUser;
}

export default function Main({passage, user}:Props) {

    const authors:any[] = passage.authors

    const favorites = null; const isValidating = false

    const resourceInfo = passage

    const [loading, setLoading] = useState(false)


    const isFavorite = useMemo(() => {
        if(!favorites) return false
        return !!favorites.find(fav => fav.id === passage._id)
    }, [isValidating, favorites])

    return (
        <div className={styles['passage-main']}>
            <div className={styles['passage-basic-info']}>
                <Box>
                    <Typography variant="h4">
                        {passage.name}
                    </Typography>
                </Box>
                <Box mt={1}>
                    <Typography variant="h6">
                        {passage.book && <span>
                            From <Link href="/library/books/[id]" as={`/library/books/${passage.book._id}`}>
                            <a>
                                <SecondaryLink variant="inherit">
                                    <i>{passage.book.title}</i>
                                </SecondaryLink>
                            </a>
                        </Link>
                        </span>} 
                        {passage.authors.length > 0 && <span>
                            {' '}by {authors.map((author, i) => (
                                <Link key={i} href="/library/authors/[id]" as={`/library/authors/${author._id}`}>
                                    <a>
                                        <SecondaryLink variant="inherit">
                                            {author.firstName + ' ' + author.lastName}
                                            {i + 1 < authors.length ? ', ' : ''}
                                        </SecondaryLink>
                                    </a>
                                </Link>
                            ))}
                        </span>}
                    </Typography>
                </Box>
                <Box my={1}>
                    <Typography variant="body1">
                        {passage.desc}
                    </Typography>
                </Box>

            </div>
            <div className={styles['passage-content']}>
                <div className={styles['passage-text-container']}>
                    <Box >
                        <PassageDisplay englishText={passage.englishText} spanishText={passage.spanishText} vocab={passage.vocab} />
                    </Box>
                </div>
                <AnalysisDisplay info={resourceInfo} user={user} passageId={passage._id}/>
            </div>
        </div>
    )
}

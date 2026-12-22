import React, {useMemo, useState} from 'react'
import {Box, Typography, Divider, NoSsr} from '@mui/material'
import Link from 'next/link'
import styles from '../../../../styles/Resource.module.css'
import {SecondaryLink} from '../../../items/links'
import TextDisplay from '../../../markdown/TextDisplay'
import {PassageDetail, GeneralItem} from '../../../../content/types'
import PassageDisplay from './PassageDisplay'
import AnalysisDisplay from './AnalysisDisplay'
import {GoldSecondaryButton} from '../../../items/buttons'

interface Props {
    passage: PassageDetail;
}

export default function Main({passage}:Props) {

    const authors:any[] = passage.authors


    const resourceInfo = passage




    return (
        <div className={styles['passage-main']}>
            <div className={styles['passage-basic-info']}>
                <Box>
                    <Typography variant="h4">
                        {passage.name}
                    </Typography>
                </Box>
                <Box sx={{
                    mt: 1
                }}>
                    <Typography variant="h6">
                        {passage.book && <span>
                            From <Link href="/library/books/[slug]" as={`/library/books/${passage.book.slug}`}>

                            <SecondaryLink variant="inherit">
                                <i>{passage.book.title}</i>
                            </SecondaryLink>

                        </Link>
                        </span>} 
                        {passage.authors.length > 0 && <span>
                            {' '}by {authors.map((author, i) => (
                                <Link
                                    key={i}
                                    href="/library/authors/[slug]"
                                    as={`/library/authors/${author.slug}`}>

                                    <SecondaryLink variant="inherit">
                                        {author.firstName + ' ' + author.lastName}
                                        {i + 1 < authors.length ? ', ' : ''}
                                    </SecondaryLink>

                                </Link>
                            ))}
                        </span>}
                    </Typography>
                </Box>
                <Box sx={{
                    my: 1
                }}>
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
                <AnalysisDisplay info={resourceInfo} passageId={passage.slug}/>
            </div>
        </div>
    );
}

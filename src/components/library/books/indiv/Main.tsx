import React, {useMemo, useState} from 'react'
import {Paper, Box, Typography, Divider} from '@mui/material'
import Link from 'next/link'
import styles from '../../../../styles/Resource.module.css'
import {SecondaryLink} from '../../../items/links'
import TextDisplay from '../../../markdown/TextDisplay'
import { BookDetail, GeneralItem } from '../../../../content/types'
import { GoldPrimaryButton, GoldSecondaryButton } from '../../../items/buttons'
import StarIcon from '@mui/icons-material/Star';

interface Props {
    book: BookDetail;
}

export default function Main({book}:Props) {





    return (
        <>
            <div className={styles['img-container']}>
                <img src={book.image || '/no-profile.jpg'} title={book.title} />

            </div>
            <div className={styles['content-container']}>
                <Paper elevation={3}>
                    <Box sx={{
                        px: 3
                    }}>
                        <Box>
                            <Typography variant="h3" component="h1">
                                {book.title}
                            </Typography>
                        </Box>
                        <Box sx={{
                            pt: 1
                        }}>
                            <Typography variant="h6">
                                By {book.authors.map((author, i) => (
                                    <Link
                                        key={i}
                                        href="/library/authors/[slug]"
                                        as={`/library/authors/${author.slug}`}>

                                        <SecondaryLink variant="inherit">
                                            {author.firstName + ' ' + author.lastName}
                                            {i + 1 < book.authors.length ? ', ' : ''}
                                        </SecondaryLink>

                                    </Link>
                                ))}
                            </Typography>
                        </Box>
                    </Box>
                    <Divider />

                    <Box
                        sx={{
                            px: 3,
                            pt: 2
                        }}>
                        <Box>
                            <Typography variant="h6">
                                Time Period: <Link
                                href="/library/timeperiods/[slug]"
                                as={`/library/timeperiods/${book.timePeriod.slug}`}>

                                <SecondaryLink variant="inherit">
                                    {book.timePeriod.name}
                                </SecondaryLink>

                            </Link>
                            </Typography>
                        </Box>
                        <Box sx={{
                            pt: 1
                        }}>
                            <Typography variant="h6">
                                Genre: {book.genres.map((genre, i) => (
                                    <Link
                                        key={i}
                                        href="/library/genres/[slug]"
                                        as={`/library/genres/${genre.slug}`}>

                                        <SecondaryLink variant="inherit">
                                            {genre.name}
                                            {i + 1 < book.genres.length ? ', ' : ''}
                                        </SecondaryLink>

                                    </Link>
                                ))}
                            </Typography>
                        </Box>
                        <Box sx={{
                            pt: 1
                        }}>
                            <Box sx={{
                                maxWidth: "90ch"
                            }}>
                                <TextDisplay text={book.desc} />
                            </Box>
                        </Box>
                    </Box>
                </Paper>
            </div>
        </>
    );
}

import React, {useState, useMemo} from 'react'
import {TimePeriod, AuthorCard, BookCard, BookDetail} from '../../../../content/types'
import styles from '../../../../styles/ResourceList.module.css'
import {Box, Typography, Divider, Grid, Collapse} from '@mui/material'
import Link from 'next/link'
import {PrimaryLink, SecondaryLink} from '../../../items/links'
import TextDisplay from '../../../markdown/TextDisplay'
import {SmallCollage} from '../../../items/collage'
import Accordion from '@mui/material/Accordion';
import AccordionSummary from '@mui/material/AccordionSummary';
import AccordionDetails from '@mui/material/AccordionDetails';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';

interface Props {
    timePeriods: TimePeriod[];
    authors: AuthorCard[][];
    books: BookDetail[][];
}

interface ContentItem {
    title: {text:string;href:string;as:string};
    subtitle: string;
    img: string;
}

export function ContentItem({title, subtitle, img}:ContentItem) {

    return (
        <div>
            <Grid container wrap="nowrap" spacing={2} sx={{
                alignItems: "center"
            }}>
                <Grid sx={{flexShrink: 0}}>
                    <img src={img || '/no-profile.jpg'} alt={title.text}
                    title={title.text} style={{maxHeight: 100}} />
                </Grid>
                <Grid style={{flexGrow: 1}}>
                    <Box>
                        <Link href={title.href} as={title.as} data-testid="authorName">

                            <PrimaryLink variant="body1">
                                {title.text}
                            </PrimaryLink>

                        </Link>
                    </Box>
                    <Box sx={{
                        mt: 1
                    }}>
                        <Typography variant="body1">
                            {subtitle}
                        </Typography>
                    </Box>
                </Grid>
            </Grid>
        </div>
    );
}

export default function List({timePeriods, authors, books}:Props) {

    const [previewOnly, setPreviewOnly] = useState(timePeriods.map(period => true))

    const viewMore = (i:number) => {
        const copy = [...previewOnly]
        copy[i] = false
        setPreviewOnly(copy)
    }

    const authorContent = useMemo(() => {
        return authors.map(authorArr => authorArr.map(author => ({
            title: {
                text: author.firstName + ' ' + author.lastName,
                href: '/library/authors/[slug]',
                as: `/library/authors/${author.slug}`
            },
            subtitle: `${author.birthDate} - ${author.deathDate}`,
            img: author.image
        })))
    }, [authors])

    const bookContent = useMemo(() => {
        return books.map(bookArr => bookArr.map(book => ({
            title: {
                text: book.title,
                href: '/library/books/[slug]',
                as: `/library/books/${book.slug}`
            },
            subtitle: book.authors.map((author, i) => (
                author.firstName + ' ' + author.lastName + (i + 1 === book.authors.length ? '' : ', ' )
            )).join(''),
            img: book.image
        })))
    }, [books])

    return (
        <Box>
            {timePeriods.map((period, i) => (
                <div className={`${styles['period-root']} ${i + 1 < timePeriods.length ? styles['timeline-line'] : ''}`} key={i}>
                    <div className={`${styles['period-content']} ${i > 0 ? styles['top-dot'] : ''} ${i + 1 < timePeriods.length ? styles['bottom-dot'] : ''}`}>
                        <Box sx={{
                            textAlign: "center"
                        }}>
                            <Link href="/library/timeperiods/[slug]" as={`/library/timeperiods/${period.slug}`} data-testid="periodListItemName">

                                <PrimaryLink variant="h5">
                                    {period.name} ({period.dateRange[0]} - {period.dateRange[1]})
                                </PrimaryLink>

                            </Link>
                        </Box>
                        <Box>
                            <Collapse in={!previewOnly[i]} collapsedSize={100}>
                                <div style={{ overflow: 'hidden'}}
                                data-testid="periodListItemIntro">
                                    <TextDisplay text={period.content} />
                                </div>
                            </Collapse>
                            {previewOnly[i] && <Box sx={{
                                mt: 0
                            }}>
                                <SecondaryLink onClick={() => viewMore(i)}
                                style={{cursor: 'pointer'}} variant="body1">
                                    Read more
                                </SecondaryLink>
                            </Box>}
                        </Box>
                        <Divider style={{margin: '1rem 0'}} />
                        <Box>
                            <Accordion classes={{root: styles.accordion}}>
                                <AccordionSummary expandIcon={<ExpandMoreIcon color="secondary" />}>
                                    <Typography color="secondary" variant="body1">
                                        Authors
                                    </Typography>
                                </AccordionSummary>
                                <AccordionDetails>
                                    <div className={styles['content-list-container']}>
                                        {authorContent[i].map(content => (
                                            <div key={content.title.text}>
                                                <ContentItem title={content.title} subtitle={content.subtitle} img={content.img} />
                                            </div>
                                        ))}
                                    </div>
                                </AccordionDetails>
                            </Accordion>
                        </Box>
                        <Box sx={{
                            mt: 2
                        }}>
                            <Accordion classes={{root: styles.accordion}}>
                                <AccordionSummary expandIcon={<ExpandMoreIcon color="secondary" />}>
                                    <Typography color="secondary" variant="body1">
                                        Books
                                    </Typography>
                                </AccordionSummary>
                                <AccordionDetails>
                                    <div className={styles['content-list-container']}>
                                        {bookContent[i].map(content => (
                                            <div key={content.title.text}>
                                                <ContentItem title={content.title} subtitle={content.subtitle} img={content.img} />
                                            </div>
                                        ))}
                                    </div>
                                </AccordionDetails>
                            </Accordion>
                        </Box>
                        <div className={styles['timeperiod-marker']} id={period.slug} />
                    </div>
                </div>
            ))}
        </Box>
    );
}
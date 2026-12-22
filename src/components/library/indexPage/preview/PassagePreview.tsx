import React, {useMemo} from 'react'
import {PassageCard, AuthorCard} from '../../../../content/types'
import {Box, Typography} from '@mui/material'
import styles from '../../../../styles/Library.module.css'
import TextDisplay from '../../../markdown/TextDisplay'

interface PreviewPassage extends Omit<PassageCard, 'book'> {
    book: {
        slug: string;
        title: string;
        genres: string[];
        timePeriod: string;
        authors: AuthorCard[];
    }
}

interface Props {
    passage: PreviewPassage;
}

export default function PreviewPassage({passage}:Props) {

    const authors = useMemo(() => {
        const authorList = passage.authors?.length > 0 ? passage.authors : passage.book?.authors || []
        return authorList.map(({firstName, lastName}) => firstName + ' ' + lastName)
    }, [passage])

    return (
        <Box>
            <Box
                sx={{
                    mx: "50px",
                    textAlign: "center"
                }}>
                <Typography variant="h4">
                    {passage.name}
                </Typography>
            </Box>
            <Box
                sx={{
                    textAlign: "center",
                    mt: 2
                }}>
                {passage.book && <Typography variant="h5">
                    From <i>{passage.book.title}</i>
                </Typography>}
                {authors.length > 0 && <Typography variant="h5">
                    by {authors.join(', ')}
                </Typography>}
            </Box>
            <Box
                sx={{
                    mx: "auto",
                    maxWidth: "90ch",
                    mt: 3
                }}>
                <TextDisplay text={passage.spanishText} />
            </Box>
        </Box>
    );
}

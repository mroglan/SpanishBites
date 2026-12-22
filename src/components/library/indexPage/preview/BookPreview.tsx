import React, {useMemo, useContext} from 'react'
import {BookCard, AuthorCard} from '../../../../content/types'
import {Box, Typography} from '@mui/material'
import styles from '../../../../styles/Library.module.css'
import TextDisplay from '../../../markdown/TextDisplay'

interface PreviewBook extends Omit<BookCard, 'authors'> {
    authors: AuthorCard[];
}

interface Props {
    book: PreviewBook;
}

export default function BookPreview({book}:Props) {

    const bookAuthors = useMemo(() => book.authors.map(({firstName, lastName}) => firstName + ' ' + lastName), [book])

    return (
        <Box>
            <Box
                sx={{
                    mx: "50px",
                    textAlign: "center"
                }}>
                <Typography variant="h4">
                    {book.title}
                </Typography>
            </Box>
            <Box
                sx={{
                    mt: 2,
                    textAlign: "center"
                }}>
                {bookAuthors.length > 0 && <Typography variant="h5">
                    By {bookAuthors.join(', ')}
                </Typography>}
            </Box>
            <Box
                className={styles['picture-grid']}
                sx={{
                    mt: 2,
                    maxWidth: 700,
                    mx: "auto"
                }}>
                <div className={styles['preview-image-container']}>
                    <img src={book.image || '/no-profile.jpg'} />
                </div>
                <div>
                    <Box sx={{
                        ml: 2
                    }}>
                        <TextDisplay text={book.desc} />
                    </Box>
                </div>
            </Box>
        </Box>
    );
}

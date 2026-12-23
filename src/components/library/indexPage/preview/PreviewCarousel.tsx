import {memo} from 'react'
import Link from 'next/link'
import styles from '../../../../styles/Library.module.css'
import {Grid, Box} from '@mui/material'
import {BlueDenseButton, BluePrimaryIconButton} from '../../../items/buttons'
import CloseIcon from '@mui/icons-material/Close';

import AuthorPreview from './AuthorPreview'
import BookPreview from './BookPreview'
import PassagePreview from './PassagePreview'

interface Props {
    item: any;
    closePreview: () => void;
}

export default memo(function PreviewCarousel({item, closePreview}:Props) {

    return (
        <div className={styles['preview-root']}>
            <div className={styles['preview-content']}>
                <div className={styles['preview-visit-container']}>

                </div>
                {item.type === 'author' ? <AuthorPreview author={item} /> : 
                item.type === 'book' ? <BookPreview book={item} /> : 
                <PassagePreview passage={item} /> }
                <div className={styles['preview-close-container']}>
                    <BluePrimaryIconButton data-testid="closepreview-btn" onClick={() => closePreview()} >
                        <CloseIcon />
                    </BluePrimaryIconButton>
                </div>
            </div>
            <div>
                <Box sx={{
                    mb: 1
                }}>
                    <Grid container sx={{
                        justifyContent: "center"
                    }}>
                        <Grid>
                            <Link
                                href={`/library/${item.type}s/[slug]`}
                                as={`/library/${item.type}s/${item.slug}`}>

                                <BlueDenseButton>
                                    Visit Page
                                </BlueDenseButton>

                            </Link>
                        </Grid>
                    </Grid>
                </Box>
            </div>
        </div>
    );
})

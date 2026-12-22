import React, {memo, useContext, useMemo, useState} from 'react'
import Link from 'next/link'
import styles from '../../../../styles/Library.module.css'
import {Grid, Box, Tooltip} from '@mui/material'
import {BlueDenseButton, BluePrimaryIconButton, GoldPrimaryIconButton} from '../../../items/buttons'
import CloseIcon from '@mui/icons-material/Close';
import LaunchIcon from '@mui/icons-material/Launch';
import StarBorderIcon from '@mui/icons-material/StarBorder';
import StarIcon from '@mui/icons-material/Star';
import {FavoritesContext} from '../Main'
import axios from 'axios'

import AuthorPreview from './AuthorPreview'
import BookPreview from './BookPreview'
import PassagePreview from './PassagePreview'

interface Props {
    item: any;
    closePreview: () => void;
}

export default memo(function PreviewCarousel({item, closePreview}:Props) {

    const favorites = useContext(FavoritesContext)

    const [marked, setMarked] = useState(false)

    useMemo(() => {
        if(!favorites) return
        const isFavorite = !!favorites.find(fav => fav.id === item.slug)
        if(marked === isFavorite) return
        setMarked(isFavorite)
    }, [item, favorites])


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

import React, {useState} from 'react'
import {AuthorCard} from '../../../../content/types'
import {Box, Typography} from '@mui/material'
import styles from '../../../../styles/Library.module.css'
import {BulletList} from '../../../items/lists'

interface Props {
    author: AuthorCard;
}

export default function AuthorPreview({author}:Props) {

    return (
        <Box>
            <Box
                sx={{
                    mx: "50px",
                    textAlign: "center"
                }}>
                <Typography variant="h4">
                    {author.firstName} {author.lastName}
                </Typography>
            </Box>
            <Box
                sx={{
                    textAlign: "center",
                    mt: 2
                }}>
                <Typography variant="h5">
                    {author.birthDate} - {author.deathDate}
                </Typography>
            </Box>
            <Box
                className={styles['picture-grid']}
                sx={{
                    mt: 2,
                    maxWidth: 700,
                    mx: "auto"
                }}>
                <div className={styles['preview-image-container']}>
                    <img src={author.image || '/no-profile.jpg'} />
                </div>
                <div>
                    <Box sx={{
                        mt: "-14px"
                    }}>
                        <BulletList>
                            {author.keyPoints.map((point, i) => (
                                <li key={i}>
                                    <Typography variant="body1">
                                        {point}
                                    </Typography>
                                </li>
                            ))}
                        </BulletList>
                    </Box>
                </div>
            </Box>
        </Box>
    );
}
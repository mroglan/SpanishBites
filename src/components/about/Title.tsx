import React from 'react'
import styles from '../../styles/About.module.css'
import {Box, Typography} from '@mui/material'

export default function Title() {

    return (
        <div className={styles['title-root']}>
            <div className={styles['title-bg']}>
                <div className={styles['title-content-container']}>
                    <div className={styles['title-content']}>
                        <Box
                            sx={{
                                textAlign: "center",
                                py: 3,
                                px: 2
                            }}>
                            <Typography variant="h2" className={styles['catamaran']}>
                                Step into Spanish Literature
                            </Typography>
                        </Box>
                    </div>
                </div>
            </div>
        </div>
    );
}
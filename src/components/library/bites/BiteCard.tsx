import React from 'react'
import {FeaturedBite} from '../../../content/types'
import styles from '../../../styles/Library.module.css'
import {Box, Paper, Typography, Grid, Divider} from '@material-ui/core'
import TextDisplay from '../../markdown/TextDisplay'

interface Props {
    bite: FeaturedBite;
}

export default function BiteCard({bite}:Props) {
    
    return (
        <div style={{overflow: 'hidden'}}>
            <Paper className={styles['bite-display-paper']} elevation={3}>
                <Box p={3}>
                    <Box mr={10}>
                        <Typography variant="h6">
                            <span data-testid="bite-citation">
                                {bite.work && <span>From <i>{bite.work}</i></span>}
                                {bite.author && <span> by {bite.author}</span>}
                            </span>
                        </Typography>
                    </Box>
                    <Box mt={3}>
                        <span data-testid="bite-text">
                            <TextDisplay text={bite.text} />
                        </span>
                    </Box>
                    <Box mt={3} />
                    <Divider />
                    <Box mt={3}>
                        <Typography variant="body1">
                            <span data-testid="bite-desc">
                                {bite.desc}
                            </span>
                        </Typography>
                    </Box>
                </Box>
                <div className={`${styles['bite-display-circle']} ${styles['bite-display-c1']}`} />
                <div className={`${styles['bite-display-circle']} ${styles['bite-display-c2']}`} />
                <div className={`${styles['bite-display-circle']} ${styles['bite-display-c3']}`} />
                <div className={`${styles['bite-display-circle']} ${styles['bite-display-c4']}`} />
            </Paper>
        </div>
    )
}
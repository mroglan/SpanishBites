import React from 'react'
import styles from '../../../../styles/Resource.module.css'
import {Paper, Box, Typography} from '@mui/material'
import TextDisplay from '../../../markdown/TextDisplay'
import { } from '../../../../content/types'

interface Props {
    info: {
        annotations?:string;
        commentary?:string;
    };
    passageId: string;
}

export default function AnalysisDisplay({info}:Props) {

    if (!info?.annotations && !info?.commentary) return null

    return (
        <>
            {info.annotations && <div style={{width: 'clamp(300px, 100%, 90ch)', minHeight: 500}}>
                <iframe src={info.annotations} style={{height: '100%', width: '100%'}}></iframe>
            </div>}
            <div className={styles['detailed-info']}>
                    <Paper elevation={3}>
                        <Box
                            sx={{
                                px: 3,
                                py: 3
                            }}>
                            <Box
                                className={styles['title-container']}
                                sx={{
                                    mb: 2,
                                    ml: 2
                                }}>
                                <Typography variant="h4">
                                    Commentary
                                </Typography>
                            </Box>
                            <Box
                                sx={{
                                    ml: 2,
                                    maxWidth: 600
                                }}>
                                <TextDisplay text={info.commentary} />
                            </Box>
                        </Box>
                    </Paper>
                </div>
        </>
    );
}
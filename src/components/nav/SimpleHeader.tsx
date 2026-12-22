import React from 'react'
import Link from 'next/link'
import styles from '../../styles/Header.module.css'
import {Box, Typography, Grid} from '@mui/material'

interface Props {
    bg: string;
}

export default function SimpleHeader({bg}:Props) {

    return (
        <Box>
            <Box className={styles['main-root']} style={{background: bg}}>
                <Grid container sx={{
                    justifyContent: "center"
                }}>
                    <Grid>
                        <Link href="/" className={styles.link}>

                            <Grid container wrap="nowrap" spacing={1} sx={{
                                alignItems: "center"
                            }}>
                                <Grid>
                                    <img src="/logo3.svg" title="Spanish Bites" style={{width: 40, height: 40}} />
                                </Grid>
                                <Grid>
                                    <Typography className={styles.title} variant="h4" component="h1">
                                        Spanish Bites
                                    </Typography>
                                </Grid>
                            </Grid>

                        </Link>
                    </Grid>
                </Grid>
            </Box>
        </Box>
    );
}
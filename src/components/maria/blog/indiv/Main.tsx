import React from 'react'
import type { BlogPost } from '../../../../content/types';
import {Box, Typography, Paper} from '@mui/material'
import TextDisplay from '../../../markdown/TextDisplay'
import BlogTextDisplay from '../../../markdown/BlogTextDisplay'
import dayjs from 'dayjs'
import styles from '../../../../styles/Blog.module.css'
import { Bite } from '../../../items/bites';

interface Props {
    post: BlogPost;
}

export default function Main({post}:Props) {

    const date = dayjs(post.releaseDate).format('MMMM D, YYYY')

    return (
        <div className={styles['full-container']}>
            <div>
                <Box
                    className={styles['content-container']}
                    sx={{
                        mx: "auto",
                        maxWidth: 800
                    }}>
                    <div className={styles['post-container']}>
                        <Box
                            sx={{
                                textAlign: "center",
                                mx: 2,
                                my: 1
                            }}>
                            <Typography variant="body1">
                                {date}
                            </Typography>
                        </Box>
                        <Box
                            sx={{
                                textAlign: "center",
                                mx: 2,
                                my: 1
                            }}>
                            <Typography variant="h2" component="h1">
                                {post.title}
                            </Typography>
                        </Box>
                        <Box
                            sx={{
                                mx: 2,
                                mt: 2,
                                mb: 3
                            }}>
                            <Typography variant="h5">
                                {post.subtitle}
                            </Typography>
                        </Box>
                        <Box sx={{
                            mx: 2
                        }}>
                            <BlogTextDisplay text={post.content} />
                        </Box>
                    </div>
                </Box>
            </div>
        </div>
    );
}
import React, {useState} from 'react'
import type { BlogPost } from '../../../../content/types'
import styles from '../../../../styles/Blog.module.css'
import {Box, Paper, Typography, Grid, Button} from '@mui/material'
import BlogTextDisplay from '../../../markdown/BlogTextDisplay'
import dayjs from 'dayjs'
import {BluePrimaryButton} from '../../../items/buttons'
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import OpenInNewIcon from '@mui/icons-material/OpenInNew';
import { useSprings, animated } from '@react-spring/web'
import Link from 'next/link'
import axios from 'axios'

interface Props {
    posts: BlogPost[];
}

export default function Main({posts:dbPosts}:Props) {

    const [posts, setPosts] = useState(dbPosts)

    const [springs, setSprings] = useSprings<any>(posts.length, p => ({scale: 1}))

    const [loadingMore, setLoadingMore] = useState(false)
    const [morePostsToLoad, setMorePostsToLoad] = useState(false)

    const animateLarger = (index:number) => {
        setSprings.start(i => {
            if(i === index) return {scale: 1.05}
            return {scale: 1}
        })
    }

    const animateSmaller = () => {
        setSprings.start(i => {
            return {scale: 1}
        })
    }


    return (
        <div className={styles['full-container']}>
            <div>
                <Box
                    className={styles['post-list-container']}
                    sx={{
                        mx: "auto",
                        maxWidth: 800,
                        mt: 1
                    }}>
                    <Box sx={{my: 3}}>
                        <Paper elevation={3}>
                            <Box sx={{
                                px: 3,
                                py: 2,
                                display: "flex",
                                flexWrap: "wrap",
                                alignItems: "center",
                                gap: 2
                            }}>
                                <Box sx={{flex: "1 1 240px", minWidth: 0}}>
                                    <Typography variant="h4" sx={{mb: 0.5}}>
                                        The blog has moved to Medium
                                    </Typography>
                                    <Typography variant="body1" color="text.secondary">
                                        New blog posts can now be found on Medium. The posts below remain here to read.
                                    </Typography>
                                </Box>
                                <Button variant="contained" endIcon={<OpenInNewIcon />}
                                href="https://medium.com/@mariacmelend" target="_blank" rel="noopener noreferrer"
                                sx={{flexShrink: 0, borderRadius: 6, px: 3, py: 2}}>
                                    Read on Medium
                                </Button>
                            </Box>
                        </Paper>
                    </Box>
                    <div>
                        {posts.map((post, i) => (
                            <Link key={i} href="/maria/blog/[slug]" as={`/maria/blog/${post.slug}`}>

                                <Box style={{cursor: 'pointer'}} sx={{
                                    my: 3
                                }}>
                                    <animated.div data-testid="post-container"
                                    onMouseEnter={() => animateLarger(i)} onMouseLeave={() => animateSmaller()}
                                        style={{transform: springs[i].scale.to(s => `scale(${s})`)}}>
                                        <Paper elevation={3}>
                                            <Box
                                                sx={{
                                                    px: 2,
                                                    py: 1
                                                }}>
                                                <Box sx={{
                                                    mb: 2
                                                }}>
                                                    <Typography variant="h4">
                                                        {post.title}
                                                    </Typography>
                                                </Box>
                                                <Box
                                                    sx={{
                                                        maxHeight: 140,
                                                        overflow: "hidden"
                                                    }}>
                                                    <BlogTextDisplay text={post.content} preview />
                                                </Box>
                                                <Box>
                                                    <Grid
                                                        container
                                                        spacing={3}
                                                        sx={{
                                                            alignItems: "center",
                                                            justifyContent: "space-between"
                                                        }}>
                                                        <Grid>
                                                            <Box>
                                                                <Typography variant="overline">
                                                                    {dayjs(post.releaseDate).format('DD/MM/YYYY')}
                                                                </Typography>
                                                            </Box>
                                                        </Grid>
                                                        <Grid>
                                                            <Grid container spacing={1} sx={{
                                                                alignItems: "center"
                                                            }}>
                                                                <Grid>
                                                                    <Box>
                                                                        <Typography color="primary" variant="h5">
                                                                            Read More
                                                                        </Typography>
                                                                    </Box>
                                                                </Grid>
                                                                <Grid>
                                                                    <Box>
                                                                        <ArrowForwardIcon color="primary" />
                                                                    </Box>
                                                                </Grid>
                                                            </Grid>
                                                        </Grid>
                                                    </Grid>
                                                </Box>
                                            </Box>
                                        </Paper>
                                    </animated.div>
                                </Box>

                            </Link>
                        ))}
                    </div>
                    {morePostsToLoad && <Box
                        sx={{
                            my: 2,
                            pb: 2
                        }}>
                        <Box
                            sx={{
                                mx: "auto",
                                maxWidth: 300,
                                textAlign: "center"
                            }}>
                            <BluePrimaryButton  disabled={loadingMore} fullWidth>
                                Load More
                            </BluePrimaryButton>
                        </Box>
                    </Box>}
                </Box>
            </div>
        </div>
    );
}

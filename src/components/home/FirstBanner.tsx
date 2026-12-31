import styles from '../../styles/Home.module.css'
import {Box, Typography, useMediaQuery} from '@mui/material'
import {BluePrimaryButton} from '../items/buttons'
import Link from 'next/link'
import {SUBSTACK_URL} from '../../links'

const bannerImage = (mobile:boolean, small:boolean) => {
    if(mobile) return '/landingPage/donQuijote4.png'
    if(small) return '/landingPage/donQuijote3.png'
    return '/landingPage/donQuijote2.png'
}

export default function Banner() {

    const smallScreen = useMediaQuery('(max-width:1200px)')
    const mobileScreen = useMediaQuery('(max-width: 750px)');

    return (
        <div className={styles['donQuijote-banner-root']}>
            <div>
                <div className={styles['main-message-container']}>
                    <Box sx={{
                        my: 4
                    }}>
                        <Box className={styles['main-message-textbox']}>
                            <Typography variant="h2" component="h1" className={`${styles.catamaran} ${styles['red']} ${styles['main-message-title']}`} gutterBottom>
                                Bite Size Spanish Literature
                            </Typography>
                        </Box>
                        <Box className={styles['main-message-textbox']} sx={{
                            px: 6
                        }}>
                            <Typography variant="h6" className={`${styles['light-red']}`}>
                                Immerse yourself in Spanish Literature by browsing a collection of authors, books, passages, and more.
                            </Typography>
                        </Box>
                        <Box sx={{
                            mt: 4,
                            textAlign: "center"
                        }}>
                            <Link href="/library" className={styles.link}>
                                <BluePrimaryButton variant="contained">
                                    <Typography variant="body1" sx={{
                                        color: "inherit"
                                    }}>
                                        Explore the Library
                                    </Typography>
                                </BluePrimaryButton>
                            </Link>
                            <Typography variant="body1" className={styles['writing-links']}>
                                or check out Maria&rsquo;s <Link href="/maria/blog">Blog</Link> and{' '}
                                <Link href={SUBSTACK_URL} target="_blank" rel="noopener">Substack</Link>
                            </Typography>
                        </Box>
                    </Box>
                </div>
                <div className={styles['donQuijote-image']}>
                    <img src={bannerImage(mobileScreen, smallScreen)} title="Don Quijote" />
                </div>
            </div>
        </div>
    );
}
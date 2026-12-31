import {Box, Typography, Grid, Avatar} from '@mui/material'
import InstagramIcon from '@mui/icons-material/Instagram';
import FacebookIcon from '@mui/icons-material/Facebook';
import YoutubeIcon from '@mui/icons-material/YouTube';
import styles from '../../../styles/About.module.css'
import {BluePrimaryIconButton} from '../../items/buttons'
import {SUBSTACK_URL} from '../../../links'
import Link from 'next/link'

const spanishBitesSocials = [
    {name: 'YouTube', url: 'https://www.youtube.com/channel/UCxKR2DLAYeCYlMEsNOG8yBg', Icon: YoutubeIcon},
    {name: 'Facebook', url: 'https://www.facebook.com/profile.php?id=100074269879439', Icon: FacebookIcon},
    {name: 'Instagram', url: 'https://www.instagram.com/spanishbit.es/', Icon: InstagramIcon},
]

export default function Main() {

    return (
        <div>
            <Box
                sx={{
                    my: 3,
                    mx: 3
                }}>
                <Box
                    sx={{
                        maxWidth: 1000,
                        mx: "auto"
                    }}>
                    <Grid container spacing={5} wrap="nowrap" className={styles['maria-content-grid']}>
                        <Grid className={styles['maria-sidebar']} sx={{flexShrink: 0}}>
                            <Box
                                sx={{
                                    mb: 2,
                                    textAlign: "center"
                                }}>
                                <Avatar src="/maria/about/headshot.png" alt="Picture of Maria" className={styles['maria-pic-avatar']} />
                            </Box> 
                            <Box>
                                <Grid container spacing={1} className={styles['maria-socials']} sx={{
                                    justifyContent: "center"
                                }}>
                                    {spanishBitesSocials.map(({name, url, Icon}) => (
                                        <Grid key={name}>
                                            <Link href={url} target="_blank" rel="noopener" aria-label={`Spanish Bites on ${name}`}>

                                                <BluePrimaryIconButton>
                                                    <Icon style={{fontSize: 40}} />
                                                </BluePrimaryIconButton>

                                            </Link>
                                        </Grid>
                                    ))}
                                </Grid>
                            </Box>
                        </Grid>
                        <Grid>
                            <Box sx={{
                                mb: 1
                            }}>
                                <Typography variant="h3" color="secondary">
                                    Welcome...  
                                </Typography>     
                            </Box>  
                            <Box>
                                <Typography variant="body1" gutterBottom>
                                    This site is the product of a yearning through my teaching career to make available to motivated Spanish learners both the Spanish language and the multifaced world of Spanish literature. 
                                </Typography>
                            </Box>
                            <Box>
                                <Typography variant="body1" gutterBottom>
                                    The Site contains a curated chronology to better understand the context in which the literary works were created. There is an extensive index of the most relevant authors of Spanish literature, along with an ever-growing pool of extracts from its literary works. Given that Literature is an art, it is my belief that the student contact with the precise text is key to appreciate their understanding and hopefully grow their love both for the language and its literature. The blog provides further opportunities to explore Spanish literature and engage with its ideas.
                                </Typography>
                            </Box>
                            <Box>
                                <Typography variant="body1" gutterBottom>
                                    For the more ambitious learner, the library offers resources to study real extracts of literature extensively commented and annotated for a better comprehension of its content. It is the purpose of this Site to constitute a platform for the motivated Spanish learner to reach a level of understanding that permits the gradual increased mastery of the Spanish language through the ever-expanding world of Spanish literature.
                                </Typography>
                            </Box>
                            <Box>
                                <Typography variant="body1" gutterBottom>
                                    Read my latest writing on the{' '}
                                    <Link href="/maria/blog">
                                        <Typography component="span" color="secondary">blog</Typography>
                                    </Link>
                                    {' '}and on{' '}
                                    <Link href={SUBSTACK_URL} target="_blank" rel="noopener">
                                        <Typography component="span" color="secondary">Substack</Typography>
                                    </Link>
                                    , or write to me at{' '}
                                    <a href="mailto:maria@spanishbit.es">
                                        <Typography component="span" color="secondary">maria@spanishbit.es</Typography>
                                    </a>.
                                </Typography>
                            </Box>
                        </Grid>
                    </Grid>
                </Box>
            </Box>
        </div>
    );
}

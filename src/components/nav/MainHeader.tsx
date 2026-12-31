import {useState} from 'react'
import {Box, Typography, Grid, Paper, Drawer, List, ListItemButton} from '@mui/material'
import Link from 'next/link'
import styles from '../../styles/Header.module.css'
import {BluePrimaryIconButton} from '../items/buttons'
import MenuIcon from '@mui/icons-material/Menu';
import {SUBSTACK_URL} from '../../links'

interface Props {
    bg: string;
}

const navItems: {name:string; link:string; external?:boolean}[] = [
    {name: 'About', link: '/about'},
    {name: 'Library', link: '/library'},
    {name: 'Blog', link: '/maria/blog'},
    {name: 'Substack', link: SUBSTACK_URL, external: true},
]

const linkProps = (item:typeof navItems[number]) => ({
    href: item.link,
    ...(item.external && {target: '_blank', rel: 'noopener'})
})

function HeaderContent({bg}) {

    const [openDrawer, setOpenDrawer] = useState(false)

    return (
        <Box
            className={styles['main-root']}
            style={{background: bg}}
            sx={{
                py: 2,
                textAlign: "center"
            }}>
            <Grid
                container
                sx={{
                    alignItems: "center",
                    justifyContent: "space-between"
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
                <Grid className={styles['large-screen-content']}>
                    <Grid container wrap="nowrap" spacing={3} sx={{
                        alignItems: "center"
                    }}>
                        {navItems.map(item => (
                            <Grid key={item.name}>
                                <Link {...linkProps(item)}>

                                    <Typography variant="h6" className={styles.link}>
                                        {item.name}
                                    </Typography>

                                </Link>
                            </Grid>
                        ))}

                    </Grid>
                </Grid>
                <Grid className={styles['small-screen-content']}>
                    <BluePrimaryIconButton aria-label="Open navigation" onClick={() => setOpenDrawer(true)} >
                        <MenuIcon />
                    </BluePrimaryIconButton>
                </Grid>
            </Grid>
            <Drawer style={{zIndex: 2001}} classes={{paper: styles.drawer}} anchor="right" 
            open={openDrawer} onClose={() => setOpenDrawer(false)}>
                <List className={styles['drawer-list']}>
                    {navItems.map(item => (
                        <ListItemButton key={item.name} component={Link} {...linkProps(item)} onClick={() => setOpenDrawer(false)}>
                            <Typography className={styles.link} variant="h6">
                                {item.name}
                            </Typography>
                        </ListItemButton>
                    ))}
                </List>
            </Drawer>
        </Box>
    );
}

export default function Header({bg}:Props) {

    if(bg === 'none') {
        const background = 'hsl(50, 100%, 97%)'
        return (
            <Paper style={{background}} square elevation={3}>
                <HeaderContent bg={background} />
            </Paper>
        )
    }

    return (
        <Box>
            <HeaderContent bg={bg} />
        </Box>
    )
}
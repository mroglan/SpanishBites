import React from 'react'
import {Box, Grid, Typography} from '@mui/material'
import {PrimaryLink} from '../../items/links'
import Link from 'next/link'

interface Props {
    title: string;
    subtitle: string;
    image: string;
    link: {
        as: string;
        href: string;
    }
}

export default function ListItem({title, subtitle, image, link}:Props) {

    return (
        <div>
            <Box style={{breakInside: 'avoid'}} sx={{
                my: 1
            }}>
                <div data-testid="list-item">
                    <Grid container wrap="nowrap" spacing={2} sx={{
                        alignItems: "center"
                    }}>
                        <Grid sx={{flexShrink: 0}}>
                            <img src={image || '/no-profile.jpg'} alt={title}
                            title={title} data-testid="listitem-image" />
                        </Grid>
                        <Grid style={{flexGrow: 1}}>
                            <Box>
                                <Link href={link.href} as={link.as} data-testid="listitem-title">

                                    <PrimaryLink variant="body1">
                                        {title}
                                    </PrimaryLink>

                                </Link>
                            </Box>
                            <Box sx={{
                                mt: 1
                            }}>
                                <Typography data-testid="listitem-subtitle" variant="body1">
                                    {subtitle}
                                </Typography>
                            </Box>
                        </Grid>
                    </Grid>
                </div>
            </Box>
        </div>
    );
}
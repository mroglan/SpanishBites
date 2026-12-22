import React from 'react'
import {List, ListItem, Box, Typography} from '@mui/material'
import Link from 'next/link'
import {PrimaryLink} from '../items/links'

export default function MainSideNav() {

    return (
        <Box sx={{
            pl: 1
        }}>
            <List component="nav" style={{fontSize: '1.1rem'}}>
                <ListItem>
                    <Link href="/library/authors">

                        <PrimaryLink variant="body1">
                            Authors
                        </PrimaryLink>

                    </Link>
                </ListItem>
                <ListItem>
                    <Link href="/library/books">

                        <PrimaryLink variant="body1">
                            Books
                        </PrimaryLink>

                    </Link>
                </ListItem>
                <ListItem>
                    <Link href="/library/passages">

                        <PrimaryLink variant="body1">
                            Passages
                        </PrimaryLink>

                    </Link>
                </ListItem>
                <ListItem>
                    <Link href="/library/timeperiods">

                        <PrimaryLink variant="body1">
                            Time Periods
                        </PrimaryLink>

                    </Link>
                </ListItem>
            </List>
        </Box>
    );
}
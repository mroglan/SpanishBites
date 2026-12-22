import React from 'react'
import {Box, Typography} from '@mui/material'
export default function Main() {
    return (
        <Box
            sx={{
                p: 5,
                textAlign: "center"
            }}><Typography variant="h3" component="h1">Contact us</Typography>
            <Box sx={{
                mt: 3
            }}><Typography>Write to <a href="mailto:maria@spanishbit.es">maria@spanishbit.es</a>.</Typography></Box>
        </Box>
    );
}

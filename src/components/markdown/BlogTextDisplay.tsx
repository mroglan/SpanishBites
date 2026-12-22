import React from 'react'
import {Box} from '@mui/material'
import TextDisplay from './TextDisplay'
export default function BlogTextDisplay({text, preview = false}: {text: string; preview?: boolean}) {
    return (
        <Box
            sx={{
                fontSize: 18,
                lineHeight: 1.5
            }}><TextDisplay text={text} disableLinks={preview} /></Box>
    );
}

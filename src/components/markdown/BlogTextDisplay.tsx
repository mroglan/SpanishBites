import React from 'react'
import {Box} from '@material-ui/core'
import TextDisplay from './TextDisplay'
export default function BlogTextDisplay({text}: {text: string}) {
    return <Box fontSize={18} lineHeight={1.5}><TextDisplay text={text} /></Box>
}

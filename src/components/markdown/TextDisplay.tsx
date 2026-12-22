import React from 'react'
import ReactMarkdown from 'react-markdown'
import {Box} from '@mui/material'
import styles from '../../styles/Markdown.module.css'

interface Props { text: string; disableLinks?: boolean }
export default function TextDisplay({text, disableLinks = false}:Props) {
    return <div className={styles.content}><ReactMarkdown components={disableLinks ? {a: ({children}) => <span>{children}</span>} : undefined}>{text || ''}</ReactMarkdown></div>
}
export function BookDescTextDisplay({text}:Props) {
    return (
        <Box
            sx={{
                fontSize: 20,
                lineHeight: 2
            }}><TextDisplay text={text} /></Box>
    );
}

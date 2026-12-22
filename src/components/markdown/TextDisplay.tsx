import React from 'react'
import ReactMarkdown from 'react-markdown'
import {Box} from '@material-ui/core'
import styles from '../../styles/Markdown.module.css'

interface Props { text: string }
export default function TextDisplay({text}:Props) {
    return <div className={styles.content}><ReactMarkdown source={text || ''} /></div>
}
export function BookDescTextDisplay({text}:Props) {
    return <Box fontSize={20} lineHeight={2}><TextDisplay text={text} /></Box>
}

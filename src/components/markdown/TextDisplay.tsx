import ReactMarkdown from 'react-markdown'
import styles from '../../styles/Markdown.module.css'

interface Props { text: string; disableLinks?: boolean }
export default function TextDisplay({text, disableLinks = false}:Props) {
    return <div className={styles.content}><ReactMarkdown components={disableLinks ? {a: ({children}) => <span>{children}</span>} : undefined}>{text || ''}</ReactMarkdown></div>
}

import {passageCards} from '../../../content/catalog'
import {GetStaticProps} from 'next'
import {PassageCard} from '../../../content/types'
import styles from '../../../styles/ResourceList.module.css'
import Head from 'next/head'
import MainHeader from '../../../components/nav/MainHeader'
import MainFooter from '../../../components/nav/MainFooter'
import Main from '../../../components/library/passages/indexPage/Main'

interface Props {
    passages: PassageCard[];
}

export default function Passages({passages}:Props) {


    return (
        <>
            <Head>
                <title>Passages | Spanish Bites</title>
            </Head>
            <div className={styles.root}>
                <div className={styles.header}>
                    <MainHeader bg="none" />
                </div>
                <div>
                    <Main passages={passages} />
                </div>
                <div>
                    <MainFooter />
                </div>
            </div>
        </>
    )
}

export const getStaticProps:GetStaticProps = () => {

    const passages = passageCards

    return {props: {passages: JSON.parse(JSON.stringify(passages))}, revalidate: 1800}
}
import Head from 'next/head'
import styles from '../styles/Home.module.css'
import MainHeader from '../components/nav/MainHeader'
import FirstBanner from '../components/home/FirstBanner'

export default function Home() {


    return (
        <>
            <Head>
                <title>Spanish Bites: The Best of Spanish Literature</title>
            </Head>
            <div className={styles.root}>
                <div className={styles.header}>
                    <MainHeader bg="hsl(50, 100%, 80%)" />
                </div>
                <div className={styles.main}>
                    <FirstBanner />
                </div>
            </div>
        </>
    )
}

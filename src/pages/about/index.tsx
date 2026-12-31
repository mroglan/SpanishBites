import styles from '../../styles/Basic.module.css'
import Head from 'next/head'
import MainHeader from '../../components/nav/MainHeader'
import Main from '../../components/maria/about/Main'

export default function About() {


    return (
        <>
            <Head>
                <title>
                    About Me and Spanish Bites     
                </title> 
            </Head>
            <div className={styles.root}>
                <div className={styles.header}>
                    <MainHeader bg="none" />
                </div>
                <div className={styles.main}>
                    <Main /> 
                </div>
            </div>
        </>
    )
}
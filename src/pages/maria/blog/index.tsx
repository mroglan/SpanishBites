import {blogPosts} from '../../../content/catalog'
import React from 'react'
import Head from 'next/head'
import {GetStaticProps} from 'next'
import styles from '../../../styles/Basic.module.css'
import MainHeader from '../../../components/nav/MainHeader'
import MainFooter from '../../../components/nav/MainFooter'
import Main from '../../../components/maria/blog/indexPage/Main'

export default function Blog({posts}) {


    return (
        <>
            <Head>
                <title>Maria Carmen Blog</title>
            </Head>
            <div className={styles.root}>
                <div className={styles.header}>
                    <MainHeader bg="none" />
                </div>
                <div className={styles.main}>
                    <Main posts={posts} />
                </div>
                <div className={styles.footer}>
                    <MainFooter />
                </div>
            </div>
        </>
    )
}

export const getStaticProps:GetStaticProps = () => {

    const posts = blogPosts

    return {props: {posts: JSON.parse(JSON.stringify(posts))}, revalidate: 1800}
}
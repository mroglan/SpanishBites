import {blogPosts, postsBySlug} from '../../../../content/catalog'
import { GetStaticPaths, GetStaticPathsContext, GetStaticProps, GetStaticPropsContext } from 'next'
import React, {useEffect} from 'react'
import {useRouter} from 'next/router'
import BlogPostNotFound from '../../../../components/error/BlogPostNotFound'
import Head from 'next/head'
import styles from '../../../../styles/Basic.module.css'
import type { BlogPost } from '../../../../content/types'
import MainHeader from '../../../../components/nav/MainHeader'
import MainFooter from '../../../../components/nav/MainFooter'
import Main from '../../../../components/maria/blog/indiv/Main'
import dayjs from 'dayjs'

interface Props {
    post: BlogPost;
}

export default function BlogPost({post}:Props) {

    if(!post || !post.slug) {
        return <BlogPostNotFound />
    }


    return (
        <>
            <Head>
                <title>{post.title} | Maria Carmen Blog</title>
            </Head>
            <div className={styles.root}>
                <div className={styles.header}>
                    <MainHeader bg="none" />
                </div>
                <div className={styles.main}>
                    <Main post={post} />
                </div>
                <div className={styles.footer}>
                    <MainFooter />
                </div>
            </div>
        </>
    )
}

export const getStaticProps:GetStaticProps = (ctx:GetStaticPropsContext) => {

    try {

        const date = ctx.params.slug as string



        const post = postsBySlug.get(date) || null

        return {props: {post}, revalidate: 1800}
    } catch(e) {
        return {props: {post: {}}}
    }
}

export const getStaticPaths:GetStaticPaths = () => {

    const dates = blogPosts.map(post => post.slug)

    const paths = dates.map(date => ({
        params: {slug: date}
    }))

    return {paths, fallback: false}
}
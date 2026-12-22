import {passageCards, passageDetail} from '../../../content/catalog'
import React from 'react'
import {GetStaticPaths, GetStaticProps, GetStaticPropsContext} from 'next'
import {PassageDetail} from '../../../content/types'
import axios from 'axios'
import Head from 'next/head'
import styles from '../../../styles/Resource.module.css'
import MainHeader from '../../../components/nav/MainHeader'
import MainFooter from '../../../components/nav/MainFooter'
import ResourceNotFound from '../../../components/error/ResourceNotFound'
import Main from '../../../components/library/passages/indiv/Main'

interface Props {
    passage: PassageDetail;
}

export default function Passage({passage}:Props) {

    if(!passage || !passage.slug) {
        return <ResourceNotFound />
    }



    return (
        <>
            <Head>
                <title>
                    {passage.name} | Spanish Bites
                </title>
            </Head>
            <div className={styles.root}>
                <div className={styles.header}>
                    <MainHeader bg="none" />
                </div>
                <div>
                    <Main passage={passage} />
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
        const id = ctx.params.slug as string

        const passage = passageDetail(id)

        return {props: {passage: JSON.parse(JSON.stringify(passage || {}))}, revalidate: 1800}
    } catch(e) {
        return {props: {passage: {}}}
    }
}

export const getStaticPaths:GetStaticPaths = () => ({paths: passageCards.map(r => ({params: {slug: r.slug}})), fallback: false})

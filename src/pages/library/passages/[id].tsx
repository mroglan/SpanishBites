import {collection} from '../../../utils/content'
import React from 'react'
import {GetStaticPaths, GetStaticProps, GetStaticPropsContext} from 'next'
import {DBPassage, FullyPopulatedClientPassage} from '../../../database/dbInterfaces'
import {getPassage} from '../../../utils/passages'
import useSWR from 'swr'
import axios from 'axios'
import Head from 'next/head'
import styles from '../../../styles/Resource.module.css'
import MainHeader from '../../../components/nav/MainHeader'
import MainFooter from '../../../components/nav/MainFooter'
import ResourceNotFound from '../../../components/error/ResourceNotFound'
import Main from '../../../components/library/passages/indiv/Main'

interface Props {
    passage: FullyPopulatedClientPassage;
}

export default function Passage({passage}:Props) {

    if(!passage || !passage._id) {
        return <ResourceNotFound />
    }

    const user = null


    return (
        <>
            <Head>
                <title>
                    {passage.name} | Spanish Bites
                </title>
            </Head>
            <div className={styles.root}>
                <div className={styles.header}>
                    <MainHeader bg="none" user={user} />
                </div>
                <div>
                    <Main passage={passage} user={user} />
                </div>
                <div className={styles.footer}>
                    <MainFooter />
                </div>
            </div>
        </>
    )
}

export const getStaticProps:GetStaticProps = async (ctx:GetStaticPropsContext) => {
    try {
        const id = ctx.params.id as string

        const passage = await getPassage(id)

        return {props: {passage: JSON.parse(JSON.stringify(passage || {}))}, revalidate: 1800}
    } catch(e) {
        return {props: {passage: {}}}
    }
}

export const getStaticPaths:GetStaticPaths = async () => ({paths: collection('passages').map(r => ({params: {id: r._id}})), fallback: false})

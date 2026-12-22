import {timePeriods, periodsBySlug} from '../../../content/catalog'
import { GetStaticPaths, GetStaticProps, GetStaticPropsContext } from "next";
import type {TimePeriod} from '../../../content/types'
import Head from 'next/head'
import Link from 'next/link'
import styles from '../../../styles/Resource.module.css'
import {Paper, Box, Typography, Divider} from '@mui/material'
import {SecondaryLink} from '../../../components/items/links'
import MainHeader from '../../../components/nav/MainHeader'
import MainFooter from '../../../components/nav/MainFooter'
import Organizer from '../../../components/library/timePeriods/Organizer'
import ResourceNotFound from '../../../components/error/ResourceNotFound'

interface Props {
    timePeriod: TimePeriod;
}

export default function TimePeriod({timePeriod}:Props) {

    if(!timePeriod || !timePeriod.slug) {
        return <ResourceNotFound />
    }


    return (
        <>
            <Head>
                <title>{timePeriod.name} | Spanish Bites</title>
            </Head>
            <div className={styles.root}>
                <div className={styles.header}>
                    <MainHeader bg="none" />
                </div>
                <div>
                    <Box sx={{
                        textAlign: "center"
                    }}>
                        <Typography variant="h2" component="h1">
                            {timePeriod.name}
                        </Typography>
                    </Box>
                    <Box sx={{
                        pt: 2
                    }}>
                        <Organizer spainEvents={timePeriod.spainEvents} worldEvents={timePeriod.worldEvents} />
                    </Box>
                </div>
                <div className={styles.footer}>
                    <MainFooter />
                </div>
            </div>
        </>
    );
}

export const getStaticProps:GetStaticProps = (ctx:GetStaticPropsContext) => {
    try {
        const id = ctx.params.slug as string

        const timePeriod = periodsBySlug.get(id) || null

        return {props: {timePeriod: timePeriod}, revalidate: 1800}
    } catch(e) {
        return {props: {timePeriod: {}}}
    }
}

export const getStaticPaths:GetStaticPaths = () => ({paths: timePeriods.map(r => ({params: {slug: r.slug}})), fallback: false})

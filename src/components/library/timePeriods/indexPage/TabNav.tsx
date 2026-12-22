import React, {useEffect, useState} from 'react'
import {Box, List, ListItemButton, Typography} from '@mui/material'
import type {TimePeriod} from '../../../../content/types'
import styles from '../../../../styles/ResourceList.module.css'

export default function TabNav({timePeriods}: {timePeriods: TimePeriod[]}) {
    const [active, setActive] = useState('')
    useEffect(() => {
        const observer = new IntersectionObserver(entries => {
            const visible = entries.filter(entry => entry.isIntersecting).sort((a,b) => a.boundingClientRect.top - b.boundingClientRect.top)
            if (visible[0]) setActive(visible[0].target.id)
        }, {rootMargin: '-10% 0px -65% 0px'})
        timePeriods.forEach(period => {const element = document.getElementById(period.slug); if (element) observer.observe(element)})
        return () => observer.disconnect()
    }, [timePeriods])
    return <Box className={styles['nav-root']}><List>
        {timePeriods.map(period => <ListItemButton key={period.slug} component="a" href={`#${period.slug}`}
            className={`${styles['nav-item']} ${active === period.slug ? styles['nav-selected'] : ''}`}>
            <Box sx={{py: 1, pr: 2, pl: 1}}><Typography data-testid="periodTabName">{period.name}</Typography></Box>
        </ListItemButton>)}
    </List></Box>
}

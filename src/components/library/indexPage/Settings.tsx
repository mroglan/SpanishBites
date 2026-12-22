import React, {Dispatch, SetStateAction, useState, MouseEvent, useEffect} from 'react'
import styles from '../../../styles/Library.module.css'
import SettingsOutlinedIcon from '@mui/icons-material/SettingsOutlined'
import {BluePrimaryIconButton} from '../../items/buttons'
import {Popper, Paper, ClickAwayListener, MenuItem, MenuList, Grid, Typography, Radio} from '@mui/material'
import ArrowLeftIcon from '@mui/icons-material/ArrowLeft';

export interface Settings {
    viewMode: string;
    transitions: boolean;
}

interface Props {
    disabled: boolean;
    settings: Settings;
    setSettings: Dispatch<SetStateAction<Settings>>;
}

interface SpecificSettings {
    settings: Settings;
    setSettings: Dispatch<SetStateAction<Settings>>;
    mainAnchorEl: null | HTMLElement;
}

export function ViewModeSettings({settings, setSettings, mainAnchorEl}:SpecificSettings) {

    const [viewModeAnchor, setViewModeAnchor] = useState(null)

    const handleViewModeClick = (e:MouseEvent) => {
        setViewModeAnchor(viewModeAnchor ? null : e.currentTarget)
    }
    const handleViewModeClose = () => setViewModeAnchor(null)

    useEffect(() => { if (!mainAnchorEl) setViewModeAnchor(null) }, [mainAnchorEl])

    const changeViewMode = (mode:string) => {
        if(mode === settings.viewMode) return
        setSettings({...settings, viewMode: mode})
    }

    return (
        <>
            <MenuItem onClick={(e) => handleViewModeClick(e)} 
            className={`${styles['settings-menuitem']} ${viewModeAnchor ? styles['selected'] : ''}`}>
                <Grid
                    container
                    spacing={3}
                    wrap="nowrap"
                    sx={{
                        alignItems: "center",
                        justifyContent: "space-between"
                    }}>
                    <Grid container sx={{
                        alignItems: "center"
                    }}>
                        <ArrowLeftIcon />
                    </Grid>
                    <Grid>
                        <Typography variant="body1">
                            View Mode
                        </Typography>
                    </Grid>
                </Grid>
            </MenuItem>
            <Popper style={{zIndex: 50}} open={Boolean(viewModeAnchor)} anchorEl={viewModeAnchor} placement="left-start">
                <Paper elevation={1}>
                    <ClickAwayListener onClickAway={handleViewModeClose}>
                        <MenuList disablePadding>
                            <MenuItem onClick={() => changeViewMode('carousel')} className={styles['settings-option']}>
                                <Grid container spacing={1} wrap="nowrap" sx={{
                                    alignItems: "center"
                                }}>
                                    <Grid container style={{width: 32}} sx={{
                                        alignItems: "center"
                                    }}>
                                        <Radio checked={settings.viewMode === 'carousel'} color="secondary" style={{padding: 0}} />
                                    </Grid> 
                                    <Grid>
                                        <Typography variant="body1">
                                            Carousel
                                        </Typography>
                                    </Grid>
                                </Grid>
                            </MenuItem>
                            <MenuItem onClick={() => changeViewMode('list')} className={styles['settings-option']}>
                                <Grid container spacing={1} wrap="nowrap" sx={{
                                    alignItems: "center"
                                }}>
                                    <Grid container style={{width: 32}} sx={{
                                        alignItems: "center"
                                    }}>
                                        <Radio checked={settings.viewMode === 'list'} color="secondary" style={{padding: 0}} />
                                    </Grid> 
                                    <Grid>
                                        <Typography variant="body1">
                                            List
                                        </Typography>
                                    </Grid>
                                </Grid>
                            </MenuItem>
                        </MenuList>
                    </ClickAwayListener>
                </Paper>
            </Popper>
        </>
    );
}

export function TransitionsSettings({settings, setSettings, mainAnchorEl}:SpecificSettings) {

    const [transitionAnchor, setTransitionAnchor] = useState(null)

    const handleTransitionsClick = (e:MouseEvent) => {
        setTransitionAnchor(transitionAnchor ? null : e.currentTarget)
    }
    const handleTransitionsClose = () => setTransitionAnchor(null)

    useEffect(() => { if (!mainAnchorEl) setTransitionAnchor(null) }, [mainAnchorEl])

    const changeTransition = (on:boolean) => {
        if(on === settings.transitions) return
        setSettings({...settings, transitions: on})
    }

    return (
        <>
            <MenuItem onClick={(e) => handleTransitionsClick(e)} 
            className={`${styles['settings-menuitem']} ${transitionAnchor ? styles['selected'] : ''}`}>
                <Grid
                    container
                    spacing={3}
                    wrap="nowrap"
                    sx={{
                        alignItems: "center",
                        justifyContent: "space-between"
                    }}>
                    <Grid container sx={{
                        alignItems: "center"
                    }}>
                        <ArrowLeftIcon />
                    </Grid>
                    <Grid>
                        <Typography variant="body1">
                            Transitions
                        </Typography>
                    </Grid>
                </Grid>
            </MenuItem>
            <Popper style={{zIndex: 50}} open={Boolean(transitionAnchor)} anchorEl={transitionAnchor} placement="left-start">
                <Paper elevation={1}>
                    <ClickAwayListener onClickAway={handleTransitionsClose}>
                        <MenuList disablePadding>
                            <MenuItem onClick={() => changeTransition(true)} className={styles['settings-option']}>
                                <Grid container spacing={1} wrap="nowrap" sx={{
                                    alignItems: "center"
                                }}>
                                    <Grid container style={{width: 32}} sx={{
                                        alignItems: "center"
                                    }}>
                                        <Radio checked={settings.transitions} color="secondary" style={{padding: 0}} />
                                    </Grid> 
                                    <Grid>
                                        <Typography variant="body1">
                                            On
                                        </Typography>
                                    </Grid>
                                </Grid>
                            </MenuItem>
                            <MenuItem onClick={() => changeTransition(false)} className={styles['settings-option']}>
                                <Grid container spacing={1} wrap="nowrap" sx={{
                                    alignItems: "center"
                                }}>
                                    <Grid container style={{width: 32}} sx={{
                                        alignItems: "center"
                                    }}>
                                        <Radio checked={!settings.transitions} color="secondary" style={{padding: 0}} />
                                    </Grid> 
                                    <Grid>
                                        <Typography variant="body1">
                                            Off
                                        </Typography>
                                    </Grid>
                                </Grid>
                            </MenuItem>
                        </MenuList>
                    </ClickAwayListener>
                </Paper>
            </Popper>
        </>
    );
}

export default function SettingsDisplay({disabled, settings:initialSettings, setSettings:resetSettings}:Props) {

    const [anchorEl, setAnchorEl] = useState(null)

    const [settings, setSettings] = useState(initialSettings)

    const handleIconClick = (e:MouseEvent<HTMLButtonElement>) => {
        if(anchorEl) resetSettings(settings)
        setAnchorEl(anchorEl ? null : e.currentTarget)
    }
    const handleClose = () => {
        if(JSON.stringify(settings) !== JSON.stringify(initialSettings)) resetSettings(settings)
        setAnchorEl(null)
    }

    return (
        <>
            <BluePrimaryIconButton aria-label="Library settings" onClick={(e) => handleIconClick(e)} disabled={disabled}>
                <SettingsOutlinedIcon />
            </BluePrimaryIconButton>
            <Popper style={{zIndex: 50}} open={Boolean(anchorEl)} anchorEl={anchorEl} placement="bottom-end">
                <Paper elevation={3}>
                    <ClickAwayListener onClickAway={handleClose}>
                        <MenuList disablePadding>
                            <ViewModeSettings settings={settings} setSettings={setSettings} mainAnchorEl={anchorEl} />
                            <TransitionsSettings settings={settings} setSettings={setSettings} mainAnchorEl={anchorEl} />
                        </MenuList>
                    </ClickAwayListener>
                </Paper>
            </Popper>
        </>
    )
}
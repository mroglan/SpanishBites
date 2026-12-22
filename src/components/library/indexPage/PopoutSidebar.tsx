import React, {useState, MouseEvent, SetStateAction, Dispatch} from 'react'
import {Grid, Box, Popper, ClickAwayListener, Backdrop, Paper} from '@mui/material'
import styles from '../../../styles/Library.module.css'
import {BluePrimaryIconButton, BlueDenseButton} from '../../items/buttons'
import FilterListIcon from '@mui/icons-material/FilterList';
import CategoryIcon from '@mui/icons-material/Category';
import SideBar from './SideBar'
import { Filters } from './FiltersPanel';

interface Props {
    filters: Filters;
    setFilters: Dispatch<SetStateAction<Filters>>;
    signedIn: boolean;
}

export default function PopoutSidebar({setFilters, filters, signedIn}:Props) {

    const [anchorEl, setAnchorEl] = useState(null)

    const btnClick = (e:MouseEvent<HTMLButtonElement>) => {
        setAnchorEl(anchorEl ? null : e.currentTarget)
    }

    const handleClose = () => setAnchorEl(null)

    return (
        <Box>
            <Grid container sx={{
                justifyContent: "center"
            }}>
                <Grid>
                    <BlueDenseButton startIcon={<CategoryIcon />}
                    onClick={btnClick} >
                        Category
                    </BlueDenseButton>
                </Grid>
            </Grid>
            <Popper open={Boolean(anchorEl)} anchorEl={anchorEl} role="nav" transition style={{zIndex: 501}} placement="top">
                <Paper elevation={3} className={`${styles['sidebar']} ${styles['popup']}`}>
                    <ClickAwayListener onClickAway={handleClose}>
                        <div>
                            <SideBar signedIn={signedIn} setFilters={setFilters} filters={filters} closePopup={handleClose} />    
                        </div> 
                    </ClickAwayListener>
                </Paper>
            </Popper>
        </Box>
    );
}
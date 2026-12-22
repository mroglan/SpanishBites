import {styled} from '@mui/material/styles'
import {Button, IconButton} from '@mui/material'

export const BluePrimaryButton = styled(Button)(({theme}) => ({
        background: theme.palette.primary.main,
        color: '#fff', 
        borderRadius: theme.spacing(3),
        padding: `${theme.spacing(2)} ${theme.spacing(3)}`,
        transition: 'background 300ms', 
        '&:hover': {
            background: theme.palette.primary.dark
        }
}))

export const RedPrimaryButton = styled(Button)(({theme}) => ({
        background: theme.palette.secondary.main,
        color: '#fff',
        borderRadius: theme.spacing(3),
        padding: `${theme.spacing(2)} ${theme.spacing(3)}`,
        transition: 'background 300ms',
        '&:hover': {
            background: theme.palette.secondary.dark
        }
}))

export const GoldPrimaryButton = styled(Button)(({theme}) => ({
        background: theme.palette.gold.main,
        color: '#fff', 
        borderRadius: theme.spacing(3),
        padding: `${theme.spacing(2)} ${theme.spacing(3)}`,
        transition: 'background 300ms', 
        '&:hover': {
            background: theme.palette.gold.dark
        }
}))

export const BlueSecondaryButton = styled(Button)(({theme}) => ({
        background: 'transparent',
        border: `2px solid #000`,
        borderRadius: theme.spacing(3),
        padding: `${theme.spacing(2)} ${theme.spacing(3)}`,
        transition: 'background color border 300ms',
        '&:hover': {
            color: '#fff',
            background: theme.palette.primary.dark,
            borderColor: theme.palette.primary.dark
        }
}))

export const RedSecondaryButton = styled(Button)(({theme}) => ({
        background: 'transparent',
        border: `2px solid #000`,
        borderRadius: theme.spacing(3),
        padding: `${theme.spacing(2)} ${theme.spacing(3)}`,
        //color: 'hsl(359, 80%, 50%)',
        transition: 'background color border 300ms',
        '&:hover': {
            color: '#fff',
            background: theme.palette.secondary.dark,
            borderColor: theme.palette.secondary.dark
        }
}))

export const GoldSecondaryButton = styled(Button)(({theme}) => ({
        background: 'transparent',
        border: `2px solid #000`,
        borderRadius: theme.spacing(3),
        padding: `${theme.spacing(2)} ${theme.spacing(3)}`,
        transition: 'background color border 300ms',
        '&:hover': {
            background: theme.palette.gold.light,
            borderColor: theme.palette.gold.light
        }
}))


export const SideBarBluePrimaryButton = styled(Button)(({theme}) => ({
        background: 'hsla(229, 100%, 81%, .2)',
        borderRadius: '10px',
        width: '100%',
        color: theme.palette.primary.main,
        padding: `${theme.spacing(2)} ${theme.spacing(1)}`,
        transition: 'color background 300ms',
        '&:hover': {
            color: theme.palette.primary.main,
            background: 'hsla(229, 100%, 81%, .3)'
        }
}))

export const SideBarGoldPrimaryButton = styled(Button)(({theme}) => ({
        background: 'hsla(52, 81%, 57%, .2)',
        borderRadius: '10px',
        width: '100%',
        color: theme.palette.gold.dark,
        padding: `${theme.spacing(2)} ${theme.spacing(1)}`,
        transition: 'color background 300ms',
        '&:hover': {
            color: theme.palette.gold.dark,
            background: 'hsla(52, 81%, 57%, .3)'
        }
}))


export const BluePrimaryIconButton = styled(IconButton)(({theme}) => ({
        color: theme.palette.primary.main
}))

export const RedPrimaryIconButton = styled(IconButton)(({theme}) => ({
        color: theme.palette.secondary.main
}))

export const GoldPrimaryIconButton = styled(IconButton)(({theme}) => ({
        color: theme.palette.gold.main
}))


export const GrayDenseButton = styled(Button)(({theme}) => ({
        background: 'hsla(229, 23%, 78%, .8)',
        color: '#000',
        borderRadius: theme.spacing(1),
        padding: `${theme.spacing(1)} ${theme.spacing(2)}`,
        transition: 'background 300ms',
        '&:hover': {
            background: 'hsla(229, 23%, 78%, 1)'
        }
}))

export const BlueDenseButton = styled(Button)(({theme}) => ({
        background: theme.palette.primary.main,
        color: '#fff',
        borderRadius: theme.spacing(1),
        padding: `${theme.spacing(1)} ${theme.spacing(2)}`,
        transition: 'background 300ms',
        '&:hover': {
            background: theme.palette.primary.dark
        }
}))
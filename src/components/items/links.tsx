import {Typography} from '@mui/material'
import {styled} from '@mui/material/styles'

export const PrimaryLink = styled(Typography)(({theme}) => ({
        color: theme.palette.primary.main,
        textDecorationColor: theme.palette.primary.main,
        textDecoration: 'none',
        '&:hover': {
            textDecoration: 'underline'
        },
        display: 'inline'
}))

export const SecondaryLink = styled(Typography)(({theme}) => ({
        color: theme.palette.secondary.main,
        textDecorationColor: theme.palette.secondary.main,
        textDecoration: 'none',
        '&:hover': {
            textDecoration: 'underline'
        },
        display: 'inline'
}))
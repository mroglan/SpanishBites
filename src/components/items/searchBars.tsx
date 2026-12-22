import React from 'react'
import {FormControl, OutlinedInput, InputAdornment, IconButton} from '@mui/material'
import SearchIcon from '@mui/icons-material/Search'
import CloseIcon from '@mui/icons-material/Close'
import {SetStateAction, Dispatch, useState, useRef, KeyboardEvent} from 'react'

interface PrimarySearchBarProps {
    search: string;
    setSearch: Dispatch<SetStateAction<string>>;
}

interface PrimaryLargeSearchBarProps extends PrimarySearchBarProps {
    disabled?: boolean;
}

interface SearchBarProps extends PrimaryLargeSearchBarProps {
    type: string;
}


export function SearchBar({search, setSearch, type, disabled}:SearchBarProps) {

    const [input, setInput] = useState(search)

    const searchRef = useRef<HTMLButtonElement>(null)

    const handleKeyPress = (e:KeyboardEvent) => {
        if(e.key === 'Enter') searchRef.current.click()
    }

    const handleBlur = () => {
        if(input) return
        if(!search) return
        setSearch('')
    }



    return (
        <FormControl style={{width: type === 'dense' ? 'auto' : '100%'}} variant="outlined">
            <OutlinedInput id="search-bar" placeholder="Search..." onKeyDown={handleKeyPress} onBlur={handleBlur}
            value={input} onChange={(e) => setInput(e.target.value as string)} size={type === 'dense' ? 'small' : 'medium'}
            slotProps={{input: {'aria-label': 'Search library'}}}
            startAdornment={
                <InputAdornment position="start">
                    <IconButton aria-label="Search" data-testid="searchBtn" sx={{'&:hover': {color: 'primary.main'}}} onClick={() => setSearch(input)}
                    edge="start" ref={searchRef}>
                        <SearchIcon />
                    </IconButton>
                </InputAdornment>
            } endAdornment={
                Boolean(input) && <InputAdornment position="end">
                    <IconButton aria-label="Clear Search" data-testid="clearBtn" sx={{'&:hover': {color: 'primary.main'}}} onClick={() => {
                        setInput('')
                        setSearch('')
                    }} edge="end">
                        <CloseIcon />
                    </IconButton>
                </InputAdornment>
            } disabled={disabled} />
        </FormControl>
    )
}

export function PrimarySearchBar({search, setSearch}:PrimarySearchBarProps) {

    return <SearchBar search={search} setSearch={setSearch} type="dense" />
}

export function PrimaryLargeSearchBar({search, setSearch, disabled}:PrimaryLargeSearchBarProps) {

    return <SearchBar search={search} setSearch={setSearch} type="large" />
}

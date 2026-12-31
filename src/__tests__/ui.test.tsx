import React from 'react'
import {render, screen, fireEvent, within} from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import {ThemeProvider} from '@mui/material/styles'
import {theme} from '../theme'
import {authorList, bookList, passageCards, timePeriods, authorCards, bookCards, genres, blogPosts} from '../content/catalog'
import {getTodayBite} from '../content/schedule'
import Authors from '../components/library/authors/indexPage/Main'
import Books from '../components/library/books/indexPage/Main'
import Passages from '../components/library/passages/indexPage/Main'
import Periods from '../components/library/timePeriods/indexPage/Main'
import Organizer from '../components/library/timePeriods/Organizer'
import TabNav from '../components/library/timePeriods/indexPage/TabNav'
import Blog from '../components/maria/blog/indexPage/Main'
import Library, {LibraryItemsContext} from '../components/library/indexPage/Main'
import {initialFilters} from '../components/library/indexPage/FiltersPanel'
import FiltersPanel from '../components/library/indexPage/FiltersPanel'
import SearchPanel from '../components/library/indexPage/SearchPanel'
import SideBar from '../components/library/indexPage/SideBar'
import {FilterChip} from '../components/library/indexPage/FiltersDisplay'
import BiteDisplay from '../components/library/indexPage/BiteDisplay'
import Preview from '../components/library/indexPage/preview/PreviewCarousel'
import {Panel} from '../components/library/indexPage/DisplayPanel'
import {PrimarySearchBar} from '../components/items/searchBars'
import {SmallCollage} from '../components/items/collage'
import PassageDisplay from '../components/library/passages/indiv/PassageDisplay'
import Home from '../pages/index'

const bite = getTodayBite(new Date('2026-12-21T18:00:00Z'))
const items = {authors: authorCards, books: bookCards, passages: passageCards, timePeriods, genres, bite}
const renderUI = (ui: React.ReactNode) => render(<ThemeProvider theme={theme}><LibraryItemsContext.Provider value={items}>{ui}</LibraryItemsContext.Provider></ThemeProvider>)
const settings = {viewMode: 'list', transitions: false}

const lists = [
    {name: 'authors', component: <Authors authors={authorList.slice(0,3)} />, target: authorList[0].lastName, other: authorList[2].lastName},
    {name: 'books', component: <Books books={bookList.slice(0,3)} />, target: bookList[0].title, other: bookList[2].title},
    {name: 'passages', component: <Passages passages={passageCards.slice(0,3)} />, target: passageCards[0].name, other: passageCards[2].name},
]
describe.each(lists)('$name listing', ({component, target, other}) => {
    it('renders the supplied content', () => {renderUI(component); expect(screen.getAllByText(target, {exact:false}).length).toBeGreaterThan(0)})
    it('changes to list view', async () => {
        renderUI(component); await userEvent.click(screen.getByRole('combobox',{name:'View mode'})); await userEvent.click(screen.getByRole('option',{name:'List'}))
        expect(screen.getAllByRole('link').some(link => link.textContent.includes(target))).toBe(true)
    })
    it('searches and restores results when cleared', async () => {
        renderUI(component); await userEvent.type(screen.getByRole('textbox',{name:'Search library'}),target)
        await userEvent.click(screen.getByRole('button',{name:'Search'}))
        expect(screen.queryByText(other,{exact:false})).not.toBeInTheDocument()
        expect(screen.getAllByText(target,{exact:false}).length).toBeGreaterThan(0)
        await userEvent.click(screen.getByRole('button',{name:'Clear Search'}))
        expect(screen.getAllByText(other,{exact:false}).length).toBeGreaterThan(0)
    })
})

it('sorts authors by last name', async () => {
    renderUI(<Authors authors={authorList.slice(0,5)} />)
    await userEvent.click(screen.getByRole('combobox',{name:'Sorting by'})); await userEvent.click(screen.getByRole('option',{name:'Last Name'}))
    const links=screen.getAllByRole('link').filter(link => link.getAttribute('href')?.startsWith('/library/authors/'))
    const expected=[...authorList.slice(0,5)].sort((a,b)=>a.lastName.localeCompare(b.lastName))
    expect(links.map(link=>link.getAttribute('href'))).toEqual(expected.map(a=>`/library/authors/${a.slug}`))
})

it('submits search using Enter and clears it', async () => {
    const update=vi.fn();renderUI(<PrimarySearchBar search="" setSearch={update} />)
    await userEvent.type(screen.getByRole('textbox',{name:'Search library'}),'Cervantes{Enter}')
    expect(update).toHaveBeenLastCalledWith('Cervantes')
    await userEvent.click(screen.getByRole('button',{name:'Clear Search'}));expect(update).toHaveBeenLastCalledWith('')
})

it.each(['authors','books','passages'])('sidebar selects %s and closes the mobile popup', async category => {
    const update=vi.fn(),close=vi.fn();renderUI(<SideBar filters={initialFilters} setFilters={update} closePopup={close} />)
    await userEvent.click(screen.getByTestId(`sidebar-${category}`));expect(update).toHaveBeenCalledWith({...initialFilters,libraryItem:category});expect(close).toHaveBeenCalled()
})
it('sidebar selects the daily bite',async()=>{
    const update=vi.fn();renderUI(<SideBar filters={initialFilters} setFilters={update} />)
    await userEvent.click(screen.getByText("Today's Bite"));expect(update).toHaveBeenCalledWith({...initialFilters,bite:true})
})
it('deletes a filter chip', async()=>{
    const remove=vi.fn();renderUI(<FilterChip title="Renaissance" onDelete={remove} />)
    const chip=screen.getByText('Renaissance').closest('.MuiChip-root');fireEvent.click(chip.querySelector('.MuiChip-deleteIcon'));expect(remove).toHaveBeenCalled()
})
it('cancels filters without saving',async()=>{
    const close=vi.fn(),save=vi.fn();renderUI(<FiltersPanel filters={initialFilters} setFilters={save} closeFilters={close} />)
    await userEvent.click(screen.getByRole('button',{name:/cancel/i}));expect(close).toHaveBeenCalled();expect(save).not.toHaveBeenCalled()
})
it('saves edited filters',async()=>{
    const save=vi.fn();renderUI(<FiltersPanel filters={initialFilters} setFilters={save} closeFilters={vi.fn()} />)
    await userEvent.click(screen.getByRole('combobox',{name:'From time period(s)'}))
    await userEvent.click(screen.getByRole('option',{name:new RegExp(timePeriods[0].name)}))
    await userEvent.click(screen.getByRole('button',{name:/save/i}));expect(save).toHaveBeenCalledWith({...initialFilters,timePeriods:[timePeriods[0].slug]})
})
it('opens the filter editor from the search panel',async()=>{
    renderUI(<SearchPanel filters={initialFilters} setFilters={vi.fn()} search="" setSearch={vi.fn()} settings={settings} setSettings={vi.fn()} />)
    await userEvent.click(screen.getByTestId('filters-dropdown-btn'));expect(screen.getByRole('button',{name:/cancel/i})).toBeVisible()
})
it('filters the complete library with search',async()=>{
    renderUI(<Library items={items} query={{}} settings={settings} />)
    await userEvent.type(screen.getByRole('textbox',{name:'Search library'}),'Garcilaso')
    await userEvent.click(screen.getByRole('button',{name:'Search'}))
    expect(screen.getAllByText(/Garcilaso/).length).toBeGreaterThan(0)
    expect(screen.queryByText('Camilo José Cela')).not.toBeInTheDocument()
})
it('switches the library to its scheduled bite',async()=>{
    renderUI(<Library items={items} query={{}} settings={settings} />)
    await userEvent.click(screen.getByTestId('sidebar-bite'));expect(screen.getByTestId('bite-desc')).toHaveTextContent('Caesura')
})
it('shows the bite and returns to browsing',async()=>{
    const hide=vi.fn();renderUI(<BiteDisplay hideBite={hide} />);expect(screen.getByTestId('bite-desc')).toHaveTextContent('Caesura')
    await userEvent.click(screen.getByRole('button',{name:'Return Home'}));expect(hide).toHaveBeenCalled()
})
it('opens a preview from the correct panel entry',async()=>{
    const open=vi.fn();renderUI(<Panel i={0} rows={1} cols={2} panel={[{title:'First',type:'book'},{title:'Second',type:'author'}]} openPreview={open} />)
    await userEvent.click(screen.getByText('Second'));expect(open).toHaveBeenCalledWith(1)
    expect(screen.getByText('BOOK')).toBeVisible();expect(screen.getByText('AUTHOR')).toBeVisible()
})
it('closes a preview and links to its detail page',async()=>{
    const close=vi.fn();renderUI(<Preview item={{...authorCards[0],type:'author'}} closePreview={close} />)
    expect(screen.getByRole('link',{name:'Visit Page'})).toHaveAttribute('href',`/library/authors/${authorCards[0].slug}`)
    await userEvent.click(screen.getByTestId('closepreview-btn'));expect(close).toHaveBeenCalled()
})
it('renders collage images and their links',()=>{
    renderUI(<SmallCollage images={[{url:'/one.jpg',linkHref:'/library',linkAs:'/library'},{url:'/two.jpg',linkHref:'/about',linkAs:'/about'}]} />)
    expect(screen.getAllByRole('img')).toHaveLength(2);expect(screen.getAllByRole('link').map(a=>a.getAttribute('href'))).toEqual(['/library','/about'])
})

const spainEvent={title:'Spanish event',desc:'Spanish description',location:'Madrid',date:'1500',image:'/spain.jpg'}
const worldEvent={title:'World event',desc:'World description',location:'Rome',date:'1501',image:'/world.jpg'}
it.each(['Spain Events','World Events'])('timeline filters to %s',async choice=>{
    renderUI(<Organizer spainEvents={[spainEvent]} worldEvents={[worldEvent]} />)
    expect(screen.getByText('Spanish description')).toBeVisible();expect(screen.getByText('World description')).toBeVisible()
    await userEvent.click(screen.getByRole('combobox',{name:'Viewing'}));await userEvent.click(screen.getByRole('option',{name:choice}))
    expect(screen.queryByText(choice==='Spain Events'?'World description':'Spanish description')).not.toBeInTheDocument()
    expect(screen.getByText(choice==='Spain Events'?'Madrid':'Rome')).toBeVisible()
})
it('renders timeline dates and images',()=>{
    renderUI(<Organizer spainEvents={[spainEvent]} worldEvents={[worldEvent]} />)
    expect(screen.getByText('1500')).toBeVisible();expect(screen.getByText('1501')).toBeVisible();expect(screen.getAllByRole('img')).toHaveLength(2)
})
it('period navigation links to the matching section',()=>{
    renderUI(<TabNav timePeriods={timePeriods.slice(0,2)} />)
    timePeriods.slice(0,2).forEach(p=>expect(screen.getByRole('link',{name:p.name})).toHaveAttribute('href',`#${p.slug}`))
})
it('renders periods with their authors and books',()=>{
    renderUI(<Periods timePeriods={timePeriods.slice(0,2)} authors={authorCards} books={bookCards} />)
    timePeriods.slice(0,2).forEach(p=>expect(screen.getAllByText(p.name).length).toBeGreaterThan(0))
})
it('renders all supplied blog posts with slug links',()=>{
    renderUI(<Blog posts={blogPosts.slice(0,3)} />)
    blogPosts.slice(0,3).forEach(p=>expect(screen.getByRole('link',{name:new RegExp(p.title.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'))})).toHaveAttribute('href',`/maria/blog/${p.slug}`))
})
it('switches passage text between Spanish, English and vocabulary',async()=>{
    renderUI(<PassageDisplay spanishText="Texto español" englishText="English text" vocab={[{term:'hola',def:'hello'}]} />)
    expect(screen.getByText('Texto español')).toBeVisible()
    await userEvent.click(screen.getByRole('tab',{name:'English'}));expect(screen.getByText('English text')).toBeVisible()
    await userEvent.click(screen.getByRole('tab',{name:'Vocab'}));expect(screen.getByText('hola')).toBeVisible();expect(screen.getByText('hello')).toBeVisible()
})
it('home links to the library, blog and Substack',()=>{
    renderUI(<Home />)
    expect(screen.getByRole('heading',{name:'Bite Size Spanish Literature'})).toBeVisible()
    expect(screen.getByRole('link',{name:'Explore the Library'})).toHaveAttribute('href','/library')
    const writing=within(screen.getByText(/or check out Maria/))
    expect(writing.getByRole('link',{name:'Blog'})).toHaveAttribute('href','/maria/blog')
    expect(writing.getByRole('link',{name:'Substack'})).toHaveAttribute('href','https://substack.com/@mariacmelendez?utm_source=about-page')
})

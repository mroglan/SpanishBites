import {test, expect} from '@playwright/test'

test('main pages hydrate without errors or horizontal overflow', async ({page}) => {
    const errors: string[] = []
    page.on('pageerror', error => errors.push(error.message))
    for (const route of ['/', '/library', '/library/authors', '/library/books', '/library/passages', '/library/timeperiods', '/maria/blog']) {
        await page.goto(route)
        // Allow hydration, media queries and layout effects to settle.
        await page.waitForTimeout(500)
        await expect(page.locator('body')).not.toContainText('Application error')
        expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), route).toBe(true)
    }
    expect(errors).toEqual([])
})

test('library search, category menu and filters work', async ({page}, testInfo) => {
    const errors: string[] = []
    page.on('pageerror', error => errors.push(error.message))
    await page.goto('/library')
    if (testInfo.project.name === 'mobile') await page.getByRole('button', {name: 'Category', exact: true}).click()
    await page.getByTestId('sidebar-authors').filter({visible: true}).click()
    await page.getByRole('textbox', {name: 'Search library'}).fill('Garcilaso')
    await page.getByRole('button', {name: 'Search', exact: true}).click()
    await expect(page.getByText('Garcilaso de la Vega', {exact: true}).first()).toBeVisible()
    await page.getByRole('button', {name: 'Clear Search'}).click()
    if (testInfo.project.name === 'desktop') {
        await page.getByTestId('filters-dropdown-btn').click()
        await page.getByRole('combobox', {name: 'From time period(s)'}).click()
        await page.getByRole('option').first().click()
        await page.getByRole('button', {name: 'Save Filters', exact: true}).click()
        await expect(page.getByRole('button', {name: 'Save Filters', exact: true})).not.toBeVisible()
    }
    expect(errors).toEqual([])
})

test('passage details support language tabs', async ({page}) => {
    await page.goto('/library/passages')
    await page.locator('a[href^="/library/passages/"]').first().click()
    await page.getByRole('tab', {name: 'English', exact: true}).click()
    await expect(page.getByRole('tab', {name: 'English', exact: true})).toHaveAttribute('aria-selected', 'true')
    await page.getByRole('tab', {name: 'Vocab', exact: true}).click()
    await expect(page.getByRole('tab', {name: 'Vocab', exact: true})).toHaveAttribute('aria-selected', 'true')
})

test('header navigation reaches the library', async ({page}, testInfo) => {
    await page.goto('/')
    if (testInfo.project.name === 'mobile') {
        await page.getByRole('button', {name: 'Open navigation'}).click()
        await page.getByRole('button', {name: 'Library', exact: true}).click()
    } else {
        await page.getByRole('link', {name: 'Library', exact: true}).first().click()
    }
    await expect(page).toHaveURL(/\/library$/)
})

test('library preview opens and closes', async ({page}) => {
    const errors: string[] = []
    page.on('pageerror', error => errors.push(error.message))
    await page.goto('/library?search=Garcilaso')
    await page.getByText('Garcilaso de la Vega', {exact: true}).first().click()
    await expect(page.getByRole('link', {name: 'Visit Page'}).filter({visible: true})).toHaveAttribute('href', /library\/authors\/garcilaso/)
    await page.getByTestId('closepreview-btn').filter({visible: true}).click()
    await expect(page.getByRole('link', {name: 'Visit Page'}).filter({visible: true})).toHaveCount(0)
    expect(errors).toEqual([])
})

test('library settings change views and transitions and persist after reload', async ({page, context}, testInfo) => {
    test.skip(testInfo.project.name === 'mobile', 'Settings are hidden in the mobile layout')
    const errors: string[] = []
    page.on('pageerror', error => errors.push(error.message))
    await page.goto('/library')
    const settings = page.getByRole('button', {name: 'Library settings'})
    await settings.click()
    await page.getByRole('menuitem', {name: 'View Mode', exact: true}).click()
    await page.getByRole('menuitem', {name: 'List', exact: true}).click()
    await settings.click()
    await expect(page.locator('main a[href^="/library/authors/"]').first()).toBeVisible()
    await settings.click()
    await page.getByRole('menuitem', {name: 'Transitions', exact: true}).click()
    await page.getByRole('menuitem', {name: 'Off', exact: true}).click()
    await page.getByRole('textbox', {name: 'Search library'}).click()
    await expect.poll(async () => {
        const saved = (await context.cookies()).find(cookie => cookie.name === 'librarySettings')
        return saved ? JSON.parse(decodeURIComponent(saved.value)) : null
    }).toEqual({viewMode: 'list', transitions: false})
    await page.reload()
    await settings.click()
    await page.getByRole('menuitem', {name: 'View Mode', exact: true}).click()
    await expect(page.getByRole('menuitem', {name: 'List', exact: true}).getByRole('radio')).toBeChecked()
    await page.getByRole('menuitem', {name: 'Carousel', exact: true}).click()
    await settings.click()
    await settings.click()
    await page.getByRole('menuitem', {name: 'Transitions', exact: true}).click()
    await expect(page.getByRole('menuitem', {name: 'Off', exact: true}).getByRole('radio')).toBeChecked()
    await page.getByRole('menuitem', {name: 'On', exact: true}).click()
    await settings.click()
    await expect(page.getByRole('menuitem', {name: 'Transitions', exact: true})).toHaveCount(0)
    expect(errors).toEqual([])
})

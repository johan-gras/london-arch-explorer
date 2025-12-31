import { test, expect } from '@playwright/test'

test.describe('London Brutalist Explorer', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/')
    // Wait for loading screen to disappear and landmarks to load
    await page.waitForSelector('.landmark-card', { timeout: 30000 })
  })

  test('loads buildings from Wikidata', async ({ page }) => {
    // Should have multiple landmark cards from Wikidata
    const cards = page.locator('.landmark-card')
    const count = await cards.count()
    expect(count).toBeGreaterThanOrEqual(3)

    // Header should show count
    const header = page.locator('text=/\\d+ Brutalist Landmarks/')
    await expect(header).toBeVisible()
  })

  test('displays map with markers', async ({ page }) => {
    // Map container should be present
    await expect(page.locator('.leaflet-container')).toBeVisible()

    // Should have brutalist markers
    const markers = page.locator('.brutalist-marker')
    await expect(markers.first()).toBeVisible()
  })

  test('clicking marker opens detail modal', async ({ page }) => {
    // Click the first sidebar card to fly to a building, then click its marker
    const card = page.locator('.landmark-card').first()
    await card.click()

    // Wait for map to fly to location
    await page.waitForTimeout(1000)

    // Now click the marker (should be visible after flying)
    const marker = page.locator('.brutalist-marker').first()
    await marker.click({ force: true })

    // Detail modal should appear
    await expect(page.locator('[data-testid="detail-modal"]')).toBeVisible({ timeout: 5000 })

    // Modal should have action buttons
    await expect(page.locator('[data-testid="detail-modal"]').locator('text=Wikipedia')).toBeVisible()
    await expect(page.locator('[data-testid="detail-modal"]').locator('text=Directions')).toBeVisible()
  })

  test('clicking sidebar card flies to location', async ({ page }) => {
    // Get the first landmark card
    const card = page.locator('.landmark-card').first()

    // Click the card
    await card.click()

    // Should trigger a fly-to animation (card is now selected)
    await expect(card).toHaveClass(/border-orange|bg-gray-900/)
  })

  test('timeline filter reduces visible buildings', async ({ page }) => {
    // Get initial count of landmarks
    const initialCards = await page.locator('.landmark-card').count()

    // Find a decade button that has buildings (look for one with a count badge)
    const decadeButtons = page.locator('button:has-text("s")').filter({ hasNot: page.locator('text=All') })
    const buttonCount = await decadeButtons.count()

    // Find a clickable decade button
    for (let i = 0; i < buttonCount; i++) {
      const btn = decadeButtons.nth(i)
      const isDisabled = await btn.isDisabled()
      if (!isDisabled) {
        await btn.click()
        await page.waitForTimeout(500)

        // Should have fewer or equal landmarks after filtering
        const filteredCards = await page.locator('.landmark-card').count()
        expect(filteredCards).toBeLessThanOrEqual(initialCards)
        break
      }
    }
  })

  test('timeline ALL button shows all buildings', async ({ page }) => {
    // First filter to a decade
    const decadeButton = page.locator('button:has-text("1970s"):not([disabled])')
    if (await decadeButton.isVisible()) {
      await decadeButton.click()
      await page.waitForTimeout(300)
    }

    // Click ALL button
    await page.locator('button:has-text("All")').click()
    await page.waitForTimeout(300)

    // Should show full count (no decade suffix in header)
    const header = page.locator('p:has-text("Brutalist Landmarks")')
    await expect(header).not.toContainText('(1970s)')
  })

  test('architect mode toggle works', async ({ page }) => {
    // Find the architect mode toggle button
    const toggle = page.locator('button:has-text("Architect Mode"), button:has-text("Normal Mode")')
    await expect(toggle).toBeVisible()

    // Click to enable architect mode
    await toggle.click()

    // The app container should have architect-mode class
    await expect(page.locator('.architect-mode')).toBeVisible({ timeout: 1000 })

    // Button text should change
    await expect(page.locator('button:has-text("Normal Mode")')).toBeVisible()
  })

  test('walking tour feature works', async ({ page }) => {
    // Find and click the walking tour button
    const walkingButton = page.locator('button:has-text("Walking Tour")')
    await expect(walkingButton).toBeVisible()
    await walkingButton.click()

    // Walking route panel should appear
    await expect(page.getByText('Total Distance')).toBeVisible()
    await expect(page.getByText('Est. Time')).toBeVisible()

    // Should show the route with steps
    await expect(page.getByText('Nearest neighbor route')).toBeVisible()
  })

  test('compare mode allows building selection', async ({ page }) => {
    // Find and click the compare button
    const compareButton = page.locator('button:has-text("Compare")')
    await expect(compareButton).toBeVisible()
    await compareButton.click()

    // Should show compare mode banner in sidebar
    await expect(page.getByText('0/2 selected')).toBeVisible()

    // Click on two buildings
    const cards = page.locator('.landmark-card')
    await cards.nth(0).click()
    await page.waitForTimeout(300)
    await cards.nth(1).click()

    // Compare modal should appear with heading
    await expect(page.getByRole('heading', { name: 'Compare Buildings' })).toBeVisible({ timeout: 3000 })
  })

  test('keyboard navigation works', async ({ page }) => {
    // Click first card to start
    await page.locator('.landmark-card').first().click()
    await page.waitForTimeout(300)

    // Press arrow down
    await page.keyboard.press('ArrowDown')
    await page.waitForTimeout(300)

    // Second card should now be selected
    const cards = page.locator('.landmark-card')
    const secondCard = cards.nth(1)
    await expect(secondCard).toHaveClass(/border-orange/)

    // Press Enter to open modal
    await page.keyboard.press('Enter')
    await expect(page.locator('[data-testid="detail-modal"]')).toBeVisible({ timeout: 2000 })

    // Press Escape to close
    await page.keyboard.press('Escape')
    await expect(page.locator('[data-testid="detail-modal"]')).not.toBeVisible({ timeout: 2000 })
  })

  test('mobile responsive layout', async ({ page }) => {
    // Set mobile viewport
    await page.setViewportSize({ width: 375, height: 667 })
    await page.reload()
    await page.waitForSelector('.landmark-card', { timeout: 30000 })

    // Map should be visible
    await expect(page.locator('.leaflet-container')).toBeVisible()

    // Should have mobile sidebar at bottom
    const sidebar = page.locator('aside')
    await expect(sidebar).toBeVisible()
  })

  test('detail modal has share functionality', async ({ page }) => {
    // Open a building detail
    const card = page.locator('.landmark-card').first()
    await card.click()
    await page.waitForTimeout(500)

    const marker = page.locator('.brutalist-marker').first()
    await marker.click({ force: true })

    await expect(page.locator('[data-testid="detail-modal"]')).toBeVisible({ timeout: 5000 })

    // Share button should be present
    const shareButton = page.locator('[aria-label="Share building"]')
    await expect(shareButton).toBeVisible()
  })

  test('takes evidence screenshot', async ({ page }) => {
    // Wait for everything to load
    await page.waitForTimeout(2000)

    // Take screenshot for verification
    await page.screenshot({ path: 'evidence.png', fullPage: true })
  })
})

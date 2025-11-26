
import asyncio
from playwright.async_api import async_playwright, expect

async def main():
    async with async_playwright() as p:
        browser = await p.chromium.launch()
        page = await browser.new_page()
        await page.goto("http://localhost:5173")

        # Disable smooth scrolling
        await page.evaluate("() => { document.documentElement.style.scrollBehavior = 'auto'; }")

        # Verify About section
        await page.click('a[href="#about"]')
        await page.wait_for_timeout(500)  # Give it a moment to settle even without smooth scroll
        await page.screenshot(path="about_section.png")

        # Verify Experiences section
        await page.click('a[href="#experiences"]')
        await page.wait_for_timeout(500)
        await page.screenshot(path="experiences_section.png")

        await browser.close()

if __name__ == "__main__":
    asyncio.run(main())

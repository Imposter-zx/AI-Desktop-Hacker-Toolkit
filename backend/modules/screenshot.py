from playwright.async_api import async_playwright
import base64
from typing import Dict, Any

async def capture_screenshot(url: str) -> Dict[str, Any]:
    if not url.startswith("http"):
        url = "http://" + url
        
    try:
        async with async_playwright() as p:
            browser = await p.chromium.launch(headless=True)
            context = await browser.new_context(viewport={'width': 1280, 'height': 800})
            page = await context.new_page()
            
            # Go to URL, wait for standard load
            await page.goto(url, wait_until="load", timeout=15000)
            
            # Extract basic meta
            title = await page.title()
            
            # Take screenshot buffer
            screenshot_bytes = await page.screenshot(type="jpeg", quality=70)
            b64_img = base64.b64encode(screenshot_bytes).decode('utf-8')
            
            await browser.close()
            
            return {
                "success": True,
                "url": url,
                "title": title,
                "image_b64": b64_img
            }
            
    except Exception as e:
        return {
            "success": False,
            "url": url,
            "error": str(e)
        }

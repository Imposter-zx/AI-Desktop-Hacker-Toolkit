import asyncio
import os
import datetime
from playwright.async_api import async_playwright
from typing import Dict, Any, List
from .base_module import BaseScanner

SCREENSHOT_DIR = "screenshots"

class ScreenshotScanner(BaseScanner):
    """
    Screenshot Recon Module.
    Captures visual snapshots of discovered assets using a headless browser.
    """
    
    async def run(self) -> Dict[str, Any]:
        self.add_log("INFO", f"Starting screenshot recon for {self.target}")
        
        # Ensure screenshot directory exists
        if not os.path.exists(SCREENSHOT_DIR):
            os.makedirs(SCREENSHOT_DIR)
            
        filename = f"{self.target.replace('https://', '').replace('http://', '').replace('/', '_')}_{datetime.datetime.now().strftime('%Y%m%d_%H%M%S')}.png"
        filepath = os.path.join(SCREENSHOT_DIR, filename)
        
        try:
            async with async_playwright() as p:
                browser = await p.chromium.launch(headless=True)
                page = await browser.new_page()
                
                self.add_log("INFO", f"Navigating to {self.target}...")
                await page.goto(self.target, timeout=30000, wait_until="networkidle")
                
                self.add_log("INFO", f"Capturing screenshot: {filename}")
                await page.screenshot(path=filepath)
                await browser.close()
                
            self.results.append({
                "target": self.target,
                "screenshot_path": filepath,
                "timestamp": datetime.datetime.now().isoformat()
            })
            
            self.add_log("SUCCESS", f"Screenshot captured successfully: {filepath}")
            
        except Exception as e:
            self.add_log("ERROR", f"Screenshot capture failed: {str(e)}")
            return {"error": str(e)}

        return {"results": self.results}

# Backward compatibility
async def capture_screenshot(target: str) -> Dict[str, Any]:
    scanner = ScreenshotScanner(target)
    return await scanner.run()

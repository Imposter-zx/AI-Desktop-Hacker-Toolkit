import httpx
import asyncio
import time
from typing import Dict, Any, List
from .base_module import BaseScanner

COMMON_PATHS = [
    "/admin", "/login", "/config", "/.env", "/.git", "/wp-admin",
    "/api", "/v1", "/debug", "/backup", "/temp", "/old",
    "/server-status", "/phpinfo", "/composer.json", "/package.json"
]

class DirectoryScanner(BaseScanner):
    """
    Directory/Endpoint Discovery Module.
    Performs asynchronous path brute-forcing using a common wordlist.
    """
    
    async def run(self) -> Dict[str, Any]:
        self.add_log("INFO", f"Starting directory discovery for {self.target}")
        
        # Ensure target ends with /
        base_url = self.target.rstrip("/")
        
        tasks = [self.check_path(base_url, path) for path in COMMON_PATHS]
        
        try:
            results = await asyncio.gather(*tasks)
            self.results = [r for r in results if r is not None]
            
            self.add_log("SUCCESS", f"Directory discovery completed. Found {len(self.results)} endpoints.")
        except Exception as e:
            self.add_log("ERROR", f"Directory scan encountered an error: {e}")
            return {"error": str(e), "results": []}

        return {"url": self.target, "results": self.results}

    async def check_path(self, base_url: str, path: str) -> Dict[str, Any]:
        full_url = f"{base_url}{path}"
        try:
            start_time = time.time()
            async with httpx.AsyncClient(verify=False, timeout=5.0) as client:
                resp = await client.get(full_url, follow_redirects=False)
                elapsed = time.time() - start_time
                
                # We typically care about 200, 301, 302, 403
                if resp.status_code in [200, 301, 302, 403]:
                    return {
                        "path": path,
                        "status": resp.status_code,
                        "length": len(resp.content),
                        "time": f"{elapsed:.2f}s"
                    }
        except Exception:
            pass
        return None

# Backward compatibility
async def scan_directories(target: str) -> Dict[str, Any]:
    scanner = DirectoryScanner(target)
    return await scanner.run()

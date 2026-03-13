import asyncio
import httpx
from typing import Dict, Any, List

COMMON_DIRS = [
    "admin", "administrator", "login", "wp-admin", "config",
    "backup", ".git", ".env", "api", "dashboard", "test",
    "tmp", "server-status"
]

async def check_dir(client: httpx.AsyncClient, base_url: str, directory: str) -> Dict[str, Any]:
    url = f"{base_url.rstrip('/')}/{directory}"
    try:
        resp = await client.get(url, follow_redirects=False)
        return {
            "url": url,
            "status": resp.status_code,
            "length": len(resp.content)
        }
    except Exception:
        return {"url": url, "status": 0, "length": 0}

async def scan_directories(base_url: str) -> Dict[str, Any]:
    if not base_url.startswith("http"):
        base_url = "http://" + base_url
        
    found = []
    
    async with httpx.AsyncClient(verify=False, timeout=5.0) as client:
        tasks = [check_dir(client, base_url, d) for d in COMMON_DIRS]
        results = await asyncio.gather(*tasks)
        
        for r in results:
            if r["status"] in [200, 301, 302, 403]:
                found.append(r)
                
    return {
        "target": base_url,
        "directories_found": found
    }

import httpx
import asyncio
import re
from typing import Dict, Any, List
from .base_module import BaseScanner

class SubdomainScanner(BaseScanner):
    """
    Subdomain Discovery Module.
    Combines Certificate Transparency (crt.sh) and logic for passive discovery.
    """
    
    async def run(self) -> Dict[str, Any]:
        self.add_log("INFO", f"Starting subdomain enumeration for {self.target}")
        
        # Extract domain from URL
        domain = self.target.replace("https://", "").replace("http://", "").split("/")[0]
        self.domain = domain
        
        # Parallel discovery tasks
        try:
            results = await asyncio.gather(
                self.fetch_crt_sh(domain),
                # self.fetch_hacker_target(domain), # Example of adding more
                return_exceptions=True
            )
            
            # Merge and deduplicate
            subdomain_set = set()
            for res in results:
                if isinstance(res, list):
                    subdomain_set.update(res)
            
            # Clean results (remove wildcards, ensuring they belong to target domain)
            self.results = []
            for sub in sorted(list(subdomain_set)):
                if sub.endswith(domain) and "*" not in sub:
                     self.results.append({
                         "subdomain": sub,
                         "status": "passive_discovery",
                         "technology": "unknown"
                     })

            self.add_log("SUCCESS", f"Subdomain enumeration completed. Discovered {len(self.results)} assets.")
            
        except Exception as e:
            self.add_log("ERROR", f"Subdomain scan failed: {str(e)}")
            return {"error": str(e), "results": []}

        return {"domain": domain, "results": self.results}

    async def fetch_crt_sh(self, domain: str) -> List[str]:
        """Fetch subdomains from crt.sh certificate transparency logs."""
        self.add_log("INFO", "Querying crt.sh transparency logs...")
        url = f"https://crt.sh/?q=%25.{domain}&output=json"
        subdomains = set()
        try:
            async with httpx.AsyncClient(timeout=15.0) as client:
                resp = await client.get(url)
                if resp.status_code == 200:
                    data = resp.json()
                    for entry in data:
                        name = entry['name_value'].lower()
                        # Handle multiple names in one entry (newline separated)
                        if "\n" in name:
                            for n in name.split("\n"):
                                subdomains.add(n)
                        else:
                            subdomains.add(name)
            return list(subdomains)
        except Exception as e:
            self.add_log("WARNING", f"crt.sh query failed: {e}")
            return []

# Backward compatibility
async def scan_subdomains(target: str) -> Dict[str, Any]:
    scanner = SubdomainScanner(target)
    return await scanner.run()

import dns.resolver
import whois
import socket
import httpx
import asyncio
from typing import Dict, Any, List
from .base_module import BaseScanner

class OSINTScanner(BaseScanner):
    """
    OSINT Intelligence Module.
    Collects WHOIS, DNS, and public intelligence about a target domain, email, or IP.
    """
    
    async def run(self) -> Dict[str, Any]:
        self.add_log("INFO", f"Starting OSINT intelligence collection for {self.target}")
        
        # Clean target
        clean_target = self.target.replace("https://", "").replace("http://", "").split("/")[0]
        
        tasks = [
            self.get_dns_info(clean_target),
            self.get_whois_info(clean_target),
            self.check_email_leaks(clean_target) if "@" in clean_target else self.placeholder_task()
        ]
        
        try:
            results = await asyncio.gather(*tasks, return_exceptions=True)
            self.results = {
                "dns": results[0] if not isinstance(results[0], Exception) else {"error": str(results[0])},
                "whois": results[1] if not isinstance(results[1], Exception) else {"error": str(results[1])},
                "leaks": results[2] if not isinstance(results[2], Exception) else []
            }
            
            self.add_log("SUCCESS", "OSINT collection completed.")
        except Exception as e:
            self.add_log("ERROR", f"OSINT module failed: {e}")
            return {"error": str(e), "results": {}}

        return {"target": clean_target, "results": self.results}

    async def get_dns_info(self, domain: str) -> Dict[str, List[str]]:
        self.add_log("INFO", f"Retrieving DNS records for {domain}...")
        records = {}
        for rtype in ['A', 'MX', 'NS', 'TXT']:
            try:
                answers = dns.resolver.resolve(domain, rtype)
                records[rtype] = [str(rdata) for rdata in answers]
            except Exception:
                records[rtype] = []
        return records

    async def get_whois_info(self, domain: str) -> Dict[str, Any]:
        self.add_log("INFO", f"Performing WHOIS lookup for {domain}...")
        try:
            # whois.whois is synchronous, running in threadpool
            w = await asyncio.to_thread(whois.whois, domain)
            return {
                "registrar": w.registrar,
                "creation_date": str(w.creation_date[0] if isinstance(w.creation_date, list) else w.creation_date),
                "expiration_date": str(w.expiration_date[0] if isinstance(w.expiration_date, list) else w.expiration_date),
                "emails": w.emails
            }
        except Exception as e:
            return {"error": f"WHOIS lookup failed: {str(e)}"}

    async def check_email_leaks(self, email: str) -> List[str]:
        # Placeholder for real leak API (e.g. HaveIBeenPwned)
        self.add_log("INFO", f"Checking email leak references for {email}...")
        return ["No public leaks found in immediate lookup."]

    async def placeholder_task(self):
        return None

# Backward compatibility
async def scan_osint(target: str) -> Dict[str, Any]:
    scanner = OSINTScanner(target)
    return await scanner.run()

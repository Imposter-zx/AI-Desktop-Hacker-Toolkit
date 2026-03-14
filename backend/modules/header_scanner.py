import httpx
from typing import Dict, Any
from .base_module import BaseScanner

SECURITY_HEADERS = {
    "Strict-Transport-Security": {"severity": "high", "desc": "Forces HTTPS connections."},
    "Content-Security-Policy": {"severity": "medium", "desc": "Prevents XSS by controlling resources."},
    "X-Frame-Options": {"severity": "medium", "desc": "Prevents clickjacking attacks."},
    "X-Content-Type-Options": {"severity": "low", "desc": "Prevents MIME-sniffing."},
    "Referrer-Policy": {"severity": "low", "desc": "Controls referrer information."},
    "Permissions-Policy": {"severity": "info", "desc": "Controls browser features/APIs."},
}

class HeaderScanner(BaseScanner):
    async def run(self) -> Dict[str, Any]:
        self.add_log("INFO", f"Starting header scan for {self.target}")
        try:
            async with httpx.AsyncClient(verify=False, timeout=10.0) as client:
                resp = await client.get(self.target, follow_redirects=True)
                headers = {k.lower(): v for k, v in resp.headers.items()}
                
                for header, info in SECURITY_HEADERS.items():
                    if header.lower() not in headers:
                        self.results.append({
                            "id": f"missing_{header.lower()}",
                            "title": f"Missing {header}",
                            "severity": info["severity"],
                            "category": "Security Headers",
                            "description": f"The response does not contain the `{header}` header. {info['desc']}",
                            "attackScenario": "Absence of this header may expose the application to specific attacks (e.g., XSS for CSP, clickjacking for X-Frame-Options).",
                            "fix": f"Add the `{header}` header to HTTP responses in your web server configuration."
                        })
                
                # Additional checks
                server = headers.get("server", "")
                if server:
                    self.results.append({
                        "id": "server_disclosure",
                        "title": "Server Version Disclosure",
                        "severity": "info",
                        "category": "Information Disclosure",
                        "description": f"Server header reveals: `{server}`",
                        "fix": "Obfuscate or remove the Server header to prevent precise version targeting."
                    })
                
                self.add_log("SUCCESS", f"Header scan completed. Found {len(self.results)} issues.")
                    
        except Exception as e:
            self.add_log("ERROR", f"Header scan failed: {str(e)}")
            return {"error": str(e), "issues": []}

        return {"url": self.target, "issues": self.results}

# Maintain backward compatibility for now if needed, though we'll update main.py
async def scan_headers(url: str) -> Dict[str, Any]:
    scanner = HeaderScanner(url)
    return await scanner.run()

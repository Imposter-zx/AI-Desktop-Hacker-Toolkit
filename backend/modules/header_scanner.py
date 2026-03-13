import httpx
from typing import Dict, Any

SECURITY_HEADERS = {
    "Strict-Transport-Security": {"severity": "high", "desc": "Forces HTTPS connections."},
    "Content-Security-Policy": {"severity": "medium", "desc": "Prevents XSS by controlling resources."},
    "X-Frame-Options": {"severity": "medium", "desc": "Prevents clickjacking attacks."},
    "X-Content-Type-Options": {"severity": "low", "desc": "Prevents MIME-sniffing."},
    "Referrer-Policy": {"severity": "low", "desc": "Controls referrer information."},
    "Permissions-Policy": {"severity": "info", "desc": "Controls browser features/APIs."},
}

async def scan_headers(url: str) -> Dict[str, Any]:
    issues = []
    headers = {}
    try:
        async with httpx.AsyncClient(verify=False, timeout=10.0) as client:
            resp = await client.get(url, follow_redirects=True)
            headers = {k.lower(): v for k, v in resp.headers.items()}
            
            for header, info in SECURITY_HEADERS.items():
                if header.lower() not in headers:
                    issues.append({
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
                issues.append({
                    "id": "server_disclosure",
                    "title": "Server Version Disclosure",
                    "severity": "info",
                    "category": "Information Disclosure",
                    "description": f"Server header reveals: `{server}`",
                    "fix": "Obfuscate or remove the Server header to prevent precise version targeting."
                })
                
    except Exception as e:
        return {"error": str(e), "issues": []}

    return {"url": url, "issues": issues}

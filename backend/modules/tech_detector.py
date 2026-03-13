import re
import httpx
from typing import Dict, Any

TECH_SIGS = [
    {"name": "WordPress", "regex": r"wp-content|wp-includes", "header": "", "type": "CMS"},
    {"name": "Joomla", "regex": r"Joomla!", "header": "x-meta-generator", "type": "CMS"},
    {"name": "React", "regex": r"data-reactroot|_reactRootContainer", "header": "", "type": "Frontend"},
    {"name": "Next.js", "regex": r"__NEXT_DATA__|_next/static", "header": "", "type": "Framework"},
    {"name": "Express", "regex": r"", "header": "x-powered-by", "value": "Express", "type": "Backend"},
    {"name": "PHP", "regex": r"", "header": "x-powered-by", "value": "PHP", "type": "Language"},
    {"name": "Apache", "regex": r"", "header": "server", "value": "Apache", "type": "Server"},
    {"name": "Nginx", "regex": r"", "header": "server", "value": "nginx", "type": "Server"},
    {"name": "Cloudflare", "regex": r"", "header": "server", "value": "cloudflare", "type": "CDN"},
]

async def detect_technologies(url: str) -> Dict[str, Any]:
    detected = []
    try:
        async with httpx.AsyncClient(verify=False, timeout=10.0) as client:
            resp = await client.get(url, follow_redirects=True)
            body = resp.text
            headers = {k.lower(): v.lower() for k, v in resp.headers.items()}
            
            for sig in TECH_SIGS:
                match = False
                
                # Check HTML body
                if sig["regex"] and re.search(sig["regex"], body, re.I):
                    match = True
                
                # Check headers
                if sig["header"] and sig["header"] in headers:
                    if "value" in sig and sig["value"].lower() in headers[sig["header"]]:
                        match = True
                    elif "value" not in sig:
                        match = True
                        
                if match and sig not in detected:
                    detected.append(sig)
                    
    except Exception as e:
        return {"error": str(e), "detected": []}
        
    return {"url": url, "detected": detected}

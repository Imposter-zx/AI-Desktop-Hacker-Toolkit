import dns.resolver
import whois
from typing import Dict, Any

async def gather_osint(target: str) -> Dict[str, Any]:
    records = {
        "A": [],
        "MX": [],
        "NS": [],
        "TXT": []
    }
    
    # DNS queries
    try:
        for qtype in records.keys():
            try:
                answers = dns.resolver.resolve(target, qtype)
                records[qtype] = [str(rdata) for rdata in answers]
            except Exception:
                pass
    except Exception as e:
        records["error"] = f"DNS Error: {str(e)}"
        
    # WHOIS
    whois_data = {}
    try:
        w = whois.whois(target)
        whois_data = {
            "registrar": w.registrar,
            "creation_date": str(w.creation_date),
            "expiration_date": str(w.expiration_date),
            "name_servers": w.name_servers,
            "emails": w.emails if isinstance(w.emails, list) else [w.emails] if w.emails else []
        }
    except Exception as e:
        whois_data = {"error": str(e)}

    return {
        "target": target,
        "dns": records,
        "whois": whois_data
    }

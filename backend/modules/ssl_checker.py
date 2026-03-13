import ssl
import socket
import datetime
from typing import Dict, Any

async def check_ssl(hostname: str, port: int = 443) -> Dict[str, Any]:
    context = ssl.create_default_context()
    context.check_hostname = False
    context.verify_mode = ssl.CERT_NONE  # Read cert even if invalid
    
    issues = []
    cert_info = {}
    
    try:
        # Wrap socket synchronously (for simple port check)
        with socket.create_connection((hostname, port), timeout=5) as sock:
            with context.wrap_socket(sock, server_hostname=hostname) as ssock:
                cert = ssock.getpeercert(binary_form=True)
                # Since getpeercert(binary) doesn't parse nicely inside default, we use a basic check.
                # In a full run, we would use cryptography.x509 to parse the DER cert.
                version = ssock.version()
                cipher = ssock.cipher()
                
                cert_info = {
                    "protocol_version": version,
                    "cipher": cipher[0],
                }
                
                if version in ["TLSv1", "TLSv1.1"]:
                    issues.append({
                        "id": "outdated_tls",
                        "title": "Outdated TLS Version",
                        "severity": "high",
                        "category": "SSL/TLS",
                        "description": f"Server supports deprecated {version}.",
                        "attackScenario": "Known cryptographic vulnerabilities in older TLS versions can allow man-in-the-middle decryption.",
                        "fix": "Disable TLS 1.0/1.1 and enable TLS 1.2+ exclusively."
                    })
                    
    except Exception as e:
        return {"error": str(e), "hostname": hostname, "issues": issues}
        
    return {"hostname": hostname, "info": cert_info, "issues": issues}

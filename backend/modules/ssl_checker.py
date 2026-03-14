import ssl
import socket
import datetime
from typing import Dict, Any
from .base_module import BaseScanner

class SSLScanner(BaseScanner):
    async def run(self) -> Dict[str, Any]:
        self.add_log("INFO", f"Starting SSL check for {self.target}")
        
        # hostname extraction for socket
        hostname = self.target.replace("https://", "").replace("http://", "").split("/")[0]
        port = 443
        
        context = ssl.create_default_context()
        context.check_hostname = False
        context.verify_mode = ssl.CERT_NONE
        
        cert_info = {}
        
        try:
            with socket.create_connection((hostname, port), timeout=5) as sock:
                with context.wrap_socket(sock, server_hostname=hostname) as ssock:
                    cert = ssock.getpeercert(binary_form=True)
                    version = ssock.version()
                    cipher = ssock.cipher()
                    
                    cert_info = {
                        "protocol_version": version,
                        "cipher": cipher[0],
                    }
                    
                    if version in ["TLSv1", "TLSv1.1"]:
                        self.results.append({
                            "id": "outdated_tls",
                            "title": "Outdated TLS Version",
                            "severity": "high",
                            "category": "SSL/TLS",
                            "description": f"Server supports deprecated {version}.",
                            "attackScenario": "Known cryptographic vulnerabilities in older TLS versions can allow man-in-the-middle decryption.",
                            "fix": "Disable TLS 1.0/1.1 and enable TLS 1.2+ exclusively."
                        })
            
            self.add_log("SUCCESS", f"SSL check completed. Found {len(self.results)} issues.")
                        
        except Exception as e:
            self.add_log("ERROR", f"SSL check failed: {str(e)}")
            return {"error": str(e), "hostname": hostname, "issues": []}
            
        return {"hostname": hostname, "info": cert_info, "issues": self.results}

async def check_ssl(hostname: str, port: int = 443) -> Dict[str, Any]:
    scanner = SSLScanner(hostname)
    return await scanner.run()

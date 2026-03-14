import asyncio
import socket
from typing import Dict, Any, List
from .base_module import BaseScanner

COMMON_PORTS = {
    21: "FTP", 22: "SSH", 23: "Telnet", 25: "SMTP", 53: "DNS",
    80: "HTTP", 110: "POP3", 111: "RPCBind", 135: "MSRPC",
    139: "NetBIOS", 143: "IMAP", 443: "HTTPS", 445: "Microsoft-DS",
    993: "IMAPS", 995: "POP3S", 1723: "PPTP", 3306: "MySQL",
    3389: "RDP", 5432: "PostgreSQL", 5900: "VNC", 8080: "HTTP-Proxy",
    8443: "HTTPS-Alt"
}

class PortScanner(BaseScanner):
    """
    High-speed Asynchronous Port Scanner.
    Identifies open ports and services on the target hostname/IP.
    """
    
    async def run(self) -> Dict[str, Any]:
        self.add_log("INFO", f"Starting port scan for {self.target}")
        
        # hostname extraction
        hostname = self.target.replace("https://", "").replace("http://", "").split("/")[0]
        
        tasks = [self.check_port(hostname, port, service) for port, service in COMMON_PORTS.items()]
        
        try:
            results = await asyncio.gather(*tasks)
            self.results = [r for r in results if r is not None]
            
            self.add_log("SUCCESS", f"Port scan completed. Found {len(self.results)} open ports.")
        except Exception as e:
            self.add_log("ERROR", f"Port scan failed: {e}")
            return {"error": str(e), "results": []}

        return {"hostname": hostname, "results": self.results}

    async def check_port(self, hostname: str, port: int, service: str) -> Dict[str, Any]:
        try:
            # Use asyncio.open_connection for async socket check
            conn = asyncio.open_connection(hostname, port)
            _reader, writer = await asyncio.wait_for(conn, timeout=2.0)
            writer.close()
            await writer.wait_closed()
            return {
                "port": port,
                "service": service,
                "status": "open"
            }
        except Exception:
            pass
        return None

# Backward compatibility
async def scan_ports(target: str) -> Dict[str, Any]:
    scanner = PortScanner(target)
    return await scanner.run()

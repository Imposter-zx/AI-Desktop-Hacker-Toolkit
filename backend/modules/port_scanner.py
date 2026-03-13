import asyncio
import socket
from typing import Dict, Any, List

# Basic top ports list
TOP_PORTS = {
    21: "FTP", 22: "SSH", 23: "Telnet", 25: "SMTP", 
    53: "DNS", 80: "HTTP", 443: "HTTPS", 445: "SMB",
    3306: "MySQL", 3389: "RDP", 5432: "PostgreSQL",
    8080: "HTTP-Proxy"
}

async def scan_port(ip: str, port: int, timeout: float = 1.0):
    try:
        # async connect
        conn = asyncio.open_connection(ip, port)
        reader, writer = await asyncio.wait_for(conn, timeout=timeout)
        writer.close()
        await writer.wait_closed()
        return port, True
    except (asyncio.TimeoutError, ConnectionRefusedError, socket.gaierror, OSError):
        return port, False

async def scan_target(target: str, ports: List[int] = list(TOP_PORTS.keys())) -> Dict[str, Any]:
    open_ports = []
    
    # Resolve target
    try:
        ip = socket.gethostbyname(target)
    except socket.gaierror:
        return {"error": "Failed to resolve hostname", "target": target}

    # Run scanning concurrently
    tasks = [scan_port(ip, port) for port in ports]
    results = await asyncio.gather(*tasks)
    
    for port, is_open in results:
        if is_open:
            open_ports.append({
                "port": port,
                "service": TOP_PORTS.get(port, "Unknown")
            })
            
    return {
        "target": target,
        "ip": ip,
        "open_ports": open_ports
    }

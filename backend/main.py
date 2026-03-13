from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from typing import Dict, Any

from modules.header_scanner import scan_headers
from modules.ssl_checker import check_ssl
from modules.tech_detector import detect_technologies
# To be added later: from modules.port_scanner import scan_ports

app = FastAPI(title="AI Desktop Hacker Toolkit Backend")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], # In production, restrict to tauri localhost
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def read_root():
    return {"status": "online", "message": "Backend API is running"}

@app.get("/scan/headers")
async def api_scan_headers(url: str) -> Dict[str, Any]:
    if not url.startswith("http"):
        url = "https://" + url
    return await scan_headers(url)

@app.get("/scan/ssl")
async def api_check_ssl(hostname: str) -> Dict[str, Any]:
    # e.g., if url is passed, strip http://
    hostname = hostname.replace("https://", "").replace("http://", "").split("/")[0]
    return await check_ssl(hostname)

@app.get("/scan/tech")
async def api_tech_detect(url: str) -> Dict[str, Any]:
    if not url.startswith("http"):
        url = "https://" + url
    return await detect_technologies(url)

if __name__ == "__main__":
    import uvicorn
    # Typically spawned by Tauri sidecar
    uvicorn.run(app, host="127.0.0.1", port=8000)

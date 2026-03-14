from fastapi import FastAPI, HTTPException, Depends
from fastapi.middleware.cors import CORSMiddleware
from typing import Dict, Any, List
from sqlalchemy.orm import Session

from modules.header_scanner import HeaderScanner
from modules.ssl_checker import SSLScanner
from modules.tech_detector import TechScanner
from database import init_db, SessionLocal

# Initialize Database
init_db()

app = FastAPI(title="AI Desktop Hacker Toolkit Backend Pro")

# Dependency to get DB session
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], 
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def read_root():
    return {"status": "online", "message": "Backend Pro API is running with SQLite support"}

@app.get("/scan/headers")
async def api_scan_headers(url: str) -> Dict[str, Any]:
    if not url.startswith("http"):
        url = "https://" + url
    scanner = HeaderScanner(url)
    return await scanner.run()

@app.get("/scan/ssl")
async def api_check_ssl(hostname: str) -> Dict[str, Any]:
    # hostname extraction
    hostname = hostname.replace("https://", "").replace("http://", "").split("/")[0]
    scanner = SSLScanner(hostname)
    return await scanner.run()

@app.get("/scan/tech")
async def api_tech_detect(url: str) -> Dict[str, Any]:
    if not url.startswith("http"):
        url = "https://" + url
    scanner = TechScanner(url)
    return await scanner.run()

from recon_engine import start_recon

@app.post("/recon/start")
async def api_start_recon(url: str, modules: Optional[List[str]] = None) -> Dict[str, Any]:
    if not url.startswith("http"):
        url = "https://" + url
    return await start_recon(url, modules)

@app.get("/recon/modules")
def api_list_modules():
    from modules.registry import registry
    return {"available": registry.list_available_scanners()}

@app.get("/stats")
async def api_get_stats(db: Session = Depends(get_db)):
    from database import Scan, Finding, Target
    total_scans = db.query(Scan).count()
    total_findings = db.query(Finding).count()
    critical_findings = db.query(Finding).filter(Finding.severity == 'critical').count()
    total_targets = db.query(Target).count()
    
    recent_scans = db.query(Scan).order_by(Scan.started_at.desc()).limit(5).all()
    
    return {
        "total_scans": total_scans,
        "total_findings": total_findings,
        "critical_findings": critical_findings,
        "total_targets": total_targets,
        "recent_scans": [
            {
                "id": s.id,
                "target": s.target_url,
                "type": s.scan_type,
                "status": s.status,
                "time": s.started_at.isoformat() if s.started_at else None
            } for s in recent_scans
        ]
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="127.0.0.1", port=8000)

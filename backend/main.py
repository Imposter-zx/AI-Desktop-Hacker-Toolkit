"""
AI Desktop Hacker Toolkit - FastAPI Backend
Main application entry point with API endpoints
"""
from fastapi import FastAPI, HTTPException, Depends, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from typing import Dict, Any, List, Optional
from sqlalchemy.orm import Session
import asyncio
from datetime import datetime

from config import settings
from logger import get_logger
from models import (
    ScanResponse, ReconResponse, HealthStatus, 
    ErrorResponse, ScanIssue
)
from exceptions import ScanException, ModuleException
from modules.header_scanner import HeaderScanner
from modules.ssl_checker import SSLScanner
from modules.tech_detector import TechScanner
from database import init_db, SessionLocal

logger = get_logger("main")

# Initialize Database
try:
    init_db()
    logger.info("Database initialized successfully")
except Exception as e:
    logger.error(f"Failed to initialize database: {e}")

# Create FastAPI app with metadata
app = FastAPI(
    title="AI Desktop Hacker Toolkit Backend",
    description="Comprehensive security testing and reconnaissance toolkit",
    version="1.0.0"
)

# Add CORS middleware with configured origins
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origins,
    allow_credentials=True,
    allow_methods=["GET", "POST", "PUT", "DELETE"],
    allow_headers=["*"],
)

# Global exception handler
@app.exception_handler(ScanException)
async def scan_exception_handler(request: Request, exc: ScanException):
    """Handle ScanException globally"""
    logger.error(f"Scan exception: {exc.detail}")
    return JSONResponse(
        status_code=exc.status_code,
        content={
            "success": False,
            "error": exc.detail,
            "status_code": exc.status_code
        }
    )

@app.exception_handler(Exception)
async def general_exception_handler(request: Request, exc: Exception):
    """Handle unexpected exceptions"""
    logger.error(f"Unhandled exception: {str(exc)}", exc_info=True)
    return JSONResponse(
        status_code=500,
        content={
            "success": False,
            "error": "Internal server error",
            "status_code": 500
        }
    )

# Dependency to get DB session
def get_db():
    """Get database session"""
    db = SessionLocal()
    try:
        yield db
    except Exception as e:
        logger.error(f"Database session error: {e}")
        db.rollback()
    finally:
        db.close()


# ─────────────────────────────────────────────────────────────
# Health & Status Endpoints
# ─────────────────────────────────────────────────────────────

@app.get("/", response_model=HealthStatus)
async def health_check():
    """Health check endpoint"""
    try:
        db = SessionLocal()
        db.execute("SELECT 1")
        db.close()
        db_connected = True
    except Exception:
        db_connected = False
        logger.warning("Database connection check failed")
    
    return {
        "status": "online",
        "version": "1.0.0",
        "database_connected": db_connected,
        "timestamp": datetime.utcnow().isoformat()
    }

# ─────────────────────────────────────────────────────────────
# Scanning Endpoints
# ─────────────────────────────────────────────────────────────

@app.get("/scan/headers", response_model=ScanResponse)
async def api_scan_headers(url: str) -> ScanResponse:
    """
    Scan HTTP headers for security issues
    
    Args:
        url: Target URL to scan
        
    Returns:
        ScanResponse with discovered security issues
    """
    try:
        logger.info(f"Starting header scan for {url}")
        
        if not url.startswith("http"):
            url = "https://" + url
        
        scanner = HeaderScanner(url)
        result = await asyncio.wait_for(
            scanner.run(),
            timeout=settings.http_timeout
        )
        
        logger.info(f"Header scan completed for {url}")
        return result
        
    except asyncio.TimeoutError:
        logger.error(f"Header scan timeout for {url}")
        raise ScanException(
            f"Scan timed out after {settings.http_timeout} seconds",
            status_code=408
        )
    except Exception as e:
        logger.error(f"Header scan failed for {url}: {str(e)}")
        raise ScanException(f"Failed to scan headers: {str(e)}")

@app.get("/scan/ssl", response_model=ScanResponse)
async def api_check_ssl(hostname: str) -> ScanResponse:
    """
    Check SSL/TLS certificate configuration
    
    Args:
        hostname: Target hostname to scan
        
    Returns:
        ScanResponse with SSL issues
    """
    try:
        logger.info(f"Starting SSL scan for {hostname}")
        
        # Clean hostname
        hostname = hostname.replace("https://", "").replace("http://", "").split("/")[0]
        
        scanner = SSLScanner(hostname)
        result = await asyncio.wait_for(
            scanner.run(),
            timeout=settings.http_timeout
        )
        
        logger.info(f"SSL scan completed for {hostname}")
        return result
        
    except asyncio.TimeoutError:
        logger.error(f"SSL scan timeout for {hostname}")
        raise ScanException(f"Scan timed out after {settings.http_timeout} seconds", status_code=408)
    except Exception as e:
        logger.error(f"SSL scan failed for {hostname}: {str(e)}")
        raise ScanException(f"Failed to check SSL: {str(e)}")

@app.get("/scan/tech", response_model=ScanResponse)
async def api_tech_detect(url: str) -> ScanResponse:
    """
    Detect technologies used by target website
    
    Args:
        url: Target URL to scan
        
    Returns:
        ScanResponse with detected technologies
    """
    try:
        logger.info(f"Starting technology detection for {url}")
        
        if not url.startswith("http"):
            url = "https://" + url
        
        scanner = TechScanner(url)
        result = await asyncio.wait_for(
            scanner.run(),
            timeout=settings.http_timeout
        )
        
        logger.info(f"Technology detection completed for {url}")
        return result
        
    except asyncio.TimeoutError:
        logger.error(f"Technology scan timeout for {url}")
        raise ScanException(f"Scan timed out after {settings.http_timeout} seconds", status_code=408)
    except Exception as e:
        logger.error(f"Technology detection failed for {url}: {str(e)}")
        raise ScanException(f"Failed to detect technologies: {str(e)}")

@app.post("/recon/start", response_model=ReconResponse)
async def api_start_recon(url: str, modules: Optional[List[str]] = None):
    """
    Start reconnaissance scan with specified modules
    
    Args:
        url: Target URL
        modules: List of modules to run (optional)
        
    Returns:
        ReconResponse with results
    """
    try:
        from recon_engine import start_recon
        
        logger.info(f"Starting recon for {url} with modules: {modules}")
        
        if not url.startswith("http"):
            url = "https://" + url
        
        result = await asyncio.wait_for(
            start_recon(url, modules),
            timeout=settings.scan_timeout
        )
        
        logger.info(f"Recon completed for {url}")
        return result
        
    except asyncio.TimeoutError:
        logger.error(f"Recon timeout for {url}")
        raise ScanException(f"Scan timed out after {settings.scan_timeout} seconds", status_code=408)
    except ModuleException as e:
        logger.error(f"Module error during recon: {str(e)}")
        raise
    except Exception as e:
        logger.error(f"Recon failed for {url}: {str(e)}")
        raise ScanException(f"Reconnaissance failed: {str(e)}")

@app.get("/recon/modules")
def api_list_modules():
    """List available reconnaissance modules"""
    try:
        from modules.registry import registry
        modules = registry.list_available_scanners()
        logger.debug(f"Available modules: {modules}")
        return {"available": modules}
    except Exception as e:
        logger.error(f"Failed to list modules: {str(e)}")
        raise ScanException("Failed to retrieve available modules")

# ─────────────────────────────────────────────────────────────
# Statistics & History Endpoints
# ─────────────────────────────────────────────────────────────

@app.get("/stats")
async def api_get_stats(db: Session = Depends(get_db)):
    """Get application statistics"""
    try:
        from database import Scan, Finding, Target
        
        total_scans = db.query(Scan).count()
        total_findings = db.query(Finding).count()
        critical_findings = db.query(Finding).filter(Finding.severity == 'critical').count()
        total_targets = db.query(Target).count()
        
        recent_scans = db.query(Scan).order_by(Scan.started_at.desc()).limit(5).all()
        
        logger.debug(f"Stats retrieved: {total_scans} scans, {total_findings} findings")
        
        return {
            "success": True,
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
    except Exception as e:
        logger.error(f"Failed to get stats: {str(e)}")
        raise ScanException("Failed to retrieve statistics")

# ─────────────────────────────────────────────────────────────
# Application startup/shutdown
# ─────────────────────────────────────────────────────────────

@app.on_event("startup")
async def startup_event():
    """Application startup"""
    logger.info("Application starting up...")
    logger.info(f"Configuration - Host: {settings.backend_host}, Port: {settings.backend_port}")
    logger.info(f"CORS Origins: {settings.cors_origins}")

@app.on_event("shutdown")
async def shutdown_event():
    """Application shutdown"""
    logger.info("Application shutting down...")

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(
        app,
        host=settings.backend_host,
        port=settings.backend_port,
        reload=settings.backend_reload,
        log_config={
            "version": 1,
            "formatters": {
                "default": {
                    "format": "%(asctime)s - %(name)s - %(levelname)s - %(message)s",
                },
            },
        }
    )

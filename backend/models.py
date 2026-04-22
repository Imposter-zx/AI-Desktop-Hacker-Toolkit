"""
Pydantic models for API request/response validation
"""
from pydantic import BaseModel, Field, HttpUrl
from typing import Optional, List, Dict, Any
from enum import Enum

# ─── Request Models ───

class ScanRequest(BaseModel):
    """Base scan request model"""
    url: str = Field(..., description="Target URL to scan")
    timeout: Optional[int] = Field(None, description="Scan timeout in seconds")


class ReconRequest(BaseModel):
    """Reconnaissance request model"""
    url: str = Field(..., description="Target URL")
    modules: Optional[List[str]] = Field(
        default=None,
        description="List of modules to run"
    )


class OSINTRequest(BaseModel):
    """OSINT scan request model"""
    target: str = Field(..., description="Target (domain, email, IP, etc)")
    deep_scan: Optional[bool] = Field(default=False, description="Enable deep scanning")


# ─── Response Models ───

class ScanIssue(BaseModel):
    """Individual security issue found during scan"""
    severity: str = Field(..., description="Issue severity: CRITICAL, HIGH, MEDIUM, LOW, INFO")
    title: str = Field(..., description="Issue title")
    description: str = Field(..., description="Detailed description")
    remediation: Optional[str] = Field(None, description="How to fix the issue")
    
    class Config:
        json_schema_extra = {
            "example": {
                "severity": "HIGH",
                "title": "Missing Security Header",
                "description": "X-Frame-Options header is missing",
                "remediation": "Add X-Frame-Options: DENY to response headers"
            }
        }


class ScanResponse(BaseModel):
    """Standard scan response model"""
    success: bool = Field(..., description="Whether scan completed successfully")
    url: Optional[str] = Field(None, description="Target URL")
    scan_type: str = Field(..., description="Type of scan performed")
    timestamp: str = Field(..., description="When scan was performed")
    issues: List[ScanIssue] = Field(default_factory=list, description="Issues found")
    details: Optional[Dict[str, Any]] = Field(None, description="Additional scan details")
    error: Optional[str] = Field(None, description="Error message if scan failed")


class ReconResponse(BaseModel):
    """Reconnaissance response model"""
    success: bool
    url: str
    modules_executed: List[str]
    results: Dict[str, Any]
    error: Optional[str] = None


class OSINTResponse(BaseModel):
    """OSINT response model"""
    success: bool
    target: str
    findings: Dict[str, Any]
    error: Optional[str] = None


# ─── Status & Info Models ───

class ModuleInfo(BaseModel):
    """Information about an available module"""
    name: str
    description: str
    enabled: bool


class AvailableModules(BaseModel):
    """Response containing available modules"""
    modules: List[ModuleInfo]


class HealthStatus(BaseModel):
    """Health check response"""
    status: str = Field(..., description="'online' or 'offline'")
    version: str
    database_connected: bool
    timestamp: str


class ErrorResponse(BaseModel):
    """Standard error response"""
    success: bool = False
    error: str = Field(..., description="Error message")
    detail: Optional[str] = Field(None, description="Additional error details")
    status_code: int = Field(..., description="HTTP status code")

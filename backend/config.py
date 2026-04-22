"""
Configuration management for AI Desktop Hacker Toolkit Backend
"""
from pydantic_settings import BaseSettings
from typing import List
import os
from pathlib import Path

class Settings(BaseSettings):
    """Application settings loaded from environment variables"""
    
    # Server Configuration
    backend_host: str = os.getenv("BACKEND_HOST", "127.0.0.1")
    backend_port: int = int(os.getenv("BACKEND_PORT", "8000"))
    backend_reload: bool = os.getenv("BACKEND_RELOAD", "true").lower() == "true"
    
    # Database
    database_url: str = os.getenv("DATABASE_URL", "sqlite:///./data/app.db")
    
    # Logging
    log_level: str = os.getenv("LOG_LEVEL", "INFO")
    
    # CORS
    cors_origins: List[str] = [
        origin.strip() 
        for origin in os.getenv("CORS_ORIGINS", "http://localhost:5173,http://127.0.0.1:8000").split(",")
    ]
    
    # Security
    api_key_enabled: bool = os.getenv("API_KEY_ENABLED", "false").lower() == "true"
    api_key: str = os.getenv("API_KEY", "")
    
    # Rate Limiting
    rate_limit_enabled: bool = os.getenv("RATE_LIMIT_ENABLED", "true").lower() == "true"
    rate_limit_requests: int = int(os.getenv("RATE_LIMIT_REQUESTS", "100"))
    rate_limit_period: int = int(os.getenv("RATE_LIMIT_PERIOD", "60"))
    
    # Timeouts
    http_timeout: int = int(os.getenv("HTTP_TIMEOUT", "30"))
    scan_timeout: int = int(os.getenv("SCAN_TIMEOUT", "300"))
    
    # Third-party APIs
    openai_api_key: str = os.getenv("OPENAI_API_KEY", "")
    
    class Config:
        env_file = ".env.local"
        case_sensitive = False

# Create singleton settings instance
settings = Settings()

# Ensure data directory exists
Path("data").mkdir(exist_ok=True)

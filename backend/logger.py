"""
Logging configuration for the application
"""
import logging
from logging.handlers import RotatingFileHandler
from pathlib import Path
from config import settings

# Create logs directory
Path("logs").mkdir(exist_ok=True)

# Create logger
logger = logging.getLogger("ai_hacker_toolkit")

# Set logging level from config
logger.setLevel(settings.log_level)

# Create console handler
console_handler = logging.StreamHandler()
console_handler.setLevel(settings.log_level)

# Create file handler with rotation
file_handler = RotatingFileHandler(
    "logs/app.log",
    maxBytes=10485760,  # 10MB
    backupCount=5
)
file_handler.setLevel(settings.log_level)

# Create formatter
formatter = logging.Formatter(
    '%(asctime)s - %(name)s - %(levelname)s - %(message)s',
    datefmt='%Y-%m-%d %H:%M:%S'
)

console_handler.setFormatter(formatter)
file_handler.setFormatter(formatter)

# Add handlers to logger
logger.addHandler(console_handler)
logger.addHandler(file_handler)

def get_logger(name: str) -> logging.Logger:
    """Get a logger instance"""
    return logging.getLogger(f"ai_hacker_toolkit.{name}")

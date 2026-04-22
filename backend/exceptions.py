"""
Custom exceptions for the application
"""
from fastapi import HTTPException, status


class ScanException(HTTPException):
    """Base exception for scan operations"""
    def __init__(self, detail: str, status_code: int = status.HTTP_400_BAD_REQUEST):
        super().__init__(status_code=status_code, detail=detail)


class InvalidURLException(ScanException):
    """Raised when an invalid URL is provided"""
    def __init__(self, url: str):
        super().__init__(
            detail=f"Invalid URL provided: {url}",
            status_code=status.HTTP_400_BAD_REQUEST
        )


class ScanTimeoutException(ScanException):
    """Raised when a scan times out"""
    def __init__(self, timeout: int):
        super().__init__(
            detail=f"Scan timed out after {timeout} seconds",
            status_code=status.HTTP_408_REQUEST_TIMEOUT
        )


class NetworkException(ScanException):
    """Raised when network communication fails"""
    def __init__(self, message: str):
        super().__init__(
            detail=f"Network error: {message}",
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE
        )


class DatabaseException(ScanException):
    """Raised when database operations fail"""
    def __init__(self, message: str):
        super().__init__(
            detail=f"Database error: {message}",
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR
        )


class ModuleException(ScanException):
    """Raised when a module fails to execute"""
    def __init__(self, module_name: str, message: str):
        super().__init__(
            detail=f"Module '{module_name}' error: {message}",
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR
        )

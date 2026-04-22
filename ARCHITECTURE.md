# System Architecture Guide

## Overview

The AI Desktop Hacker Toolkit follows a three-tier architecture with a desktop wrapper.

```
┌─────────────────────────────────────────────────────────────┐
│                    User (Desktop App)                        │
│                    ↓ (Tauri Window)                          │
├─────────────────────────────────────────────────────────────┤
│                 Frontend Layer (React)                       │
│   • UI Components   • State Management  • API Client         │
│   ↓                                                           │
│   HTTP/CORS                                                  │
│   ↓                                                           │
├─────────────────────────────────────────────────────────────┤
│               Backend API Layer (FastAPI)                    │
│   • Route Handlers  • Middleware  • Error Handling           │
│   ↓                                                           │
│   Python Modules   (Scanning/Analysis)                       │
│   ↓                                                           │
├─────────────────────────────────────────────────────────────┤
│               Data Layer (SQLite)                            │
│   • Scans  • Findings  • Targets  • Reports                  │
└─────────────────────────────────────────────────────────────┘
```

## Frontend Architecture

### React Component Hierarchy

```
App.tsx (Router)
├── Layout.tsx (Main Layout)
│   ├── Sidebar Navigation
│   ├── Header
│   └── <Outlet /> (Page Content)
│       ├── Dashboard.tsx
│       ├── WebScanner.tsx
│       ├── OsintModule.tsx
│       ├── ReconEngine.tsx
│       ├── BugBounty.tsx
│       ├── PayloadLibrary.tsx
│       ├── ScanHistory.tsx
│       └── Settings.tsx
│
├── Components/
│   ├── VulnCard.tsx (Vulnerability Display)
│   ├── ScanProgress.tsx (Progress Tracker)
│   └── LogPanel.tsx (Log Viewer)
│
└── Lib/
    ├── api.ts (API Client)
    └── exportUtils.ts (Export Functions)
```

### State Management

Currently uses React hooks for local state. Consider these patterns:

- **Component State**: `useState` for UI state
- **Side Effects**: `useEffect` for API calls
- **Context**: Could use React Context for global state
- **Async State**: Fetch states (loading, error, data)

### Data Flow

```
User Interaction
    ↓
Component Handler
    ↓
API Call (api.ts)
    ↓
Backend Endpoint
    ↓
Response Processing
    ↓
State Update
    ↓
Re-render
```

## Backend Architecture

### FastAPI Application Structure

```
main.py (Application Entry)
├── Configuration (config.py)
├── Middleware
│   ├── CORS
│   ├── Error Handling
│   └── Logging
├── Routes
│   ├── Health Check
│   ├── Scanning Endpoints
│   ├── Reconnaissance
│   └── Statistics
└── Dependencies
    ├── Database Session
    └── Authentication
```

### Module System

```
modules/
├── base_module.py (Abstract Base)
│   ├── __init__()
│   ├── validate()
│   └── run()
│
├── Scanning Modules
│   ├── header_scanner.py
│   ├── ssl_checker.py
│   ├── tech_detector.py
│   └── port_scanner.py
│
├── Reconnaissance Modules
│   ├── osint_module.py
│   ├── subdomain_scanner.py
│   ├── directory_scanner.py
│   └── screenshot_scanner.py
│
├── Utility Modules
│   ├── report_generator.py
│   ├── ai_explainer.py
│   ├── attack_hints.py
│   └── registry.py
│
└── payloads/
    ├── lfi.txt
    ├── sqli.txt
    └── xss.txt
```

### Module Base Class

```python
class BaseModule(ABC):
    """Abstract base for all modules"""
    
    def __init__(self, target: str):
        self.target = target
        self.logger = logging.getLogger(__name__)
    
    @abstractmethod
    async def run(self) -> Dict[str, Any]:
        """Execute the module"""
        pass
    
    def validate(self) -> bool:
        """Validate target"""
        pass
```

## Data Models

### Pydantic Models (models.py)

```python
# Request Models
├── ScanRequest
├── ReconRequest
└── OSINTRequest

# Response Models
├── ScanResponse
│   └── ScanIssue
├── ReconResponse
└── OSINTResponse

# Utility Models
├── HealthStatus
├── ErrorResponse
└── ModuleInfo
```

### Database Models (database.py)

```
├── Target
│   ├── id
│   ├── url
│   ├── created_at
│   └── updated_at
│
├── Scan
│   ├── id
│   ├── target_id
│   ├── scan_type
│   ├── status
│   └── results
│
└── Finding
    ├── id
    ├── scan_id
    ├── severity
    ├── title
    └── description
```

## Request/Response Flow

### Typical Scan Request

```
1. User Input (Frontend)
   └─→ Form submission with URL

2. API Call (Frontend)
   └─→ apiFetch('/scan/headers?url=...')

3. Request Processing (Backend)
   └─→ CORS Check
   └─→ Input Validation
   └─→ Module Instantiation

4. Execution (Backend)
   └─→ HeaderScanner.run()
   └─→ Network requests
   └─→ Analysis

5. Response Construction (Backend)
   └─→ Issue identification
   └─→ ScanResponse assembly
   └─→ Database logging

6. Response Processing (Frontend)
   └─→ Status check
   └─→ Data validation
   └─→ UI update

7. Display (Frontend)
   └─→ VulnCard components
   └─→ Statistics update
   └─→ Log display
```

## Error Handling Strategy

### Backend

```
Exception Caught
    ↓
├─ ScanException → HTTP 400/408/500
├─ NetworkException → HTTP 503
├─ DatabaseException → HTTP 500
└─ Unexpected → HTTP 500 + Log

Error Response Structure:
{
  "success": false,
  "error": "User-friendly message",
  "status_code": 400
}
```

### Frontend

```
API Call
    ↓
├─ Success (200-299) → Process data
├─ Client Error (400-499) → Show user error
├─ Server Error (500+) → Show error + log
└─ Network Error → Connection error
```

## Configuration Management

### Environment Variables Flow

```
.env.local (Development)
    ↓
os.getenv() (Python)
    ↓
settings = Settings() (Pydantic)
    ↓
Used throughout app
    ├─ config.settings.backend_port
    ├─ config.settings.cors_origins
    └─ config.settings.database_url
```

## Logging Strategy

### Logger Hierarchy

```
ai_hacker_toolkit (Root)
├── ai_hacker_toolkit.main
├── ai_hacker_toolkit.modules
│   ├── ai_hacker_toolkit.modules.header_scanner
│   ├── ai_hacker_toolkit.modules.ssl_checker
│   └── ...
└── ai_hacker_toolkit.database
```

### Log Levels

- **DEBUG**: Detailed diagnostic information
- **INFO**: General information about operations
- **WARNING**: Warning messages about potential issues
- **ERROR**: Error messages for failed operations
- **CRITICAL**: Critical failures requiring immediate attention

## Security Architecture

### Input Validation

```
User Input
    ↓
Frontend Validation (Optional UX)
    ↓
API Request with JSON schema
    ↓
Backend Validation (Pydantic)
    ↓
Module Execution
```

### CORS Configuration

```
Request Origin
    ↓
Check against CORS_ORIGINS
    ↓
├─ Match → Allow with headers
└─ No Match → Block request
```

### Rate Limiting (if enabled)

```
Request Received
    ↓
Check Rate Limit Counter
    ↓
├─ Under Limit → Process + Increment
└─ Exceeded → Return 429
```

## Deployment Considerations

### Development
- Hot reload enabled
- Debug logging
- CORS allows all origins in config
- In-memory operations where possible

### Production
- Reload disabled
- INFO+ level logging
- CORS restricted to specific origins
- Database persistence required
- Rate limiting enabled
- API key authentication enabled
- HTTPS only
- Security headers configured

## Performance Optimization Points

1. **API Client**
   - Connection pooling
   - Request caching
   - Timeout handling

2. **Backend**
   - Async operations
   - Database indexing
   - Result caching

3. **Frontend**
   - Code splitting
   - Lazy loading
   - Component memoization

## Future Improvements

1. **Authentication**: JWT-based auth system
2. **Database**: PostgreSQL for production
3. **Caching**: Redis for result caching
4. **Monitoring**: Prometheus metrics
5. **Testing**: Unit and integration tests
6. **CI/CD**: GitHub Actions pipeline
7. **Containerization**: Docker support
8. **API Documentation**: Swagger/OpenAPI UI

## Component Interaction Example

```
Dashboard Page (React)
    ├─ Stats Component
    │   └─ useEffect → getStats()
    │       └─ API Client → /stats
    │           └─ Backend → stats endpoint
    │               └─ Database Query
    │                   └─ Response
    │                       └─ JSON Parsing
    │                           └─ useState(stats)
    │                               └─ Re-render with data
    │
    └─ Recent Scans
        └─ Map over scan data
            └─ ScanCard components
                └─ Display findings
```

---

This architecture provides a scalable, maintainable foundation for security testing tools while maintaining separation of concerns and clear data flow.

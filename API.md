# API Documentation

## Base URL
```
http://localhost:8000
```

## Health & Status

### Health Check
```http
GET /
```

**Response:**
```json
{
  "status": "online",
  "version": "1.0.0",
  "database_connected": true,
  "timestamp": "2024-04-22T10:30:00"
}
```

## Scanning Endpoints

### Scan HTTP Headers
```http
GET /scan/headers?url=<target>
```

**Parameters:**
- `url` (string, required): Target URL to scan

**Response:**
```json
{
  "success": true,
  "scan_type": "header_scan",
  "timestamp": "2024-04-22T10:30:00",
  "url": "https://example.com",
  "issues": [
    {
      "severity": "HIGH",
      "title": "Missing Security Header",
      "description": "X-Frame-Options header is missing",
      "remediation": "Add X-Frame-Options: DENY to response headers"
    }
  ]
}
```

### Check SSL/TLS Certificate
```http
GET /scan/ssl?hostname=<target>
```

**Parameters:**
- `hostname` (string, required): Target hostname

**Response:**
```json
{
  "success": true,
  "scan_type": "ssl_scan",
  "timestamp": "2024-04-22T10:30:00",
  "hostname": "example.com",
  "issues": [
    {
      "severity": "CRITICAL",
      "title": "Expired SSL Certificate",
      "description": "Certificate expired on 2024-01-01",
      "remediation": "Renew SSL certificate immediately"
    }
  ],
  "details": {
    "issuer": "Let's Encrypt",
    "expiry": "2024-01-01",
    "cipher_strength": "strong"
  }
}
```

### Detect Technologies
```http
GET /scan/tech?url=<target>
```

**Parameters:**
- `url` (string, required): Target URL

**Response:**
```json
{
  "success": true,
  "scan_type": "tech_detection",
  "timestamp": "2024-04-22T10:30:00",
  "url": "https://example.com",
  "detected": [
    {
      "category": "Framework",
      "name": "React",
      "version": "19.2.0"
    },
    {
      "category": "Server",
      "name": "Nginx",
      "version": "1.24"
    }
  ]
}
```

## Reconnaissance

### Start Reconnaissance Scan
```http
POST /recon/start?url=<target>&modules=<modules>
```

**Parameters:**
- `url` (string, required): Target URL
- `modules` (array, optional): List of modules to run

**Request Body:**
```json
["osint", "subdomain", "port_scan"]
```

**Response:**
```json
{
  "success": true,
  "url": "https://example.com",
  "modules_executed": ["osint", "subdomain"],
  "results": {
    "osint": {
      "email_addresses": ["admin@example.com"],
      "social_media": ["@example"]
    },
    "subdomain": {
      "subdomains": ["api.example.com", "admin.example.com"]
    }
  }
}
```

### List Available Modules
```http
GET /recon/modules
```

**Response:**
```json
{
  "available": [
    "osint",
    "subdomain_scan",
    "port_scan",
    "directory_scan",
    "tech_detector"
  ]
}
```

## Statistics

### Get Application Statistics
```http
GET /stats
```

**Response:**
```json
{
  "success": true,
  "total_scans": 150,
  "total_findings": 432,
  "critical_findings": 23,
  "total_targets": 45,
  "recent_scans": [
    {
      "id": "scan_001",
      "target": "https://example.com",
      "type": "header_scan",
      "status": "completed",
      "time": "2024-04-22T10:30:00"
    }
  ]
}
```

## Error Responses

All endpoints return appropriate HTTP status codes:

### 400 Bad Request
```json
{
  "success": false,
  "error": "Invalid URL provided: not-a-url",
  "status_code": 400
}
```

### 408 Request Timeout
```json
{
  "success": false,
  "error": "Scan timed out after 30 seconds",
  "status_code": 408
}
```

### 500 Internal Server Error
```json
{
  "success": false,
  "error": "Internal server error",
  "status_code": 500
}
```

## Rate Limiting

When rate limiting is enabled:

```
X-RateLimit-Limit: 100
X-RateLimit-Remaining: 95
X-RateLimit-Reset: 1713866400
```

**429 Too Many Requests:**
```json
{
  "success": false,
  "error": "Rate limit exceeded",
  "status_code": 429
}
```

## Authentication

To enable API key authentication, set `API_KEY_ENABLED=true` in `.env.local`:

```http
GET /scan/headers?url=example.com
Authorization: Bearer YOUR_API_KEY
```

## Examples

### cURL Examples

**Scan Headers:**
```bash
curl "http://localhost:8000/scan/headers?url=example.com"
```

**Check SSL:**
```bash
curl "http://localhost:8000/scan/ssl?hostname=example.com"
```

**Start Recon:**
```bash
curl -X POST "http://localhost:8000/recon/start?url=example.com" \
  -H "Content-Type: application/json" \
  -d '["osint","subdomain_scan"]'
```

### JavaScript/Fetch Examples

```javascript
// Scan headers
const result = await fetch('http://localhost:8000/scan/headers?url=example.com')
  .then(r => r.json());

// Check SSL
const ssl = await fetch('http://localhost:8000/scan/ssl?hostname=example.com')
  .then(r => r.json());

// Start recon
const recon = await fetch('http://localhost:8000/recon/start?url=example.com', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(['osint', 'subdomain_scan'])
}).then(r => r.json());
```

## Timeout Behavior

- HTTP requests timeout after **30 seconds** (configurable via `HTTP_TIMEOUT`)
- Reconnaissance scans timeout after **300 seconds** (configurable via `SCAN_TIMEOUT`)

## CORS Policy

By default, requests from configured origins are allowed:
```
Allow-Origin: http://localhost:5173
Allow-Methods: GET, POST, PUT, DELETE
Allow-Headers: *
```

Configure allowed origins in `.env.local`:
```env
CORS_ORIGINS=http://localhost:5173,http://example.com
```

## Versioning

API version is included in health check response. No API versioning in URL paths currently.

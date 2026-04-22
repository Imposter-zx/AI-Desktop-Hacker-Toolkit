# 🛡️ AI Desktop Hacker Toolkit

A comprehensive desktop security testing and reconnaissance platform powered by AI. Test web applications, discover vulnerabilities, and perform OSINT investigations all from one integrated interface.

## ✨ Key Features

### 🔍 Security Scanning
- **Header Analysis** - Detect missing security headers and misconfigurations
- **SSL/TLS Verification** - Check certificate validity and security parameters
- **Technology Detection** - Identify frameworks, libraries, and technologies in use
- **Vulnerability Assessment** - Automated detection of common security issues

### 🕵️ Reconnaissance
- **OSINT Module** - Gather intelligence on targets using open-source data
- **Subdomain Enumeration** - Discover subdomains and related assets
- **Port Scanning** - Identify open ports and running services
- **Directory Discovery** - Find hidden directories and files

### 📊 Reporting & History
- **Detailed Reports** - Generate comprehensive security reports
- **Scan History** - Track all scans and findings over time
- **Export Options** - Export results in multiple formats (PDF, JSON, CSV)
- **Dashboard** - Real-time statistics and vulnerability overview

### 🎯 Advanced Features
- **Payload Library** - Pre-built exploitation payloads for testing
- **Bug Bounty Mode** - Specialized scanning for bug bounty hunters
- **AI-Powered Analysis** - Intelligent vulnerability explanations
- **Custom Wordlists** - Use custom dictionaries for scanning

## 🏗️ Technology Stack

| Layer | Technology |
|-------|-----------|
| **Frontend** | React 19 + TypeScript + Vite |
| **Desktop** | Tauri (Rust) |
| **Backend** | FastAPI (Python 3.8+) |
| **Database** | SQLite |
| **Styling** | Tailwind CSS |
| **Icons** | Lucide React |

## 🚀 Quick Start

### Prerequisites
- Python 3.8 or higher
- Node.js 16 or higher
- npm or yarn

### One-Command Setup

**Linux/macOS:**
```bash
chmod +x setup.sh && ./setup.sh
```

**Windows:**
```cmd
setup.bat
```

### Manual Setup

1. **Backend Setup**
   ```bash
   cd backend
   python -m venv venv
   source venv/bin/activate  # or venv\Scripts\activate on Windows
   pip install -r requirements.txt
   ```

2. **Frontend Setup**
   ```bash
   npm install
   ```

3. **Start Development**
   ```bash
   # Terminal 1: Backend
   cd backend
   source venv/bin/activate
   python main.py

   # Terminal 2: Frontend
   npm run dev
   ```

4. **Open Application**
   - Frontend: http://localhost:5173
   - Backend API: http://localhost:8000

## 📖 Documentation

- [Setup Guide](./SETUP_GUIDE.md) - Detailed installation and configuration
- [API Documentation](./API.md) - Complete API endpoint reference
- [Architecture Guide](./ARCHITECTURE.md) - System design and components
- [Contributing Guide](./CONTRIBUTING.md) - Development guidelines
- [Project Analysis](./PROJECT_ANALYSIS.md) - Current state and improvements

## 📁 Project Structure

```
ai-desktop-hacker-toolkit/
├── backend/                    # FastAPI backend
│   ├── modules/               # Security scanning modules
│   ├── payloads/              # Exploitation payloads
│   ├── main.py               # API server
│   ├── config.py             # Configuration management
│   ├── models.py             # Data models
│   └── requirements.txt       # Dependencies
│
├── src/                       # React frontend
│   ├── components/           # Reusable UI components
│   ├── pages/                # Page components
│   ├── lib/                  # Utilities
│   └── App.tsx              # Root component
│
├── src-tauri/                # Tauri desktop configuration
│   └── src/
│       └── main.rs          # Desktop entry point
│
├── vite.config.ts           # Vite configuration
├── tailwind.config.js       # Tailwind CSS config
└── package.json             # Frontend dependencies
```

## 🔧 Configuration

### Environment Variables

Copy `.env.example` to `.env.local` and customize:

```env
# Backend
BACKEND_HOST=127.0.0.1
BACKEND_PORT=8000

# Database
DATABASE_URL=sqlite:///./data/app.db

# Logging
LOG_LEVEL=INFO

# Security
API_KEY_ENABLED=false
CORS_ORIGINS=http://localhost:5173

# Rate Limiting
RATE_LIMIT_ENABLED=true
RATE_LIMIT_REQUESTS=100

# Timeouts
HTTP_TIMEOUT=30
SCAN_TIMEOUT=300
```

## 📊 Available Modules

| Module | Purpose |
|--------|---------|
| Header Scanner | Analyze HTTP security headers |
| SSL Checker | Verify SSL/TLS certificate configuration |
| Tech Detector | Identify technologies and frameworks |
| OSINT | Gather open-source intelligence |
| Port Scanner | Discover open ports and services |
| Subdomain Scanner | Enumerate subdomains |
| Directory Scanner | Find hidden directories |
| Report Generator | Create security reports |

## 🎮 Usage Examples

### Scan a Website for Security Headers
```bash
curl "http://localhost:8000/scan/headers?url=example.com"
```

### Check SSL/TLS Configuration
```bash
curl "http://localhost:8000/scan/ssl?hostname=example.com"
```

### Detect Technologies
```bash
curl "http://localhost:8000/scan/tech?url=example.com"
```

### Start Reconnaissance
```bash
curl -X POST "http://localhost:8000/recon/start?url=example.com&modules=osint,subdomain"
```

## 🔐 Security & Compliance

- ✅ Restricted CORS (not `*`)
- ✅ Input validation on all endpoints
- ✅ Timeout protection
- ✅ Error handling without information leakage
- ✅ Rate limiting (configurable)
- ✅ Structured logging
- ✅ Database query safety

## 🐛 Troubleshooting

### Backend Connection Refused
```bash
# Check if backend is running
curl http://127.0.0.1:8000/

# Check port availability
netstat -an | grep 8000  # Linux/Mac
netstat -ano | findstr :8000  # Windows
```

### CORS Errors
Ensure frontend URL is in `CORS_ORIGINS` in `.env.local`

### Database Issues
```bash
# Reset database
rm -rf backend/data/app.db
```

## 📈 Performance Tips

- Use rate limiting in production
- Enable caching for repeated scans
- Configure appropriate timeouts
- Monitor log files for errors

## 🤝 Contributing

See [CONTRIBUTING.md](./CONTRIBUTING.md) for guidelines on:
- Code style
- Testing
- Submitting PRs
- Reporting issues

## 📝 License

**Proprietary** - For authorized use only

## ⚠️ Disclaimer

**ETHICAL USE ONLY**: This toolkit is designed for authorized security testing. Unauthorized access to computer systems without permission is illegal. Users are responsible for obtaining proper authorization before conducting security assessments.

## 👥 Support

- 📧 Report issues on GitHub
- 💬 Join discussions for questions
- 📚 Check documentation before asking

---

**Made with ❤️ for ethical security professionals**

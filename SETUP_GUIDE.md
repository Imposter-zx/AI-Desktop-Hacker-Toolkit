# Comprehensive Setup & Usage Guide

## 🚀 Quick Start

### Prerequisites
- Python 3.8+
- Node.js 16+
- npm or yarn

### Automatic Setup

**Linux/Mac:**
```bash
chmod +x setup.sh
./setup.sh
```

**Windows:**
```cmd
setup.bat
```

### Manual Setup

#### Backend Setup
```bash
cd backend
python -m venv venv

# Activate virtual environment
# Linux/Mac:
source venv/bin/activate
# Windows:
venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Start backend
python main.py
```

#### Frontend Setup
```bash
npm install
npm run dev
```

## 🛠️ Configuration

### Backend Configuration

Create `.env.local` in the project root (or copy from `.env.example`):

```env
# Server
BACKEND_HOST=127.0.0.1
BACKEND_PORT=8000
BACKEND_RELOAD=true

# Database
DATABASE_URL=sqlite:///./data/app.db

# Logging
LOG_LEVEL=DEBUG

# CORS
CORS_ORIGINS=http://localhost:5173,http://127.0.0.1:5173

# Security
API_KEY_ENABLED=false

# Rate Limiting
RATE_LIMIT_ENABLED=false

# Timeouts
HTTP_TIMEOUT=30
SCAN_TIMEOUT=300
```

### Frontend Configuration

Create `.env.local` in the root directory:

```env
VITE_API_URL=http://127.0.0.1:8000
```

## 📁 Project Structure

```
.
├── backend/                 # FastAPI Backend
│   ├── main.py             # Main application
│   ├── config.py           # Configuration management
│   ├── models.py           # Pydantic models
│   ├── logger.py           # Logging setup
│   ├── exceptions.py       # Custom exceptions
│   ├── database.py         # Database models
│   ├── modules/            # Security scanning modules
│   ├── payloads/           # Exploit payloads
│   └── requirements.txt    # Python dependencies
│
├── src/                    # React Frontend
│   ├── main.tsx           # Entry point
│   ├── App.tsx            # Root component
│   ├── components/        # Reusable components
│   ├── pages/             # Page components
│   ├── lib/               # Utilities & API client
│   └── assets/            # Static assets
│
├── src-tauri/             # Tauri Desktop Configuration
│   └── src/
│       └── main.rs        # Rust desktop integration
│
└── package.json           # Frontend dependencies
```

## 🔧 Development

### Start Development Server

**Terminal 1 - Backend:**
```bash
cd backend
source venv/bin/activate  # or venv\Scripts\activate on Windows
python main.py
```

**Terminal 2 - Frontend:**
```bash
npm run dev
```

### Build for Production

```bash
# Frontend
npm run build

# Full application
npm run build

# Desktop app (Tauri)
npm run tauri build
```

## 🧪 Testing

Run linting and type checking:
```bash
npm run lint
```

## 📊 Available APIs

### Health Check
```bash
GET /
```

### Scanning Endpoints
```bash
GET /scan/headers?url=<target>
GET /scan/ssl?hostname=<target>
GET /scan/tech?url=<target>
```

### Reconnaissance
```bash
POST /recon/start?url=<target>&modules=<modules>
GET /recon/modules
```

### Statistics
```bash
GET /stats
```

## 🔐 Security Considerations

- ✅ CORS is restricted to configured origins (not `*`)
- ✅ All inputs are validated
- ✅ Error messages don't leak sensitive information
- ✅ Timeouts prevent hanging requests
- ✅ Rate limiting available for production
- ⚠️ Set `API_KEY_ENABLED=true` and provide valid key in production

## 🐛 Troubleshooting

### Backend won't start
- Check Python version: `python --version` (need 3.8+)
- Ensure dependencies installed: `pip install -r requirements.txt`
- Check port 8000 is available: `lsof -i :8000`

### Frontend connection issues
- Verify backend is running: `curl http://127.0.0.1:8000/`
- Check CORS configuration in `.env.local`
- Browser console may show CORS errors

### Database errors
- Ensure `data/` directory exists
- Check SQLite permissions
- Delete `data/app.db` to reset database

## 📚 Documentation

- [API Documentation](./API.md)
- [Architecture Guide](./ARCHITECTURE.md)
- [Module Development](./MODULES.md)

## 📝 License

AI Desktop Hacker Toolkit - Ethical Use Only

## ⚠️ Disclaimer

This toolkit is for authorized security testing only. Unauthorized access to computer systems is illegal.

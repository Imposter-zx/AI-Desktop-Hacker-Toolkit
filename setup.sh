#!/bin/bash
# Development setup script for AI Desktop Hacker Toolkit

set -e

echo "🚀 Setting up AI Desktop Hacker Toolkit..."

# Backend setup
echo "📦 Setting up backend..."
cd backend

# Create virtual environment if not exists
if [ ! -d "venv" ]; then
    python -m venv venv
fi

# Activate virtual environment
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

echo "✅ Backend setup complete"

# Frontend setup
echo "📦 Setting up frontend..."
cd ..

if [ -f "package.json" ]; then
    npm install
    echo "✅ Frontend dependencies installed"
fi

echo ""
echo "=================================="
echo "✅ Setup complete!"
echo "=================================="
echo ""
echo "To start development:"
echo ""
echo "Terminal 1 - Backend:"
echo "  cd backend"
echo "  source venv/bin/activate"
echo "  python main.py"
echo ""
echo "Terminal 2 - Frontend:"
echo "  npm run dev"
echo ""

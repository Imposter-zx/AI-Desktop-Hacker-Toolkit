@echo off
REM Development setup script for AI Desktop Hacker Toolkit (Windows)

echo.
echo 🚀 Setting up AI Desktop Hacker Toolkit...
echo.

REM Backend setup
echo 📦 Setting up backend...
cd backend

REM Create virtual environment if not exists
if not exist "venv" (
    python -m venv venv
)

REM Activate virtual environment
call venv\Scripts\activate.bat

REM Install dependencies
pip install -r requirements.txt

echo ✅ Backend setup complete

REM Frontend setup
echo 📦 Setting up frontend...
cd ..

if exist "package.json" (
    npm install
    echo ✅ Frontend dependencies installed
)

echo.
echo ==================================
echo ✅ Setup complete!
echo ==================================
echo.
echo To start development:
echo.
echo Terminal 1 - Backend:
echo   cd backend
echo   venv\Scripts\activate.bat
echo   python main.py
echo.
echo Terminal 2 - Frontend:
echo   npm run dev
echo.
pause

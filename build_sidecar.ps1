# Build Sidecar Script
# Requirements: pip install pyinstaller

Write-Host "--- Packaging Python Backend as Tauri Sidecar ---" -ForegroundColor Cyan

# Ensure we are in the backend directory
cd backend

# Run PyInstaller
# --onefile: bundle into single exe
# --noconsole: no terminal window
# --name backend-x86_64-pc-windows-msvc: name it according to Tauri's sidecar naming convention for Windows
pyinstaller --onefile --noconsole --name "backend-x86_64-pc-windows-msvc" main.py

# Move the resulting exe to the src-tauri/bin folder (create if it doesn't exist)
cd ..
if (!(Test-Path "src-tauri/bin")) {
    New-Item -ItemType Directory -Path "src-tauri/bin"
}

Move-Item -Path "backend/dist/backend-x86_64-pc-windows-msvc.exe" -Destination "src-tauri/bin/backend-x86_64-pc-windows-msvc.exe" -Force

Write-Host "Sidecar binary placed in src-tauri/bin/" -ForegroundColor Green
Write-Host "You can now run 'npm run tauri build' (Requires Rust installed)" -ForegroundColor Yellow

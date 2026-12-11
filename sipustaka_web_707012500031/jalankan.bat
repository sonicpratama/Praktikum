@echo off
cd /d "%~dp0"
echo === SiPustaka Web (React) ===
echo Pastikan API NestJS sudah berjalan (port 3000).
echo.
if not exist node_modules (
  echo Memasang paket, tunggu sebentar...
  call npm install
)
call npm run dev
pause

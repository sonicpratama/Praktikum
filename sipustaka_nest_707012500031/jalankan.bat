@echo off
cd /d "%~dp0"
echo === SiPustaka API (NestJS) ===
echo Pastikan MySQL di XAMPP/Laragon sudah di-Start.
echo.
if not exist node_modules (
  echo Memasang paket, tunggu sebentar...
  call npm install
)
call npm run start:dev
pause

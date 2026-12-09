@echo off
chcp 65001 >nul
title Trai Dat Xanh - Chia se qua Internet
cd /d "%~dp0"
where cloudflared >nul 2>nul
if errorlevel 1 (
  echo Chua cai cloudflared. Hay cai bang lenh: winget install --id Cloudflare.cloudflared
  pause
  exit /b 1
)
if not exist data\users.json (
  echo Chua co tai khoan nao. Hay chay start.bat, mo http://localhost:8081 tren may nay va dang ky truoc:
  echo tai khoan dau tien dang ky ngay tren may nay se la quan tri vien.
  pause
  exit /b 1
)
set TRUST_PROXY=1
start "Trai Dat Xanh - may chu" cmd /k node server.js
timeout /t 2 >nul
echo.
echo Dia chi de chia se la dong https://....trycloudflare.com hien ben duoi.
echo Dia chi nay doi moi moi lan chay lai. Dong cua so nay de ngung chia se.
echo.
cloudflared tunnel --no-autoupdate --url http://localhost:8081
pause

@echo off
chcp 65001 >nul
title donalingo - Chia se qua Internet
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

rem Chi mo may chu moi khi cong 8081 chua co ai dung
netstat -ano | findstr /r /c:":8081 .*LISTENING" >nul
if errorlevel 1 (
  set TRUST_PROXY=1
  start "donalingo - may chu" cmd /k "set TRUST_PROXY=1&& node server.js"
  timeout /t 2 >nul
) else (
  echo May chu donalingo da dang chay o cong 8081, dung lai may chu do.
  echo Neu may chu do duoc mo bang start.bat, hay dong no roi chay lai tep nay de bat che do an toan cho Internet.
)

:tunnel
echo.
echo Dia chi de chia se la dong https://....trycloudflare.com hien ben duoi.
echo Dia chi nay doi moi moi lan chay lai. Dong cua so nay de ngung chia se.
echo.
cloudflared tunnel --no-autoupdate --url http://localhost:8081
echo.
echo Duong ham da dung hoac Cloudflare tam tu choi (loi 429 = xin duong ham qua nhieu lan, can doi vai phut).
choice /c YN /t 60 /d Y /m "Tu dong thu lai sau 60 giay. Nhan Y de thu ngay, N de thoat"
if errorlevel 2 exit /b 0
goto tunnel

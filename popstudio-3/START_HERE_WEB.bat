@echo off
setlocal
title PopStudio03 Storybooks
cd /d "%~dp0"
echo.
echo   ==========================================
echo     PopStudio03 Storybooks  -  web app
echo   ==========================================
echo.
echo     1  Play the storybooks now (window)
echo     2  Play full screen (kiosk)
echo     0  Exit
echo.
set "CH="
set /p CH="  Type a number and press Enter: "
if "%CH%"=="1" goto play
if "%CH%"=="2" goto kiosk
goto end
:play
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0tools\popfold_server.ps1" -Root "%~dp0."
goto end
:kiosk
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0tools\popfold_server.ps1" -Root "%~dp0." -Kiosk
:end
endlocal

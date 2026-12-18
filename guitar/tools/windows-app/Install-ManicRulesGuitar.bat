@echo off
setlocal EnableExtensions
title ManicRulesGuitar 1.0 - Install or Run
rem ManicRulesGuitar for Windows - produced by Jack Orville Rose Jr.
rem Runs the whole app (Beta, Original, Theta 3D) on this computer only at http://127.0.0.1:8642/

set "APP=ManicRulesGuitar"
set "EXE=%~dp0ManicRulesGuitar.exe"
set "DEST=%LOCALAPPDATA%\Programs\ManicRulesGuitar"
set "URL=http://127.0.0.1:8642/"
set "DESK=%USERPROFILE%\Desktop"
set "STARTM=%APPDATA%\Microsoft\Windows\Start Menu\Programs"

echo %~dp0 | find /i "\Temp\" >nul && (
  echo.
  echo  This file is running from inside the zip.
  echo  Right-click the zip, choose "Extract All...", open the extracted folder
  echo  and double-click Install-ManicRulesGuitar.bat there.
  echo.
  pause
  exit /b 1
)
if not exist "%EXE%" (
  echo.
  echo  ManicRulesGuitar.exe was not found next to this file.
  echo  Extract the whole zip first, then run this file from the extracted folder.
  echo.
  pause
  exit /b 1
)
rem remove the "downloaded from the internet" mark so Windows does not block the exe
powershell -NoProfile -ExecutionPolicy Bypass -Command "Get-ChildItem -LiteralPath '%~dp0' | Unblock-File" >nul 2>&1

:menu
cls
echo  ==============================================================
echo    ManicRulesGuitar 1.0  -  produced by Jack Orville Rose Jr.
echo  ==============================================================
echo.
echo    1. Run now, without installing (portable)
echo    2. Install for this user (Desktop + Start menu shortcuts)
echo    3. Install, then run
echo    4. Run the installed copy
echo    5. Open the app in the browser (if it is already running)
echo    6. Open Theta (3D) in the browser (if it is already running)
echo    7. Uninstall
echo    8. Exit
echo.
if exist "%DEST%\ManicRulesGuitar.exe" (echo    Installed in: %DEST%) else (echo    Not installed yet.)
echo.
choice /c 12345678 /n /m "  Choose 1-8: "
set "C=%errorlevel%"
if "%C%"=="1" goto run
if "%C%"=="2" goto install
if "%C%"=="3" goto installrun
if "%C%"=="4" goto runinst
if "%C%"=="5" goto openapp
if "%C%"=="6" goto opentheta
if "%C%"=="7" goto uninstall
goto end

:run
start "" "%EXE%"
call :done "Started. Your browser opens at %URL%  -  click OK in the small ManicRulesGuitar window to stop it."
goto menu

:install
call :doinstall || goto menu
call :done "Installed. Use the ManicRulesGuitar shortcut on the Desktop or in the Start menu."
goto menu

:installrun
call :doinstall || goto menu
start "" "%DEST%\ManicRulesGuitar.exe"
call :done "Installed and started. Your browser opens at %URL%"
goto menu

:runinst
if not exist "%DEST%\ManicRulesGuitar.exe" (call :done "Not installed yet - choose 2 first." & goto menu)
start "" "%DEST%\ManicRulesGuitar.exe"
call :done "Started. Your browser opens at %URL%"
goto menu

:openapp
start "" "%URL%"
goto menu

:opentheta
start "" "%URL%theta/"
goto menu

:uninstall
taskkill /im ManicRulesGuitar.exe /f >nul 2>&1
if exist "%DEST%" rmdir /s /q "%DEST%"
del /q "%DESK%\ManicRulesGuitar.lnk" "%DESK%\ManicRulesGuitar Theta 3D.lnk" >nul 2>&1
if exist "%STARTM%\ManicRulesGuitar" rmdir /s /q "%STARTM%\ManicRulesGuitar"
call :done "Uninstalled. Settings saved in your browser are kept (clear the site data in the browser to remove them)."
goto menu

:doinstall
taskkill /im ManicRulesGuitar.exe /f >nul 2>&1
if not exist "%DEST%" mkdir "%DEST%" || (call :done "Could not create %DEST%" & exit /b 1)
copy /y "%EXE%" "%DEST%\ManicRulesGuitar.exe" >nul || (call :done "Could not copy the exe to %DEST%" & exit /b 1)
copy /y "%~dp0README.txt" "%DEST%\README.txt" >nul 2>&1
copy /y "%~f0" "%DEST%\Install-ManicRulesGuitar.bat" >nul 2>&1
if not exist "%STARTM%\ManicRulesGuitar" mkdir "%STARTM%\ManicRulesGuitar"
powershell -NoProfile -ExecutionPolicy Bypass -Command ^
 "$w=New-Object -ComObject WScript.Shell;" ^
 "foreach($p in @('%DESK%\ManicRulesGuitar.lnk','%STARTM%\ManicRulesGuitar\ManicRulesGuitar.lnk')){$s=$w.CreateShortcut($p);$s.TargetPath='%DEST%\ManicRulesGuitar.exe';$s.WorkingDirectory='%DEST%';$s.Description='ManicRulesGuitar - guitar fretboard app';$s.Save()};" ^
 "$s=$w.CreateShortcut('%STARTM%\ManicRulesGuitar\Uninstall ManicRulesGuitar.lnk');$s.TargetPath='%DEST%\Install-ManicRulesGuitar.bat';$s.WorkingDirectory='%DEST%';$s.Save()" >nul 2>&1
if not exist "%DESK%\ManicRulesGuitar.lnk" echo  (Shortcuts could not be created - run %DEST%\ManicRulesGuitar.exe directly.)
exit /b 0

:done
echo.
echo  %~1
echo.
pause
exit /b 0

:end
endlocal

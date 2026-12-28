@echo off
setlocal
cd /d "%~dp0"
echo Ratna's Kindergarten - Littleo CSS localisation
echo.
node --version >nul 2>&1
if errorlevel 1 (
  echo Node.js is not installed or is not available in PATH.
  echo Please install Node.js 20 or newer, then run this file again.
  pause
  exit /b 1
)
node tools\localize-littleo-css.mjs
if errorlevel 1 (
  echo.
  echo The CSS localizer reported an error. Review the terminal output.
  pause
  exit /b 1
)
echo.
echo CSS download finished. Check LITTLEO-CSS-DOWNLOAD-RESULTS.txt before sharing the project.
pause

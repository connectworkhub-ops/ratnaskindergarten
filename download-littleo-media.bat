@echo off
cd /d "%~dp0"
node tools\localize-littleo-media.mjs
echo.
if errorlevel 1 (echo Some files failed. Review LITTLEO-MEDIA-DOWNLOAD-RESULTS.txt) else (echo All referenced media files were downloaded and local references updated.)
pause

@echo off
title Upload latest website changes to GitHub
cd /d "%~dp0"
echo Uploading latest website changes to GitHub...
echo.
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0fix-github-login-and-push.ps1"
echo.
pause

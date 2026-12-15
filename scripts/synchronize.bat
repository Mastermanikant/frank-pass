@echo off
cd /d "D:\Projects\07_frankpass.com\01_Website_SourceCode"
echo ====================================================
echo   Running FrankPass Single Source of Truth Sync...
echo ====================================================
node scripts/sync-config.js
if %errorlevel% neq 0 (
  echo [ERROR] Synchronization failed!
  pause
  exit /b %errorlevel%
)
echo.
echo [SUCCESS] Synchronization complete!
pause

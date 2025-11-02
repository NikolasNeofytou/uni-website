@echo off
echo ========================================
echo   ECE University Website - Fresh Start
echo ========================================
echo.

echo Killing any existing Node.js processes...
taskkill /F /IM node.exe 2>nul
taskkill /F /IM npm.exe 2>nul
taskkill /F /IM npx.exe 2>nul

echo Waiting for processes to terminate...
timeout /t 2 >nul

echo.
echo Cleaning up ports (3000-3010)...
for /L %%i in (3000,1,3010) do (
    for /f "tokens=5" %%a in ('netstat -ano ^| findstr :%%i') do (
        taskkill /F /PID %%a 2>nul
    )
)

echo.
echo Starting development server...
echo ========================================
npm run dev
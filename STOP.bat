@echo off
chcp 65001 > nul
echo.
echo ═══════════════════════════════════════════════════════════
echo      🛑 עוצר את כל הרכיבים של Outlook Draft Opener
echo ═══════════════════════════════════════════════════════════
echo.

REM Kill node processes
echo 🔴 עוצר Backend Server...
taskkill /F /IM node.exe >nul 2>nul
if %errorlevel% equ 0 (
    echo ✅ Backend Server נעצר
) else (
    echo ℹ️  Backend Server לא רץ
)

REM Kill dotnet processes (OutlookDesktopApp)
echo 🔴 עוצר Desktop App...
taskkill /F /FI "WINDOWTITLE eq Desktop App*" >nul 2>nul
if %errorlevel% equ 0 (
    echo ✅ Desktop App נעצר
) else (
    echo ℹ️  Desktop App לא רץ
)

echo.
echo ═══════════════════════════════════════════════════════════
echo ✅ כל הרכיבים נעצרו
echo ═══════════════════════════════════════════════════════════
echo.
pause

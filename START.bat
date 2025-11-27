@echo off
chcp 65001 > nul
color 0A
echo.
echo ═══════════════════════════════════════════════════════════
echo      📧 Outlook Draft Opener - הפעלה אוטומטית
echo ═══════════════════════════════════════════════════════════
echo.
echo מערכת זו תפעיל את כל הרכיבים הנדרשים:
echo   1️⃣  Backend Server (Node.js)
echo   2️⃣  Desktop App (C# .NET)
echo   3️⃣  Frontend (React)
echo.
echo ═══════════════════════════════════════════════════════════
echo.

REM Get the directory where the batch file is located
set "BASE_DIR=%~dp0"
cd /d "%BASE_DIR%"

echo 🔍 בודק דרישות מקדימות...
echo.

REM Check Node.js
where node >nul 2>nul
if %errorlevel% neq 0 (
    echo ❌ Node.js לא מותקן!
    echo    הורד והתקן מ: https://nodejs.org/
    pause
    exit /b 1
)
echo ✅ Node.js מותקן

REM Check .NET
where dotnet >nul 2>nul
if %errorlevel% neq 0 (
    echo ❌ .NET SDK לא מותקן!
    echo    הורד והתקן מ: https://dotnet.microsoft.com/download
    pause
    exit /b 1
)
echo ✅ .NET SDK מותקן

echo.
echo ═══════════════════════════════════════════════════════════
echo 📦 מתקין תלויות...
echo ═══════════════════════════════════════════════════════════
echo.

REM Install Backend dependencies
echo [1/2] מתקין תלויות Backend...
cd "%BASE_DIR%backend"
if not exist "node_modules" (
    call npm install
    if %errorlevel% neq 0 (
        echo ❌ שגיאה בהתקנת תלויות Backend
        pause
        exit /b 1
    )
)
echo ✅ Backend מוכן

REM Install Frontend dependencies
echo [2/2] מתקין תלויות Frontend...
cd "%BASE_DIR%frontend"
if not exist "node_modules" (
    call npm install
    if %errorlevel% neq 0 (
        echo ❌ שגיאה בהתקנת תלויות Frontend
        pause
        exit /b 1
    )
)
echo ✅ Frontend מוכן

REM Build Desktop App
echo [3/3] בונה Desktop App...
cd "%BASE_DIR%OutlookDesktopApp"
call dotnet build --configuration Release >nul 2>nul
if %errorlevel% neq 0 (
    echo ⚠️  בניית Desktop App נכשלה, ננסה להריץ בכל זאת...
) else (
    echo ✅ Desktop App נבנה בהצלחה
)

echo.
echo ═══════════════════════════════════════════════════════════
echo 🚀 מפעיל את המערכת...
echo ═══════════════════════════════════════════════════════════
echo.
echo ⚠️  שלושה חלונות יפתחו:
echo    1. Backend Server
echo    2. Desktop App
echo    3. Frontend (בדפדפן)
echo.
echo 💡 אל תסגור את החלונות - המערכת צריכה שכולם יהיו פעילים!
echo.
pause

REM Start Backend in new window
echo 🟢 מפעיל Backend Server...
start "Backend Server" cmd /k "cd /d "%BASE_DIR%backend" && npm start"
timeout /t 3 /nobreak >nul

REM Start Desktop App in new window
echo 🟢 מפעיל Desktop App...
start "Desktop App" cmd /k "cd /d "%BASE_DIR%OutlookDesktopApp" && dotnet run"
timeout /t 3 /nobreak >nul

REM Start Frontend in new window
echo 🟢 מפעיל Frontend...
start "Frontend" cmd /k "cd /d "%BASE_DIR%frontend" && npm start"

echo.
echo ═══════════════════════════════════════════════════════════
echo ✅ המערכת הופעלה בהצלחה!
echo ═══════════════════════════════════════════════════════════
echo.
echo 📌 הדפדפן אמור להיפתח אוטומטית ב: http://localhost:3000
echo.
echo 📋 מה עכשיו?
echo    1. מלא את הטופס באפליקציית ה-Web
echo    2. לחץ "שלח ופתח טיוטות ב-Outlook"
echo    3. צפה בלוגים בחלון Desktop App
echo    4. הטיוטות ייפתחו ב-Outlook!
echo.
echo ⚠️  לעצירת המערכת: סגור את 3 החלונות שנפתחו
echo.
echo ═══════════════════════════════════════════════════════════
pause

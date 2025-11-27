# 🚀 מדריך הפעלה מהירה

## שלב 1: הכנת הסביבה

### התקן Node.js
הורד והתקן מ: https://nodejs.org/ (גרסה 16 ומעלה)

### התקן .NET SDK
הורד והתקן מ: https://dotnet.microsoft.com/download (גרסה 8.0)

### וודא שיש לך Outlook מותקן
Microsoft Outlook 2016/2019/365

## שלב 2: הרצת Backend

פתח PowerShell והרץ:

```powershell
cd "c:\Users\user1\Desktop\אליששש\תכנות\פרקטיקוד\OutlookDraftOpener\backend"
npm install
npm start
```

**תראה:**
```
🚀 Backend server running on http://localhost:5000
📁 Uploads directory: ...
```

**השאר את החלון הזה פתוח!**

## שלב 3: הרצת Desktop App

פתח חלון PowerShell **חדש** והרץ:

```powershell
cd "c:\Users\user1\Desktop\אליששש\תכנות\פרקטיקוד\OutlookDraftOpener\OutlookDesktopApp"
dotnet restore
dotnet build
dotnet run
```

**תראה:**
```
╔═══════════════════════════════════════════════════════╗
║     📧 Outlook Draft Opener - Desktop App           ║
║     מאזין לבקשות מאפליקציית ה-Web...                 ║
╚═══════════════════════════════════════════════════════╝
✅ Outlook זוהה במערכת
```

**השאר את החלון הזה פתוח!**

## שלב 4: הרצת Frontend

פתח חלון PowerShell **חדש** שלישי והרץ:

```powershell
cd "c:\Users\user1\Desktop\אליששש\תכנות\פרקטיקוד\OutlookDraftOpener\frontend"
npm install
npm start
```

הדפדפן ייפתח אוטומטית ב: http://localhost:3000

## שלב 5: שימוש במערכת

1. מלא את הטופס באפליקציית ה-Web:
   - נושא המייל
   - כתובות נמענים (מופרדות בפסיק)
   - גוף ההודעה
   - העלה קובץ (אופציונלי)

2. לחץ "שלח ופתח טיוטות ב-Outlook"

3. צפה בלוגים בחלון Desktop App - תראה את העיבוד

4. Outlook ייפתח עם הטיוטות!

## 🎯 מה אמור לקרות?

```
[Web App] → משתמש ממלא טופס ולוחץ שלח
    ↓
[Backend] → קולט את הבקשה ושומר זמנית
    ↓
[Desktop App] → מזהה בקשה חדשה
    ↓
[Desktop App] → מוריד נתונים וקובץ
    ↓
[Outlook] → נפתח עם טיוטות מייל מוכנות!
```

## ❓ פתרון בעיות

### Backend לא עולה
- וודא ש-Node.js מותקן: `node --version`
- וודא שפורט 5000 פנוי

### Desktop App מדווח ש-Outlook לא נמצא
- וודא ש-Outlook מותקן במחשב
- נסה לפתוח את Outlook ידנית

### Frontend לא עולה
- מחק את תיקיית `node_modules` והרץ `npm install` שוב
- וודא שפורט 3000 פנוי

### הטיוטות לא נפתחות
- וודא שכל 3 החלונות פתוחים ורצים
- בדוק את הלוגים בחלון Desktop App
- וודא שאין חומת אש חוסמת

## 🎉 בהצלחה!

אם הכל עבד - אתה אמור לראות טיוטות מייל נפתחות אוטומטית ב-Outlook!

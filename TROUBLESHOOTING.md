# 🔧 מדריך פתרון בעיות (Troubleshooting)

מדריך מקיף לפתרון בעיות נפוצות במערכת.

---

## 📋 תוכן עניינים

1. [בעיות התקנה](#בעיות-התקנה)
2. [בעיות Backend](#בעיות-backend)
3. [בעיות Frontend](#בעיות-frontend)
4. [בעיות Desktop App](#בעיות-desktop-app)
5. [בעיות Outlook](#בעיות-outlook)
6. [בעיות קבצים](#בעיות-קבצים)
7. [בעיות רשת](#בעיות-רשת)
8. [שגיאות נפוצות](#שגיאות-נפוצות)

---

## 🔨 בעיות התקנה

### ❌ "node is not recognized as an internal or external command"

**סיבה:** Node.js לא מותקן או לא ב-PATH

**פתרון:**
1. הורד והתקן Node.js מ: https://nodejs.org/
2. בחר את האופציה "Add to PATH" בהתקנה
3. אחרי התקנה, פתח PowerShell **חדש**
4. בדוק: `node --version`

```powershell
# אם זה לא עובד, הוסף ידנית ל-PATH:
$env:PATH += ";C:\Program Files\nodejs\"
```

---

### ❌ "dotnet is not recognized"

**סיבה:** .NET SDK לא מותקן

**פתרון:**
1. הורד מ: https://dotnet.microsoft.com/download
2. התקן .NET 8.0 SDK (לא רק Runtime!)
3. פתח PowerShell חדש
4. בדוק: `dotnet --version`

---

### ❌ "npm install" נכשל

**שגיאה:**
```
npm ERR! code EACCES
npm ERR! syscall access
```

**פתרון 1 - הרצה כ-Administrator:**
```powershell
# לחץ ימני על PowerShell → Run as Administrator
cd "path\to\backend"
npm install
```

**פתרון 2 - נקה cache:**
```powershell
npm cache clean --force
rm -r node_modules
rm package-lock.json
npm install
```

**פתרון 3 - גרסת Node ישנה:**
```powershell
# עדכן Node.js לגרסה אחרונה
node --version  # בדוק שזה 16+
```

---

## 🖥️ בעיות Backend

### ❌ Backend לא מתחיל - "Port 5000 is already in use"

**סיבה:** פורט 5000 תפוס על ידי תהליך אחר

**פתרון 1 - הרוג תהליך קיים:**
```powershell
# מצא את התהליך
netstat -ano | findstr :5000

# הרוג (החלף PID במספר שקיבלת)
taskkill /PID <PID> /F
```

**פתרון 2 - שנה פורט:**

ערוך `backend/server.js`:
```javascript
const PORT = 5001; // שנה מ-5000 ל-5001
```

ערוך `frontend/src/App.js`:
```javascript
const API_URL = 'http://localhost:5001/api';
```

ערוך `OutlookDesktopApp/Program.cs`:
```csharp
private static readonly string API_URL = "http://localhost:5001/api";
```

---

### ❌ "Cannot find module 'express'"

**סיבה:** תלויות לא הותקנו

**פתרון:**
```powershell
cd backend
npm install
```

---

### ❌ Backend רץ אבל לא מגיב לבקשות

**בדיקה:**
```powershell
# בדוק ש-Backend רץ
curl http://localhost:5000/health
```

**אמור להחזיר:**
```json
{"status":"OK","message":"Server is running"}
```

**אם לא עובד:**
1. בדוק שאין חומת אש חוסמת
2. בדוק שלא רצים 2 Backends בו-זמנית
3. הסתכל בלוגים של Backend

---

## 🌐 בעיות Frontend

### ❌ Frontend לא עולה - "Port 3000 is already in use"

**פתרון:**
```powershell
# הרוג תהליך קיים
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# או שנה פורט
$env:PORT=3001
npm start
```

---

### ❌ "Failed to compile" - Syntax errors

**שגיאה:**
```
Failed to compile.

./src/App.js
  Line 42:  Parsing error: Unexpected token
```

**פתרון:**
1. בדוק שסגרת את כל ה-JSX tags
2. בדוק שאין תווים מיוחדים בקוד
3. נסה למחוק `node_modules` ולהתקין מחדש:

```powershell
cd frontend
rm -r node_modules
rm package-lock.json
npm install
```

---

### ❌ CORS Error בקונסולה

**שגיאה בדפדפן:**
```
Access to XMLHttpRequest at 'http://localhost:5000/api/submit-draft' 
from origin 'http://localhost:3000' has been blocked by CORS policy
```

**סיבה:** Backend לא מאפשר בקשות מ-Frontend

**פתרון:**

וודא שב-`backend/server.js` יש:
```javascript
const cors = require('cors');
app.use(cors()); // חובה!
```

---

### ❌ קובץ לא מועלה

**בעיה:** לוחצים "שלח" אבל הקובץ לא מגיע ל-Backend

**פתרון:**

1. בדוק שה-form עם `encType`:
```javascript
// לא צריך - אנחנו משתמשים ב-FormData
// אבל אם יש <form>, צריך:
<form encType="multipart/form-data">
```

2. בדוק שהקובץ לא גדול מדי (>10MB)

3. בדוק בקונסולה שהקובץ נשלח:
```javascript
console.log('File:', file);
// צריך להראות: File object with size, name, type
```

---

## 💻 בעיות Desktop App

### ❌ "Outlook לא מותקן במחשב זה"

**שגיאה בקונסולה:**
```
❌ שגיאה: Outlook לא מותקן במחשב זה!
```

**פתרון:**

1. וודא ש-Outlook מותקן:
   - פתח תפריט Start
   - חפש "Outlook"
   - נסה לפתוח אותו

2. אם Outlook מותקן אבל לא מזוהה:
   ```powershell
   # נסה לרשום מחדש את Outlook COM
   # (הרץ כ-Administrator)
   cd "C:\Program Files\Microsoft Office\root\Office16"
   .\outlook.exe /regserver
   ```

3. וודא שיש לך **Desktop Outlook**, לא רק Outlook Web

---

### ❌ Desktop App לא מזהה בקשות חדשות

**תסמינים:**
- Desktop App רץ
- Frontend שלח בקשה
- Desktop App לא מגיב

**בדיקות:**

1. **בדוק שה-Backend רץ:**
   ```powershell
   curl http://localhost:5000/api/pending-requests
   ```

2. **בדוק את הלוגים ב-Desktop App:**
   - צריך להראות "⏰ Polling..." כל 2 שניות
   - אם יש שגיאה - היא תופיע שם

3. **בדוק את הלוגים ב-Backend:**
   - צריך להראות `GET /api/pending-requests`

**פתרון נפוץ:**
```powershell
# עצור והפעל מחדש את Desktop App
# Ctrl+C בחלון
# ואז:
cd OutlookDesktopApp
dotnet run
```

---

### ❌ "Failed to process request"

**שגיאה:**
```
⚠️  שגיאה בעיבוד הבקשה: Object reference not set to an instance
```

**גורמים אפשריים:**

1. **Outlook לא פתוח או לא מגיב**
   - נסה לפתוח Outlook ידנית קודם
   - סגור Outlook ופתח מחדש

2. **קובץ לא נמצא**
   - הקובץ נמחק מה-Backend
   - הורד הקובץ שוב

3. **הרשאות חסרות**
   - הרץ Desktop App כ-Administrator

---

## 📧 בעיות Outlook

### ❌ Outlook נפתח אבל אין טיוטות

**סיבות אפשריות:**

1. **הטיוטות ב-Drafts folder:**
   - פתח Outlook
   - לך ל-Drafts (טיוטות)
   - הטיוטות שם!

2. **Outlook ביקש אישור:**
   - לפעמים Outlook שואל אם לאשר גישה
   - לחץ "Allow" או "אפשר"

3. **חשבון מייל לא מוגדר:**
   - Desktop App יוצר טיוטות אבל צריך חשבון מוגדר
   - הגדר חשבון מייל ב-Outlook

---

### ❌ קובץ לא מצורף לטיוטה

**בדיקה:**
```csharp
// ב-Program.cs, הוסף לוג:
Console.WriteLine($"Attachment path: {attachmentPath}");
Console.WriteLine($"File exists: {File.Exists(attachmentPath)}");
```

**פתרונות:**

1. **הקובץ נמחק מוקדם מדי:**
   - שנה את זמן ה-cleanup ב-`server.js` ל-10 דקות

2. **נתיב שגוי:**
   - וודא שהנתיב מלא ונכון
   - בדוק שאין תווים מיוחדים בשם הקובץ

3. **גודל קובץ:**
   - Outlook עשוי לדחות קבצים גדולים מדי
   - נסה עם קובץ קטן יותר

---

## 📂 בעיות קבצים

### ❌ "File too large"

**שגיאה:**
```
❌ שגיאה: File size exceeds 10MB limit
```

**פתרון:**

**אופציה 1 - הגדל את הגבול:**

ב-`backend/server.js`:
```javascript
const upload = multer({ 
  storage: storage,
  limits: { fileSize: 20 * 1024 * 1024 } // 20MB
});
```

**אופציה 2 - דחוס את הקובץ:**
- השתמש ב-PDF Compressor
- או ZIP את הקובץ

---

### ❌ "Invalid file type"

**בעיה:** הקובץ נדחה

**פתרון:**

הוסף את סוג הקובץ לרשימה המותרת:

ב-`frontend/src/App.js`:
```javascript
<input
  type="file"
  accept=".pdf,.doc,.docx,.txt,.zip" // הוסף סוגים
/>
```

אפשר גם להוסיף ולידציה ב-Backend.

---

### ❌ קבצים לא נמחקים

**בעיה:** התיקייה `uploads/` מתמלאת

**בדיקה:**
```powershell
cd backend\uploads
ls
```

**פתרון ידני:**
```powershell
# מחק הכל
rm *

# או השאר את .gitkeep
rm * -Exclude .gitkeep
```

**תיקון אוטומטי:**

ודא שב-`server.js` יש cleanup:
```javascript
setTimeout(() => {
  if (data.attachment && fs.existsSync(data.attachment.path)) {
    fs.unlinkSync(data.attachment.path); // זה צריך למחוק
  }
}, 5 * 60 * 1000);
```

---

## 🌐 בעיות רשת

### ❌ "Network Error" / "ERR_CONNECTION_REFUSED"

**בדיקות:**

1. **Backend רץ?**
   ```powershell
   curl http://localhost:5000/health
   ```

2. **פורט נכון?**
   - Frontend: `http://localhost:5000`
   - לא `http://127.0.0.1:5000` (אמנם זהה, אבל יכול להיות CORS issue)

3. **Firewall חוסם?**
   ```powershell
   # הוסף חריגה ל-Firewall (Administrator)
   New-NetFirewallRule -DisplayName "Node Backend" -Direction Inbound -LocalPort 5000 -Protocol TCP -Action Allow
   ```

---

### ❌ בקשות איטיות מדי

**תסמינים:**
- לוקח הרבה זמן להעלות קובץ
- הטיוטות לא נפתחות מהר

**פתרונות:**

1. **קובץ גדול:**
   - דחוס את הקובץ
   - הגדל timeout ב-Frontend

2. **אנטי-וירוס סורק:**
   - הוסף את התיקייה `uploads/` ל-exclusions

3. **Polling מהיר מדי:**
   - שנה interval ב-Desktop App ל-5 שניות

---

## ⚠️ שגיאות נפוצות

### 1. "Cannot read property 'map' of undefined"

**מיקום:** Frontend

**סיבה:** הנתונים מה-Backend לא הגיעו כמצופה

**פתרון:**
```javascript
// במקום:
recipients.map(...)

// השתמש ב:
recipients?.map(...) || []
// או
{recipients && recipients.map(...)}
```

---

### 2. "COM object has been separated from its underlying RCW"

**מיקום:** Desktop App

**סיבה:** COM object שוחרר מוקדם מדי

**פתרון:**

ב-`Program.cs`:
```csharp
// אל תשחרר את Outlook App מוקדם מדי
// שמור reference עד שסיימת
```

---

### 3. "The RPC server is unavailable"

**מיקום:** Desktop App → Outlook

**סיבה:** Outlook לא רץ או לא מגיב

**פתרון:**
1. פתח Outlook ידנית
2. המתן שהוא יטען במלואו
3. נסה שוב

---

### 4. "Maximum call stack size exceeded"

**מיקום:** Frontend/Backend

**סיבה:** לולאה אינסופית

**פתרון:**
- בדוק שאין recursion אינסופי
- בדוק useEffect dependencies ב-React

---

## 🔍 כלי Debugging

### Backend Debugging

```javascript
// הוסף לוגים ב-server.js
console.log('📥 Request received:', req.body);
console.log('📁 File info:', req.file);
console.log('💾 Stored requests:', pendingRequests.size);
```

### Frontend Debugging

```javascript
// בקונסולה של הדפדפן (F12)
console.log('Form data:', formData);
console.log('File:', file);
console.log('Response:', response.data);
```

### Desktop App Debugging

```csharp
// הוסף לוגים ב-Program.cs
Console.WriteLine($"Debug: {JsonConvert.SerializeObject(request)}");
```

---

## 📞 קבלת עזרה

אם שום דבר לא עוזר:

1. **אסוף מידע:**
   - גרסת Windows
   - גרסת Node.js (`node --version`)
   - גרסת .NET (`dotnet --version`)
   - גרסת Outlook
   - השגיאה המלאה (screenshot)
   - הלוגים מכל 3 החלונות

2. **נסה Reset מלא:**
   ```powershell
   # עצור הכל
   .\STOP.bat
   
   # נקה
   cd backend
   rm -r node_modules, uploads\*
   
   cd ..\frontend
   rm -r node_modules, build
   
   cd ..\OutlookDesktopApp
   dotnet clean
   
   # התקן מחדש
   cd ..
   .\START.bat
   ```

3. **חפש בתיעוד:**
   - `FAQ.md`
   - `README.md`
   - `TECHNICAL_EXPLANATION.md`

---

## ✅ Checklist לפני פנייה לתמיכה

- [ ] קראתי את הFAQ
- [ ] בדקתי שכל התלויות מותקנות
- [ ] נסיתי להפעיל מחדש
- [ ] בדקתי את הלוגים
- [ ] ניסיתי reset מלא
- [ ] יש לי את כל המידע (גרסאות, שגיאות וכו')

---

**זכור:** רוב הבעיות נפתרות על ידי:
1. ✅ הפעלה מחדש
2. ✅ npm install מחדש
3. ✅ בדיקת הלוגים

**בהצלחה!** 🚀

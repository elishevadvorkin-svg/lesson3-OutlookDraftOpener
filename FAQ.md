# ❓ שאלות נפוצות (FAQ)

## 🔧 התקנה והפעלה

### ❓ האם אני צריך להתקין משהו?

**כן**, אתה צריך:
1. **Node.js** - להרצת Backend ו-Frontend
2. **.NET SDK 8.0** - להרצת Desktop App
3. **Microsoft Outlook** - ליצירת הטיוטות

### ❓ איך אני מפעיל את המערכת?

**דרך קלה:**
לחץ פעמיים על הקובץ `START.bat` - הכל יקרה אוטומטית!

**דרך ידנית:**
ראה את הקובץ `QUICKSTART.md` להוראות מפורטות.

### ❓ למה צריך לפתוח 3 חלונות?

כל חלון מריץ רכיב אחר:
- **חלון 1** - Backend Server (Node.js)
- **חלון 2** - Desktop App (C#)
- **חלון 3** - Frontend (React)

כולם חייבים לרוץ במקביל כדי שהמערכת תעבוד.

---

## 🎯 שימוש

### ❓ איך אני יוצר טיוטות למספר אנשים?

הפרד את כתובות המייל בפסיק:
```
hr@company1.com, manager@company2.com, recruiter@company3.com
```

**תוצאה:** 3 טיוטות נפרדות - אחת לכל נמען.

### ❓ האם אני חייב לצרף קובץ?

**לא!** הקובץ הוא אופציונלי. אפשר לשלוח רק טקסט ללא קובץ.

### ❓ איזה סוגי קבצים נתמכים?

כרגע המערכת מאפשרת:
- **PDF** (.pdf)
- **Word** (.doc, .docx)

אבל אפשר בקלות להוסיף עוד - ערוך את `App.js` בשורה:
```javascript
accept=".pdf,.doc,.docx"
```

### ❓ מה הגודל המקסימלי של קובץ?

**10MB** - מוגדר ב-`server.js`:
```javascript
limits: { fileSize: 10 * 1024 * 1024 }
```

---

## 🐛 פתרון בעיות

### ❌ שגיאה: "Cannot find module"

**פתרון:**
```powershell
cd backend
npm install

cd ../frontend
npm install
```

### ❌ שגיאה: "Port 5000 is already in use"

**פתרון:**
פורט 5000 תפוס. עצור תהליכים אחרים או שנה את הפורט:

ב-`backend/server.js`:
```javascript
const PORT = 5001; // שנה ל-5001
```

וב-`frontend/src/App.js`:
```javascript
const API_URL = 'http://localhost:5001/api';
```

וב-`OutlookDesktopApp/Program.cs`:
```csharp
private static readonly string API_URL = "http://localhost:5001/api";
```

### ❌ שגיאה: "Outlook לא מותקן"

**פתרון:**
1. ודא ש-Outlook מותקן במחשב
2. נסה לפתוח Outlook ידנית
3. אם יש Outlook 365, וודא שהוא מופעל

### ❌ הטיוטות לא נפתחות

**בדוק:**
1. ✅ כל 3 החלונות פועלים ללא שגיאות
2. ✅ Desktop App מציג "✅ Outlook זוהה במערכת"
3. ✅ בדוק את הלוגים בחלון Desktop App - יש שם מידע מפורט
4. ✅ נסה לפתוח Outlook ידנית קודם

### ❌ "CORS Error" בקונסולה של הדפדפן

**פתרון:**
זה לא אמור לקרות אם Backend רץ על localhost:5000.

אם זה קורה, וודא שה-Backend רץ וניתן לגשת אליו:
```
http://localhost:5000/health
```

אמור להחזיר:
```json
{"status":"OK","message":"Server is running"}
```

### ❌ הקובץ לא מצורף לטיוטה

**בדוק:**
1. גודל הקובץ (מקסימום 10MB)
2. הלוגים ב-Desktop App - יש הודעה על הורדת הקובץ?
3. וודא שהקובץ קיים בתיקיית `backend/uploads/`

---

## 🔐 אבטחה

### ❓ האם זה בטוח?

**כן**, לשימוש מקומי:
- הכל רץ על localhost
- אין חשיפה לאינטרנט
- קבצים נמחקים אוטומטית

**לא**, להפעלה באינטרנט ללא הגנות!

### ❓ מה קורה לקבצים שאני מעלה?

1. נשמרים זמנית ב-`backend/uploads/`
2. Desktop App מוריד אותם
3. נמחקים אוטומטית תוך 5 דקות
4. הקובץ המקורי שלך לא נוגעים - הוא נשאר במחשב שלך

### ❓ האם מישהו אחר יכול לראות את המיילים שלי?

**לא!** כל עוד הכל רץ על localhost במחשב שלך - רק אתה יכול לגשת.

---

## 🚀 פיצ'רים מתקדמים

### ❓ איך אני יכול לשלוח את המיילים אוטומטית?

**לא מומלץ!** המטרה היא שתבדוק את הטיוטות לפני שליחה.

אבל אם בכל זאת רוצה, ב-`Program.cs` שנה:
```csharp
mailItem.Display(false); // פותח טיוטה
```
ל:
```csharp
mailItem.Send(); // שולח מיד!
```

⚠️ **סכנה:** לא תוכל לבדוק לפני שליחה!

### ❓ איך אני מוסיף תמיכה ב-HTML בגוף ההודעה?

ב-`Program.cs`, שנה:
```csharp
mailItem.Body = body; // טקסט רגיל
```
ל:
```csharp
mailItem.HTMLBody = body; // HTML
```

ובצד ה-Frontend, תצטרך עורך HTML (כמו TinyMCE או Quill).

### ❓ איך אני יכול לשמור תבניות?

תצטרך להוסיף:
1. Database (MongoDB/PostgreSQL)
2. API Endpoint לשמירת תבניות
3. UI להצגת תבניות

זה מחוץ לתחום הפרויקט הבסיסי, אבל אפשרי לחלוטין!

### ❓ האם זה יעבוד עם Gmail/Thunderbird?

**לא** - הקוד כתוב ספציפית ל-Outlook.

אבל אפשר להתאים:
- **Gmail:** צריך להשתמש ב-Gmail API (דורש אימות OAuth)
- **Thunderbird:** אפשר להשתמש ב-Mailto או MAPI

---

## 💻 פיתוח

### ❓ איך אני עורך את הקוד?

1. פתח את התיקייה ב-VS Code
2. ערוך את הקבצים
3. שמור
4. הרכיבים יתרעננו אוטומטית (Frontend ו-Backend)
5. Desktop App צריך build מחדש: `dotnet build`

### ❓ איך אני מוסיף שדות נוספים לטופס?

1. **Frontend** - הוסף שדה ב-`App.js`
2. **Backend** - הוסף שדה ב-`server.js`
3. **Desktop App** - הוסף property ב-`Program.cs`

דוגמה: להוסיף שדה "CC":

**Frontend (App.js):**
```javascript
const [formData, setFormData] = useState({
  subject: '',
  recipients: '',
  cc: '', // חדש!
  body: ''
});
```

**Backend (server.js):**
```javascript
const { subject, recipients, cc, body } = req.body;
```

**Desktop App (Program.cs):**
```csharp
mailItem.CC = request.CC;
```

### ❓ איך אני מפרסם את זה כ-Production?

זה מחוץ לתחום הפרויקט, אבל בקצרה:

1. **Frontend:** `npm run build` - יוצר build מיועד
2. **Backend:** העבר לשרת אמיתי עם Database
3. **Desktop App:** ארוז כ-EXE עם installer
4. הוסף Authentication, HTTPS, Security

---

## 📞 תמיכה

### ❓ איפה אני מוצא עזרה?

1. קרא את `README.md`
2. קרא את `TECHNICAL_EXPLANATION.md`
3. בדוק את הלוגים בכל 3 החלונות
4. חפש שגיאות ספציפיות ב-Google

### ❓ איך אני מדווח על באג?

1. צלם screenshot של השגיאה
2. העתק את הלוגים מ-Console
3. תאר את הצעדים לשחזור הבעיה
4. פתח Issue ב-GitHub (אם זה פרויקט GitHub)

---

## 🎓 למידה

### ❓ איזה טכנולוגיות משתמשות כאן?

- **Frontend:** React, Axios, CSS
- **Backend:** Node.js, Express, Multer
- **Desktop:** C#, .NET, COM Interop
- **API Communication:** REST, HTTP Polling

### ❓ איפה אני יכול ללמוד עוד?

- **React:** https://react.dev/
- **Node.js:** https://nodejs.org/en/docs/
- **Express:** https://expressjs.com/
- **C# & .NET:** https://learn.microsoft.com/dotnet/
- **Outlook API:** https://learn.microsoft.com/office/vba/api/overview/outlook

---

האם יש עוד שאלות? הוסף אותן לקובץ הזה! 🚀

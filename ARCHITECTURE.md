# 📊 ארכיטקטורה - דיאגרמה ויזואלית

## תרשים זרימה מלא

```
┌─────────────────────────────────────────────────────────────────┐
│                    👤 USER - המשתמש                             │
│                                                                  │
│  1️⃣  ממלא טופס באפליקציית Web:                                 │
│      • נושא המייל                                               │
│      • כתובות נמענים (מופרדות בפסיק)                           │
│      • גוף ההודעה                                               │
│      • מעלה קובץ קורות חיים (PDF/DOC)                          │
│      • לוחץ "שלח ופתח טיוטות"                                  │
└──────────────────────────┬──────────────────────────────────────┘
                           │
                           ▼
┌─────────────────────────────────────────────────────────────────┐
│              🌐 FRONTEND - React Application                     │
│              http://localhost:3000                               │
│                                                                  │
│  📂 Components:                                                  │
│  ├─ EmailForm (App.js)                                          │
│  │  ├─ Input: Subject                                           │
│  │  ├─ Input: Recipients                                        │
│  │  ├─ Textarea: Body                                           │
│  │  └─ File Input: Attachment                                   │
│  │                                                               │
│  📤 Action:                                                      │
│  └─ POST request to Backend                                     │
│     FormData: {subject, recipients, body, file}                 │
└──────────────────────────┬──────────────────────────────────────┘
                           │
                           │ HTTP POST
                           │ multipart/form-data
                           ▼
┌─────────────────────────────────────────────────────────────────┐
│              ⚙️  BACKEND - Node.js/Express Server                │
│              http://localhost:5000                               │
│                                                                  │
│  🛣️  Endpoints:                                                  │
│  ├─ POST /api/submit-draft                                      │
│  │  ├─ קבלת נתונים מה-Frontend                                 │
│  │  ├─ Multer: שמירת הקובץ ב-uploads/                          │
│  │  ├─ יצירת UUID ייחודי                                       │
│  │  ├─ פירוק כתובות נמענים                                     │
│  │  └─ שמירה ב-pendingRequests Map                             │
│  │                                                               │
│  ├─ GET /api/pending-requests                                   │
│  │  └─ מחזיר רשימת בקשות ממתינות                              │
│  │                                                               │
│  ├─ GET /api/download/:filename                                 │
│  │  └─ מאפשר הורדת קובץ                                        │
│  │                                                               │
│  └─ POST /api/mark-processed/:id                                │
│     └─ מסמן בקשה כמעובדת                                       │
│                                                                  │
│  💾 Storage:                                                     │
│  ├─ pendingRequests (Map in memory)                             │
│  └─ uploads/ (temporary files)                                  │
│                                                                  │
│  ⏱️  Cleanup:                                                     │
│  └─ מחיקת קבצים ובקשות ישנים אוטומטית                          │
└──────────────────────────┬──────────────────────────────────────┘
                           │
                           │ ⏰ Polling every 2 seconds
                           │ GET /api/pending-requests
                           ▼
┌─────────────────────────────────────────────────────────────────┐
│           💻 DESKTOP APP - C# .NET Application                   │
│           Console Application (Always Running)                   │
│                                                                  │
│  🔄 Main Loop:                                                   │
│  while (isRunning) {                                            │
│    1️⃣  שליפת בקשות ממתינות מה-Backend                          │
│    2️⃣  לכל בקשה חדשה:                                          │
│       ├─ הורדת הקובץ המצורף (אם קיים)                          │
│       ├─ פתיחת Outlook                                          │
│       ├─ יצירת טיוטה לכל נמען                                  │
│       └─ סימון הבקשה כמעובדת                                   │
│    3️⃣  המתנה 2 שניות                                            │
│  }                                                               │
│                                                                  │
│  🔌 COM Automation:                                              │
│  var outlookApp = new Outlook.Application();                    │
│  var mailItem = outlookApp.CreateItem(...);                     │
│  mailItem.To = recipient;                                       │
│  mailItem.Subject = subject;                                    │
│  mailItem.Body = body;                                          │
│  mailItem.Attachments.Add(filePath);                            │
│  mailItem.Display(false); // פתח טיוטה                         │
│                                                                  │
│  📥 Downloads files from:                                        │
│  └─ GET http://localhost:5000/api/download/:filename            │
└──────────────────────────┬──────────────────────────────────────┘
                           │
                           │ COM Interop
                           │ Microsoft.Office.Interop.Outlook
                           ▼
┌─────────────────────────────────────────────────────────────────┐
│              📧 MICROSOFT OUTLOOK                                │
│              (Desktop Application)                               │
│                                                                  │
│  📨 Draft Emails Created:                                        │
│  ┌───────────────────────────────────────────┐                  │
│  │ To: hr@company1.com                       │                  │
│  │ Subject: קורות חיים למשרת מפתח            │                  │
│  │ Body: שלום רב...                           │                  │
│  │ Attachment: CV_Candidate.pdf              │                  │
│  │ [Ready to Send]                           │                  │
│  └───────────────────────────────────────────┘                  │
│  ┌───────────────────────────────────────────┐                  │
│  │ To: jobs@company2.com                     │                  │
│  │ Subject: קורות חיים למשרת מפתח            │                  │
│  │ Body: שלום רב...                           │                  │
│  │ Attachment: CV_Candidate.pdf              │                  │
│  │ [Ready to Send]                           │                  │
│  └───────────────────────────────────────────┘                  │
│                                                                  │
│  ✅ User can now:                                                │
│  ├─ Review each draft                                           │
│  ├─ Edit if needed                                              │
│  └─ Send manually                                               │
└─────────────────────────────────────────────────────────────────┘
```

---

## תהליך Data Flow

```
📝 User Input
    ↓
🌐 Frontend (React)
    ↓ [HTTP POST - FormData]
⚙️  Backend (Express)
    ↓ [Save file + Create request]
💾 Storage (Memory + File System)
    ↓ [Polling]
💻 Desktop App (C#)
    ↓ [Download file + COM Automation]
📧 Outlook
    ↓
✅ Draft Emails Ready!
```

---

## Component Architecture

```
┌────────────────────────────────────────────┐
│           Browser (Chrome/Edge)            │
│  ┌──────────────────────────────────────┐  │
│  │      React Application               │  │
│  │  ┌────────────────────────────────┐  │  │
│  │  │  App.js (Main Component)       │  │  │
│  │  │  • EmailForm                   │  │  │
│  │  │  • FileUpload                  │  │  │
│  │  │  • Validation                  │  │  │
│  │  │  • Axios HTTP Client           │  │  │
│  │  └────────────────────────────────┘  │  │
│  └──────────────────────────────────────┘  │
└────────────────────────────────────────────┘
                   ↕️  HTTP
┌────────────────────────────────────────────┐
│      Node.js Server (localhost:5000)       │
│  ┌──────────────────────────────────────┐  │
│  │      Express Application             │  │
│  │  ┌────────────────────────────────┐  │  │
│  │  │  Routes                        │  │  │
│  │  │  • /api/submit-draft           │  │  │
│  │  │  • /api/pending-requests       │  │  │
│  │  │  • /api/download/:filename     │  │  │
│  │  └────────────────────────────────┘  │  │
│  │  ┌────────────────────────────────┐  │  │
│  │  │  Middleware                    │  │  │
│  │  │  • CORS                        │  │  │
│  │  │  • Multer (file upload)        │  │  │
│  │  │  • Body Parser                 │  │  │
│  │  └────────────────────────────────┘  │  │
│  │  ┌────────────────────────────────┐  │  │
│  │  │  Storage                       │  │  │
│  │  │  • pendingRequests (Map)       │  │  │
│  │  │  • uploads/ (File System)      │  │  │
│  │  └────────────────────────────────┘  │  │
│  └──────────────────────────────────────┘  │
└────────────────────────────────────────────┘
                   ↕️  HTTP (Polling)
┌────────────────────────────────────────────┐
│       .NET Console Application             │
│  ┌──────────────────────────────────────┐  │
│  │      OutlookDesktopApp               │  │
│  │  ┌────────────────────────────────┐  │  │
│  │  │  Main Program                  │  │  │
│  │  │  • Polling Loop                │  │  │
│  │  │  • HTTP Client                 │  │  │
│  │  │  • File Downloader             │  │  │
│  │  └────────────────────────────────┘  │  │
│  │  ┌────────────────────────────────┐  │  │
│  │  │  Outlook Integration           │  │  │
│  │  │  • COM Interop                 │  │  │
│  │  │  • CreateOutlookDraft()        │  │  │
│  │  │  • Attachment Handler          │  │  │
│  │  └────────────────────────────────┘  │  │
│  └──────────────────────────────────────┘  │
└────────────────────────────────────────────┘
                   ↕️  COM Automation
┌────────────────────────────────────────────┐
│         Microsoft Outlook                  │
│  • Mail Items                              │
│  • Drafts Folder                           │
│  • Attachments                             │
└────────────────────────────────────────────┘
```

---

## Security Layers

```
┌─────────────────────────────────────────┐
│  Layer 1: Browser Sandbox               │
│  • Cannot access local files directly   │
│  • Cannot execute local programs        │
│  • Cannot access COM objects            │
└─────────────────┬───────────────────────┘
                  │ File upload via HTTP
                  ▼
┌─────────────────────────────────────────┐
│  Layer 2: Backend Server (localhost)    │
│  • Validates file types                 │
│  • Limits file size (10MB)              │
│  • Stores temporarily                   │
│  • Auto-cleanup after 5 minutes         │
└─────────────────┬───────────────────────┘
                  │ HTTP download
                  ▼
┌─────────────────────────────────────────┐
│  Layer 3: Desktop App (Trusted)         │
│  • Runs with user permissions           │
│  • Downloads files to temp              │
│  • Deletes after use                    │
└─────────────────┬───────────────────────┘
                  │ COM Automation
                  ▼
┌─────────────────────────────────────────┐
│  Layer 4: Outlook (User Control)        │
│  • Creates DRAFTS (not sent)            │
│  • User reviews before sending          │
│  • Full user control                    │
└─────────────────────────────────────────┘
```

---

## File Journey

```
1. User's Computer
   📁 C:\Users\User\Desktop\CV.pdf
        │
        │ User selects file
        ▼
2. Browser Memory
   💾 Blob/File object (temporary)
        │
        │ Upload via FormData
        ▼
3. Backend Server
   📁 /uploads/uuid-CV.pdf (temporary)
        │
        │ Desktop App downloads
        ▼
4. Temp Directory
   📁 C:\Temp\uuid-CV.pdf (temporary)
        │
        │ Attach to Outlook
        ▼
5. Outlook Draft
   📧 Draft with CV.pdf attached
        │
        │ User sends
        ▼
6. Sent Email
   ✉️  Email with CV.pdf delivered!

Cleanup:
• Backend: Deletes after 5 minutes
• Desktop App: Deletes after processing
• Outlook: Keeps in Sent Items
```

---

## Technology Stack Visual

```
┌─────────────────────────────────────────────────┐
│               FRONTEND                          │
│  ╔═══════════════════════════════════════════╗  │
│  ║  React 18.2                               ║  │
│  ║  • JSX Components                         ║  │
│  ║  • Hooks (useState, useEffect)            ║  │
│  ║  • Axios (HTTP Client)                    ║  │
│  ║  • CSS (Responsive Design)                ║  │
│  ╚═══════════════════════════════════════════╝  │
└─────────────────────────────────────────────────┘
                       ↕️
┌─────────────────────────────────────────────────┐
│               BACKEND                           │
│  ╔═══════════════════════════════════════════╗  │
│  ║  Node.js + Express 4.18                   ║  │
│  ║  • REST API                               ║  │
│  ║  • Multer (File Upload)                   ║  │
│  ║  • CORS                                   ║  │
│  ║  • UUID (Unique IDs)                      ║  │
│  ╚═══════════════════════════════════════════╝  │
└─────────────────────────────────────────────────┘
                       ↕️
┌─────────────────────────────────────────────────┐
│           DESKTOP APPLICATION                   │
│  ╔═══════════════════════════════════════════╗  │
│  ║  C# / .NET 8.0                            ║  │
│  ║  • Console Application                    ║  │
│  ║  • HttpClient (HTTP Polling)              ║  │
│  ║  • Newtonsoft.Json                        ║  │
│  ║  • COM Interop                            ║  │
│  ╚═══════════════════════════════════════════╝  │
└─────────────────────────────────────────────────┘
                       ↕️
┌─────────────────────────────────────────────────┐
│            MICROSOFT OFFICE                     │
│  ╔═══════════════════════════════════════════╗  │
│  ║  Outlook COM API                          ║  │
│  ║  • Microsoft.Office.Interop.Outlook       ║  │
│  ║  • MailItem Object                        ║  │
│  ║  • Attachments Collection                 ║  │
│  ╚═══════════════════════════════════════════╝  │
└─────────────────────────────────────────────────┘
```

---

## Timing Diagram

```
Time  │ Frontend │ Backend │ Desktop App │ Outlook
─────────────────────────────────────────────────────
0s    │ Submit   │         │ Polling...  │
      │   ↓      │         │             │
0.1s  │   → POST │ Receive │             │
      │          │    ↓    │             │
0.2s  │          │ Save    │             │
      │          │    ↓    │             │
0.3s  │   ← OK   │ Store   │             │
      │          │         │             │
2s    │          │         │ Poll → GET  │
      │          │   ← List│             │
2.1s  │          │         │ Download    │
      │          │         │    ↓        │
2.5s  │          │         │ Create → COM│
      │          │         │             │ Open
3s    │          │         │             │ Draft 1
3.3s  │          │         │             │ Draft 2
3.6s  │          │         │ Mark Done   │
      │          │   ← POST│             │
4s    │          │ Delete  │             │
```

---

## 🎯 סיכום ויזואלי

**3 רכיבים → 1 מטרה:**

```
🌐 Web Form  →  ⚙️ Server  →  💻 Desktop  →  📧 Outlook
  (Input)      (Bridge)     (Automation)    (Output)
```

**הכל מקומי, הכל בטוח, הכל אוטומטי!** ✨

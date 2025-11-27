# 🔧 מדריך פיתוח

מדריך זה מיועד למפתחים שרוצים להרחיב או לשנות את המערכת.

## 📁 מבנה הפרויקט

```
OutlookDraftOpener/
│
├── backend/                    # Node.js/Express Server
│   ├── server.js              # שרת ראשי
│   ├── package.json           # תלויות
│   └── uploads/               # קבצים זמניים
│
├── frontend/                   # React Application
│   ├── public/
│   │   └── index.html        # HTML ראשי
│   ├── src/
│   │   ├── App.js            # קומפוננטה ראשית
│   │   ├── App.css           # עיצוב
│   │   ├── index.js          # נקודת כניסה
│   │   └── index.css         # עיצוב גלובלי
│   └── package.json          # תלויות
│
├── OutlookDesktopApp/         # C# .NET Application
│   ├── Program.cs            # לוגיקה ראשית
│   └── OutlookDesktopApp.csproj  # הגדרות פרויקט
│
├── START.bat                  # הפעלה אוטומטית
├── STOP.bat                   # עצירה
└── README.md                  # תיעוד ראשי
```

---

## 🛠️ הוספת פיצ'רים חדשים

### 1. הוספת שדה חדש לטופס

#### שלב 1: Frontend (React)

ערוך את `frontend/src/App.js`:

```javascript
// הוסף לstate
const [formData, setFormData] = useState({
  subject: '',
  recipients: '',
  body: '',
  cc: '',        // ← שדה חדש!
  priority: 'normal'  // ← שדה נוסף!
});

// הוסף לטופס
<div className="form-group">
  <label htmlFor="cc">עותק (CC)</label>
  <input
    type="text"
    id="cc"
    name="cc"
    value={formData.cc}
    onChange={handleInputChange}
    placeholder="optional@example.com"
  />
</div>

<div className="form-group">
  <label htmlFor="priority">עדיפות</label>
  <select
    id="priority"
    name="priority"
    value={formData.priority}
    onChange={handleInputChange}
  >
    <option value="low">נמוכה</option>
    <option value="normal">רגילה</option>
    <option value="high">גבוהה</option>
  </select>
</div>
```

#### שלב 2: Backend (Node.js)

ערוך את `backend/server.js`:

```javascript
app.post('/api/submit-draft', upload.single('attachment'), (req, res) => {
  const { subject, recipients, body, cc, priority } = req.body; // ← הוסף שדות

  const requestData = {
    id: requestId,
    subject,
    recipients: recipientList,
    body,
    cc,           // ← שדה חדש
    priority,     // ← שדה נוסף
    attachment: // ... שאר הקוד
  };
  // ...
});
```

#### שלב 3: Desktop App (C#)

ערוך את `OutlookDesktopApp/Program.cs`:

```csharp
// הוסף ל-EmailRequest class
public class EmailRequest
{
    // ... שדות קיימים
    
    [JsonProperty("cc")]
    public string? CC { get; set; }
    
    [JsonProperty("priority")]
    public string Priority { get; set; } = "normal";
}

// עדכן את CreateOutlookDraft
static void CreateOutlookDraft(Outlook.Application outlookApp, 
    string recipient, string subject, string body, 
    string? attachmentPath, string? cc, string priority)  // ← פרמטרים חדשים
{
    mailItem.To = recipient;
    mailItem.Subject = subject;
    mailItem.Body = body;
    
    if (!string.IsNullOrEmpty(cc))
        mailItem.CC = cc;  // ← שדה חדש
    
    // הגדרת עדיפות
    mailItem.Importance = priority switch
    {
        "high" => Outlook.OlImportance.olImportanceHigh,
        "low" => Outlook.OlImportance.olImportanceLow,
        _ => Outlook.OlImportance.olImportanceNormal
    };
    
    // ... שאר הקוד
}
```

---

## 🎨 שינוי עיצוב

### שינוי צבעי הנושא

ערוך את `frontend/src/index.css` ו-`App.css`:

```css
/* שנה את הגרדיאנט הראשי */
body {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  /* שנה ל: */
  background: linear-gradient(135deg, #FF6B6B 0%, #4ECDC4 100%);
}

/* שנה צבעי כפתורים */
.submit-btn {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  /* שנה ל: */
  background: linear-gradient(135deg, #FF6B6B 0%, #4ECDC4 100%);
}
```

### הוספת אנימציות

```css
/* ב-App.css */
.email-form {
  animation: slideIn 0.5s ease-out;
}

@keyframes slideIn {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
```

---

## 🗄️ שדרוג ל-Database

### במקום Memory Storage

#### התקן MongoDB

```powershell
npm install mongoose
```

#### צור מודל

`backend/models/EmailRequest.js`:
```javascript
const mongoose = require('mongoose');

const emailRequestSchema = new mongoose.Schema({
  requestId: String,
  subject: String,
  recipients: [String],
  body: String,
  attachment: Object,
  status: String,
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('EmailRequest', emailRequestSchema);
```

#### חבר ל-MongoDB

`backend/server.js`:
```javascript
const mongoose = require('mongoose');
const EmailRequest = require('./models/EmailRequest');

mongoose.connect('mongodb://localhost:27017/outlook-drafts');

// במקום Map, השתמש ב-MongoDB
app.post('/api/submit-draft', async (req, res) => {
  const emailRequest = new EmailRequest({
    requestId: uuidv4(),
    subject,
    recipients: recipientList,
    body,
    attachment,
    status: 'pending'
  });
  
  await emailRequest.save();
  res.json({ success: true, requestId: emailRequest.requestId });
});
```

---

## 🔌 שדרוג ל-WebSocket (Real-time)

### במקום Polling

#### התקן Socket.IO

```powershell
# Backend
npm install socket.io

# Desktop App
dotnet add package SocketIOClient
```

#### Backend

```javascript
const socketIo = require('socket.io');
const io = socketIo(server);

io.on('connection', (socket) => {
  console.log('Desktop App connected');
  
  socket.on('request-processed', (requestId) => {
    // סמן כמעובד
  });
});

// כשמגיעה בקשה חדשה
app.post('/api/submit-draft', (req, res) => {
  // ... קוד קיים
  
  // שלח התראה real-time
  io.emit('new-request', requestData);
});
```

#### Desktop App (C#)

```csharp
using SocketIOClient;

var client = new SocketIO("http://localhost:5000");

client.On("new-request", response => {
    var request = response.GetValue<EmailRequest>();
    ProcessRequest(request).Wait();
});

await client.ConnectAsync();
```

---

## 🔐 הוספת Authentication

### JWT Authentication

#### Backend

```javascript
const jwt = require('jsonwebtoken');

const SECRET_KEY = 'your-secret-key';

// Middleware
const authenticate = (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1];
  
  if (!token) {
    return res.status(401).json({ error: 'Unauthorized' });
  }
  
  try {
    const decoded = jwt.verify(token, SECRET_KEY);
    req.user = decoded;
    next();
  } catch (error) {
    res.status(401).json({ error: 'Invalid token' });
  }
};

// Login endpoint
app.post('/api/login', (req, res) => {
  const { username, password } = req.body;
  
  // אמת משתמש (בפועל - מול DB)
  if (username === 'admin' && password === 'password') {
    const token = jwt.sign({ username }, SECRET_KEY, { expiresIn: '24h' });
    res.json({ token });
  } else {
    res.status(401).json({ error: 'Invalid credentials' });
  }
});

// הגן על endpoints
app.post('/api/submit-draft', authenticate, upload.single('attachment'), (req, res) => {
  // ...
});
```

#### Frontend

```javascript
// Login component
const login = async (username, password) => {
  const response = await axios.post('http://localhost:5000/api/login', {
    username,
    password
  });
  
  const { token } = response.data;
  localStorage.setItem('token', token);
};

// כל בקשה
axios.post('http://localhost:5000/api/submit-draft', formData, {
  headers: {
    'Authorization': `Bearer ${localStorage.getItem('token')}`
  }
});
```

---

## 📊 הוספת Logging

### Winston Logger

```powershell
npm install winston
```

```javascript
const winston = require('winston');

const logger = winston.createLogger({
  level: 'info',
  format: winston.format.json(),
  transports: [
    new winston.transports.File({ filename: 'error.log', level: 'error' }),
    new winston.transports.File({ filename: 'combined.log' }),
    new winston.transports.Console()
  ]
});

// שימוש
logger.info('New draft request', { requestId, subject });
logger.error('Failed to process request', { error: err.message });
```

---

## 🧪 Testing

### Backend Tests (Jest)

```powershell
npm install --save-dev jest supertest
```

`backend/tests/server.test.js`:
```javascript
const request = require('supertest');
const app = require('../server');

describe('POST /api/submit-draft', () => {
  it('should create a draft request', async () => {
    const response = await request(app)
      .post('/api/submit-draft')
      .field('subject', 'Test')
      .field('recipients', 'test@example.com')
      .field('body', 'Test body');
    
    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);
  });
});
```

### Frontend Tests (React Testing Library)

```powershell
npm install --save-dev @testing-library/react @testing-library/jest-dom
```

`frontend/src/App.test.js`:
```javascript
import { render, screen, fireEvent } from '@testing-library/react';
import App from './App';

test('renders email form', () => {
  render(<App />);
  const subjectInput = screen.getByLabelText(/נושא המייל/i);
  expect(subjectInput).toBeInTheDocument();
});

test('validates required fields', async () => {
  render(<App />);
  const submitButton = screen.getByText(/שלח ופתח טיוטות/i);
  fireEvent.click(submitButton);
  
  const errorMessage = await screen.findByText(/יש למלא/i);
  expect(errorMessage).toBeInTheDocument();
});
```

---

## 🚀 Deployment

### Build Production

```powershell
# Frontend
cd frontend
npm run build

# Desktop App
cd ../OutlookDesktopApp
dotnet publish -c Release -o ./publish
```

### יצירת Installer

השתמש ב:
- **Inno Setup** - ליצירת installer ל-Windows
- **Electron** - לארוז Desktop App כאפליקציה עצמאית
- **Docker** - לארוז Backend

---

## 🎯 Best Practices

1. **קוד נקי:** השתמש ב-ESLint, Prettier
2. **Type Safety:** שקול TypeScript במקום JavaScript
3. **Error Handling:** תפוס ותעד שגיאות
4. **Security:** אמת קלט, סנן HTML
5. **Performance:** אופטימיזציה של העלאות קבצים
6. **Documentation:** תעד שינויים גדולים

---

🎓 **למפתחים:** זה פרויקט לימודי מצוין ללמוד על:
- Full-stack development
- COM Automation
- File handling
- API design
- Security considerations

**בהצלחה!** 🚀

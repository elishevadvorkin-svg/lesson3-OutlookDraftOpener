import React, { useState } from 'react';
import axios from 'axios';
import './App.css';

const API_URL = 'http://localhost:5000/api';

function App() {
  const [formData, setFormData] = useState({
    subject: '',
    recipients: '',
    body: ''
  });
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ text: '', type: '' });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const validateForm = () => {
    if (!formData.subject.trim()) {
      setMessage({ text: '❌ יש למלא נושא למייל', type: 'error' });
      return false;
    }
    if (!formData.recipients.trim()) {
      setMessage({ text: '❌ יש למלא לפחות כתובת נמען אחת', type: 'error' });
      return false;
    }
    if (!formData.body.trim()) {
      setMessage({ text: '❌ יש למלא את גוף ההודעה', type: 'error' });
      return false;
    }
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setLoading(true);
    setMessage({ text: '', type: '' });

    try {
      const formDataToSend = new FormData();
      formDataToSend.append('subject', formData.subject);
      formDataToSend.append('recipients', formData.recipients);
      formDataToSend.append('body', formData.body);
      if (file) {
        formDataToSend.append('attachment', file);
      }

      const response = await axios.post(`${API_URL}/submit-draft`, formDataToSend, {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      });

      if (response.data.success) {
        setMessage({ 
          text: `✅ הבקשה נשלחה בהצלחה! ${response.data.recipientCount} טיוטות ייפתחו ב-Outlook`, 
          type: 'success' 
        });
        
        // Reset form
        setFormData({
          subject: '',
          recipients: '',
          body: ''
        });
        setFile(null);
        
        // Clear file input
        const fileInput = document.getElementById('file-input');
        if (fileInput) {
          fileInput.value = '';
        }
      }
    } catch (error) {
      console.error('Error submitting form:', error);
      setMessage({ 
        text: `❌ שגיאה בשליחת הבקשה: ${error.response?.data?.message || error.message}`, 
        type: 'error' 
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="App">
      <div className="container">
        <div className="header">
          <h1>📧 מערכת לפתיחת טיוטות מייל</h1>
          <p className="subtitle">מלא את הפרטים והטיוטות ייפתחו אוטומטית ב-Outlook</p>
        </div>

        <form onSubmit={handleSubmit} className="email-form">
          <div className="form-group">
            <label htmlFor="subject">נושא המייל *</label>
            <input
              type="text"
              id="subject"
              name="subject"
              value={formData.subject}
              onChange={handleInputChange}
              placeholder="לדוגמה: קורות חיים למשרה..."
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="recipients">כתובות נמענים * (מופרדות בפסיק)</label>
            <input
              type="text"
              id="recipients"
              name="recipients"
              value={formData.recipients}
              onChange={handleInputChange}
              placeholder="example1@company.com, example2@company.com"
              required
            />
            <small>ניתן להזין מספר כתובות מייל מופרדות בפסיק או נקודה-פסיק</small>
          </div>

          <div className="form-group">
            <label htmlFor="body">גוף ההודעה *</label>
            <textarea
              id="body"
              name="body"
              value={formData.body}
              onChange={handleInputChange}
              placeholder="שלום רב,&#10;&#10;אני שולח/ת אליכם קורות חיים של מועמד/ת מצוין/ת...&#10;&#10;בברכה,"
              rows="8"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="file-input">קובץ מצורף (קורות חיים)</label>
            <input
              type="file"
              id="file-input"
              onChange={handleFileChange}
              accept=".pdf,.doc,.docx"
            />
            {file && (
              <div className="file-info">
                📎 {file.name} ({(file.size / 1024).toFixed(2)} KB)
              </div>
            )}
            <small>פורמטים נתמכים: PDF, DOC, DOCX (מקסימום 10MB)</small>
          </div>

          {message.text && (
            <div className={`message ${message.type}`}>
              {message.text}
            </div>
          )}

          <button type="submit" className="submit-btn" disabled={loading}>
            {loading ? '⏳ שולח...' : '📨 שלח ופתח טיוטות ב-Outlook'}
          </button>
        </form>

        <div className="info-box">
          <h3>ℹ️ הוראות שימוש</h3>
          <ol>
            <li>מלא את כל השדות הנדרשים (מסומנים ב-*)</li>
            <li>ניתן להזין מספר כתובות נמענים - תיפתח טיוטה נפרדת לכל אחד</li>
            <li>העלה קובץ קורות חיים (אופציונלי)</li>
            <li>לחץ על "שלח" - הטיוטות ייפתחו אוטומטית ב-Outlook המקומי שלך</li>
            <li>עבור לחלון Outlook, עבור על הטיוטות ושלח אותן</li>
          </ol>
        </div>
      </div>
    </div>
  );
}

export default App;

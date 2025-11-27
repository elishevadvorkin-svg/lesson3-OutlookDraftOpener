const express = require('express');
const cors = require('cors');
const multer = require('multer');
const bodyParser = require('body-parser');
const path = require('path');
const fs = require('fs');
const { v4: uuidv4 } = require('uuid');

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Create uploads directory if it doesn't exist
const uploadsDir = path.join(__dirname, 'uploads');
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}

// Configure multer for file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadsDir);
  },
  filename: (req, file, cb) => {
    const uniqueName = `${uuidv4()}-${file.originalname}`;
    cb(null, uniqueName);
  }
});

const upload = multer({ 
  storage: storage,
  limits: { fileSize: 10 * 1024 * 1024 } // 10MB limit
});

// Store pending requests in memory (in production, use a database)
const pendingRequests = new Map();

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ status: 'OK', message: 'Server is running' });
});

// Submit email draft request
app.post('/api/submit-draft', upload.single('attachment'), (req, res) => {
  try {
    const { subject, recipients, body } = req.body;
    
    // Validate required fields
    if (!subject || !recipients || !body) {
      return res.status(400).json({ 
        success: false, 
        message: 'Missing required fields' 
      });
    }

    // Parse recipients (comma or semicolon separated)
    const recipientList = recipients
      .split(/[,;]/)
      .map(r => r.trim())
      .filter(r => r.length > 0);

    if (recipientList.length === 0) {
      return res.status(400).json({ 
        success: false, 
        message: 'No valid recipients provided' 
      });
    }

    const requestId = uuidv4();
    const requestData = {
      id: requestId,
      subject,
      recipients: recipientList,
      body,
      attachment: req.file ? {
        originalName: req.file.originalname,
        path: req.file.path,
        filename: req.file.filename
      } : null,
      timestamp: new Date().toISOString(),
      status: 'pending'
    };

    // Store the request
    pendingRequests.set(requestId, requestData);

    console.log(`📧 New draft request: ${requestId}`);
    console.log(`   Subject: ${subject}`);
    console.log(`   Recipients: ${recipientList.join(', ')}`);
    console.log(`   Attachment: ${req.file ? req.file.originalname : 'None'}`);

    res.json({
      success: true,
      message: 'Draft request submitted successfully',
      requestId,
      recipientCount: recipientList.length
    });

    // Clean up old requests after 5 minutes
    setTimeout(() => {
      if (pendingRequests.has(requestId)) {
        const data = pendingRequests.get(requestId);
        if (data.attachment && fs.existsSync(data.attachment.path)) {
          fs.unlinkSync(data.attachment.path);
        }
        pendingRequests.delete(requestId);
        console.log(`🗑️  Cleaned up request: ${requestId}`);
      }
    }, 5 * 60 * 1000);

  } catch (error) {
    console.error('Error submitting draft:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Server error', 
      error: error.message 
    });
  }
});

// Get pending requests (for desktop app to poll)
app.get('/api/pending-requests', (req, res) => {
  try {
    const pending = Array.from(pendingRequests.values())
      .filter(req => req.status === 'pending')
      .map(request => ({
        id: request.id,
        subject: request.subject,
        recipients: request.recipients,
        body: request.body,
        attachment: request.attachment ? {
          originalFileName: request.attachment.originalName,
          serverFileName: request.attachment.filename
        } : null,
        timestamp: request.timestamp
      }));
    
    res.json({
      success: true,
      count: pending.length,
      requests: pending
    });
  } catch (error) {
    console.error('Error fetching pending requests:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Server error' 
    });
  }
});

// Get specific request by ID
app.get('/api/request/:id', (req, res) => {
  try {
    const { id } = req.params;
    
    if (!pendingRequests.has(id)) {
      return res.status(404).json({ 
        success: false, 
        message: 'Request not found' 
      });
    }

    const request = pendingRequests.get(id);
    res.json({
      success: true,
      request
    });
  } catch (error) {
    console.error('Error fetching request:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Server error' 
    });
  }
});

// Mark request as processed
app.post('/api/mark-processed/:id', (req, res) => {
  try {
    const { id } = req.params;
    
    if (!pendingRequests.has(id)) {
      return res.status(404).json({ 
        success: false, 
        message: 'Request not found' 
      });
    }

    const request = pendingRequests.get(id);
    request.status = 'processed';
    request.processedAt = new Date().toISOString();

    console.log(`✅ Request processed: ${id}`);

    res.json({
      success: true,
      message: 'Request marked as processed'
    });

    // Clean up after 1 minute
    setTimeout(() => {
      if (pendingRequests.has(id)) {
        const data = pendingRequests.get(id);
        if (data.attachment && fs.existsSync(data.attachment.path)) {
          fs.unlinkSync(data.attachment.path);
        }
        pendingRequests.delete(id);
      }
    }, 60 * 1000);

  } catch (error) {
    console.error('Error marking request as processed:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Server error' 
    });
  }
});

// Serve uploaded files (for desktop app to download)
app.get('/api/download/:filename', (req, res) => {
  try {
    const { filename } = req.params;
    const filePath = path.join(uploadsDir, filename);
    
    if (!fs.existsSync(filePath)) {
      return res.status(404).json({ 
        success: false, 
        message: 'File not found' 
      });
    }

    res.download(filePath);
  } catch (error) {
    console.error('Error downloading file:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Server error' 
    });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Backend server running on http://localhost:${PORT}`);
  console.log(`📁 Uploads directory: ${uploadsDir}`);
});

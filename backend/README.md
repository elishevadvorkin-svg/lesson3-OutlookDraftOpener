# Backend Server

## Installation

```powershell
npm install
```

## Running the server

```powershell
npm start
```

Server will run on http://localhost:5000

## API Endpoints

### POST /api/submit-draft
Submit a new email draft request
- Body: form-data with fields: subject, recipients, body
- File: attachment (optional)

### GET /api/pending-requests
Get all pending draft requests (for desktop app)

### GET /api/request/:id
Get specific request by ID

### POST /api/mark-processed/:id
Mark a request as processed

### GET /api/download/:filename
Download an uploaded file

# API Reference: Onboarding Workflow Backend Integration

This document provides a complete API reference for integrating the onboarding workflow with your backend system.

## Base Configuration

```
Base URL: https://api.example.com
API Version: v1
Content-Type: application/json (unless specified)
Authentication: Bearer Token (JWT)
```

## Authentication

All API requests require authentication via Bearer token in the Authorization header:

```
Authorization: Bearer <your-jwt-token>
```

---

## Session Management APIs

### Create/Update Session

**Endpoint**: `POST /api/onboarding/sessions`

**Description**: Creates a new session or updates an existing one.

**Request Body**:
```json
{
  "sessionId": "ALH_1234567890_abc123",
  "currentStep": 2,
  "language": "en",
  "accountType": "individual",
  "formData": {
    "firstName": "John",
    "lastName": "Doe",
    "email": "john.doe@example.com"
  },
  "skippedFields": ["middleName", "occupation"],
  "uploadedDocuments": {
    "government_id": {
      "documentId": "doc_123",
      "status": "uploaded"
    }
  },
  "lastSaved": "2024-01-15T10:30:00Z"
}
```

**Response** (200 OK):
```json
{
  "success": true,
  "sessionId": "ALH_1234567890_abc123",
  "message": "Session saved successfully"
}
```

**Error Response** (400 Bad Request):
```json
{
  "success": false,
  "error": "Invalid session data",
  "details": {
    "field": "currentStep",
    "message": "Current step must be between 1 and 5"
  }
}
```

---

### Get Session

**Endpoint**: `GET /api/onboarding/sessions/:sessionId`

**Description**: Retrieves an existing session.

**Path Parameters**:
- `sessionId` (string, required): The session ID

**Response** (200 OK):
```json
{
  "success": true,
  "session": {
    "sessionId": "ALH_1234567890_abc123",
    "currentStep": 2,
    "language": "en",
    "accountType": "individual",
    "formData": {
      "firstName": "John",
      "lastName": "Doe"
    },
    "skippedFields": ["middleName"],
    "uploadedDocuments": {},
    "lastSaved": "2024-01-15T10:30:00Z",
    "createdAt": "2024-01-15T09:00:00Z"
  }
}
```

**Error Response** (404 Not Found):
```json
{
  "success": false,
  "error": "Session not found"
}
```

---

### Delete Session

**Endpoint**: `DELETE /api/onboarding/sessions/:sessionId`

**Description**: Deletes a session and all associated data.

**Path Parameters**:
- `sessionId` (string, required): The session ID

**Response** (200 OK):
```json
{
  "success": true,
  "message": "Session deleted successfully"
}
```

---

## Document Management APIs

### Upload Document

**Endpoint**: `POST /api/onboarding/documents`

**Description**: Uploads a document for verification.

**Content-Type**: `multipart/form-data`

**Request Body** (FormData):
```
file: <File object>
documentType: "government_id" | "proof_of_address" | "business_license" | "income_proof"
sessionId: "ALH_1234567890_abc123"
```

**Response** (200 OK):
```json
{
  "success": true,
  "document": {
    "documentId": "doc_123456",
    "documentType": "government_id",
    "fileName": "passport.jpg",
    "fileSize": 2048576,
    "uploadedAt": "2024-01-15T10:30:00Z",
    "status": "uploaded",
    "url": "https://storage.example.com/documents/doc_123456",
    "verified": false
  }
}
```

**Error Responses**:

**400 Bad Request** (File too large):
```json
{
  "success": false,
  "error": "File size exceeds maximum allowed size of 10MB"
}
```

**400 Bad Request** (Invalid file type):
```json
{
  "success": false,
  "error": "Invalid file type. Only JPG, PNG, and PDF are allowed"
}
```

**Progress Tracking**: For large files, implement Server-Sent Events (SSE) or WebSocket for real-time progress updates.

---

### Get Document Status

**Endpoint**: `GET /api/onboarding/documents/:documentId`

**Description**: Gets the status of an uploaded document.

**Path Parameters**:
- `documentId` (string, required): The document ID

**Response** (200 OK):
```json
{
  "success": true,
  "document": {
    "documentId": "doc_123456",
    "documentType": "government_id",
    "status": "verified",
    "verified": true,
    "verificationDetails": {
      "verifiedAt": "2024-01-15T11:00:00Z",
      "verificationMethod": "automated",
      "confidence": 0.95
    },
    "url": "https://storage.example.com/documents/doc_123456"
  }
}
```

---

### Delete Document

**Endpoint**: `DELETE /api/onboarding/documents/:documentId`

**Description**: Deletes an uploaded document.

**Path Parameters**:
- `documentId` (string, required): The document ID

**Response** (200 OK):
```json
{
  "success": true,
  "message": "Document deleted successfully"
}
```

---

## Biometric Verification API

### Submit Biometric Data

**Endpoint**: `POST /api/onboarding/biometric`

**Description**: Submits biometric data for verification (face capture).

**Request Body**:
```json
{
  "sessionId": "ALH_1234567890_abc123",
  "imageData": "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQ...",
  "documentImageId": "doc_123456"
}
```

**Response** (200 OK):
```json
{
  "success": true,
  "verification": {
    "livenessScore": 0.92,
    "faceMatchScore": 0.88,
    "verified": true,
    "timestamp": "2024-01-15T10:35:00Z",
    "details": {
      "livenessConfidence": "high",
      "faceMatchConfidence": "high",
      "processingTime": 2.5
    }
  }
}
```

**Error Responses**:

**400 Bad Request** (Low scores):
```json
{
  "success": false,
  "verified": false,
  "verification": {
    "livenessScore": 0.65,
    "faceMatchScore": 0.70,
    "verified": false,
    "error": "Verification scores did not meet the required threshold",
    "threshold": {
      "liveness": 0.8,
      "faceMatch": 0.8
    }
  }
}
```

**400 Bad Request** (Invalid image):
```json
{
  "success": false,
  "error": "Invalid image data. Please ensure the image is in JPEG format and contains a clear face"
}
```

**Scoring Thresholds**:
- `livenessScore`: Must be >= 0.8
- `faceMatchScore`: Must be >= 0.8
- Both thresholds must be met for verification to pass

---

## Application Submission API

### Submit Application

**Endpoint**: `POST /api/onboarding/submit`

**Description**: Submits the complete onboarding application.

**Request Body**:
```json
{
  "sessionId": "ALH_1234567890_abc123",
  "accountType": "individual",
  "formData": {
    "firstName": "John",
    "lastName": "Doe",
    "dateOfBirth": "1990-01-15",
    "email": "john.doe@example.com",
    "phone": "+1234567890",
    "addressLine1": "123 Main St",
    "city": "New York",
    "state": "NY",
    "postalCode": "10001",
    "nationality": "US",
    "idNumber": "123456789"
  },
  "uploadedDocuments": [
    {
      "documentId": "doc_123456",
      "documentType": "government_id",
      "verified": true
    },
    {
      "documentId": "doc_123457",
      "documentType": "proof_of_address",
      "verified": true
    }
  ],
  "biometricVerification": {
    "livenessScore": 0.92,
    "faceMatchScore": 0.88,
    "verified": true,
    "timestamp": "2024-01-15T10:35:00Z"
  },
  "termsAccepted": true,
  "termsAcceptedAt": "2024-01-15T10:40:00Z"
}
```

**Response** (200 OK):
```json
{
  "success": true,
  "application": {
    "applicationId": "APP_123456789",
    "status": "submitted",
    "submittedAt": "2024-01-15T10:40:00Z",
    "nextSteps": [
      "Application received and is under review",
      "You will receive an email confirmation within 24 hours",
      "Additional documentation may be requested"
    ],
    "estimatedProcessingTime": "5-7 business days"
  }
}
```

**Error Responses**:

**400 Bad Request** (Validation errors):
```json
{
  "success": false,
  "error": "Validation failed",
  "errors": [
    {
      "field": "email",
      "message": "Invalid email format"
    },
    {
      "field": "uploadedDocuments",
      "message": "Required documents are missing"
    }
  ]
}
```

**400 Bad Request** (Missing required documents):
```json
{
  "success": false,
  "error": "Required documents are missing",
  "missingDocuments": ["government_id", "proof_of_address"]
}
```

**400 Bad Request** (Biometric not verified):
```json
{
  "success": false,
  "error": "Biometric verification is required before submission"
}
```

---

### Get Application Status

**Endpoint**: `GET /api/onboarding/applications/:applicationId`

**Description**: Gets the status of a submitted application.

**Path Parameters**:
- `applicationId` (string, required): The application ID

**Response** (200 OK):
```json
{
  "success": true,
  "application": {
    "applicationId": "APP_123456789",
    "status": "under_review",
    "submittedAt": "2024-01-15T10:40:00Z",
    "lastUpdated": "2024-01-16T09:00:00Z",
    "accountType": "individual",
    "currentStep": "review",
    "notes": "Application is being reviewed by our team"
  }
}
```

**Application Status Values**:
- `submitted`: Application has been submitted
- `under_review`: Application is being reviewed
- `pending_documents`: Additional documents required
- `approved`: Application has been approved
- `rejected`: Application has been rejected
- `on_hold`: Application is on hold

---

## Error Handling

### Standard Error Response Format

All error responses follow this format:

```json
{
  "success": false,
  "error": "Error message",
  "errorCode": "ERROR_CODE",
  "details": {
    // Additional error details
  }
}
```

### Common Error Codes

- `VALIDATION_ERROR`: Request validation failed
- `AUTHENTICATION_ERROR`: Authentication failed or token expired
- `AUTHORIZATION_ERROR`: User doesn't have permission
- `NOT_FOUND`: Resource not found
- `FILE_TOO_LARGE`: Uploaded file exceeds size limit
- `INVALID_FILE_TYPE`: File type not allowed
- `SESSION_EXPIRED`: Session has expired
- `DOCUMENT_VERIFICATION_FAILED`: Document verification failed
- `BIOMETRIC_VERIFICATION_FAILED`: Biometric verification failed
- `SERVER_ERROR`: Internal server error

### HTTP Status Codes

- `200 OK`: Request successful
- `201 Created`: Resource created successfully
- `400 Bad Request`: Invalid request data
- `401 Unauthorized`: Authentication required
- `403 Forbidden`: Permission denied
- `404 Not Found`: Resource not found
- `413 Payload Too Large`: File too large
- `422 Unprocessable Entity`: Validation error
- `500 Internal Server Error`: Server error
- `503 Service Unavailable`: Service temporarily unavailable

---

## Rate Limiting

API requests are rate-limited to prevent abuse:

- **Session Management**: 100 requests per minute per IP
- **Document Upload**: 10 uploads per minute per session
- **Biometric Verification**: 5 attempts per minute per session
- **Application Submission**: 3 submissions per hour per session

**Rate Limit Headers**:
```
X-RateLimit-Limit: 100
X-RateLimit-Remaining: 95
X-RateLimit-Reset: 1642234567
```

**Rate Limit Exceeded Response** (429 Too Many Requests):
```json
{
  "success": false,
  "error": "Rate limit exceeded",
  "retryAfter": 60
}
```

---

## Webhooks (Optional)

If your system supports webhooks, you can subscribe to these events:

### Application Status Changed

**Event**: `application.status_changed`

**Payload**:
```json
{
  "event": "application.status_changed",
  "applicationId": "APP_123456789",
  "status": "approved",
  "timestamp": "2024-01-20T10:00:00Z",
  "previousStatus": "under_review"
}
```

### Document Verified

**Event**: `document.verified`

**Payload**:
```json
{
  "event": "document.verified",
  "documentId": "doc_123456",
  "sessionId": "ALH_1234567890_abc123",
  "verified": true,
  "timestamp": "2024-01-15T11:00:00Z"
}
```

---

## Implementation Examples

### JavaScript/TypeScript Example

```typescript
// API Service Implementation
class OnboardingAPI {
  private baseURL: string;
  private getAuthHeaders() {
    const token = localStorage.getItem('auth_token');
    return {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json'
    };
  }

  async saveSession(sessionData: SessionData): Promise<SessionResponse> {
    const response = await fetch(`${this.baseURL}/api/onboarding/sessions`, {
      method: 'POST',
      headers: this.getAuthHeaders(),
      body: JSON.stringify(sessionData)
    });
    
    if (!response.ok) {
      throw new Error(`Failed to save session: ${response.statusText}`);
    }
    
    return response.json();
  }

  async uploadDocument(
    file: File,
    documentType: string,
    sessionId: string
  ): Promise<DocumentResponse> {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('documentType', documentType);
    formData.append('sessionId', sessionId);
    
    const response = await fetch(`${this.baseURL}/api/onboarding/documents`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${localStorage.getItem('auth_token')}`
      },
      body: formData
    });
    
    if (!response.ok) {
      throw new Error(`Failed to upload document: ${response.statusText}`);
    }
    
    return response.json();
  }

  async verifyBiometric(
    imageData: string,
    documentImageId: string,
    sessionId: string
  ): Promise<BiometricResponse> {
    const response = await fetch(`${this.baseURL}/api/onboarding/biometric`, {
      method: 'POST',
      headers: this.getAuthHeaders(),
      body: JSON.stringify({
        sessionId,
        imageData,
        documentImageId
      })
    });
    
    if (!response.ok) {
      throw new Error(`Biometric verification failed: ${response.statusText}`);
    }
    
    return response.json();
  }

  async submitApplication(
    applicationData: ApplicationData
  ): Promise<ApplicationResponse> {
    const response = await fetch(`${this.baseURL}/api/onboarding/submit`, {
      method: 'POST',
      headers: this.getAuthHeaders(),
      body: JSON.stringify(applicationData)
    });
    
    if (!response.ok) {
      throw new Error(`Failed to submit application: ${response.statusText}`);
    }
    
    return response.json();
  }
}
```

### Python Example

```python
import requests
from typing import Dict, Any

class OnboardingAPI:
    def __init__(self, base_url: str, auth_token: str):
        self.base_url = base_url
        self.headers = {
            'Authorization': f'Bearer {auth_token}',
            'Content-Type': 'application/json'
        }
    
    def save_session(self, session_data: Dict[str, Any]) -> Dict[str, Any]:
        response = requests.post(
            f'{self.base_url}/api/onboarding/sessions',
            headers=self.headers,
            json=session_data
        )
        response.raise_for_status()
        return response.json()
    
    def upload_document(
        self,
        file_path: str,
        document_type: str,
        session_id: str
    ) -> Dict[str, Any]:
        with open(file_path, 'rb') as f:
            files = {'file': f}
            data = {
                'documentType': document_type,
                'sessionId': session_id
            }
            headers = {
                'Authorization': self.headers['Authorization']
            }
            response = requests.post(
                f'{self.base_url}/api/onboarding/documents',
                headers=headers,
                files=files,
                data=data
            )
        response.raise_for_status()
        return response.json()
```

---

## Testing

### Test Endpoints

For development/testing, use these test endpoints:

```
Development: https://dev-api.example.com/api/onboarding
Staging: https://staging-api.example.com/api/onboarding
Production: https://api.example.com/api/onboarding
```

### Test Data

Use these test session IDs for development:

- `TEST_SESSION_INDIVIDUAL`: Individual account test session
- `TEST_SESSION_CORPORATE`: Corporate account test session
- `TEST_SESSION_CREDIT_CARD`: Credit card test session

---

## Security Considerations

1. **Authentication**: Always use HTTPS and validate JWT tokens
2. **File Upload**: Validate file types and sizes on server-side
3. **Rate Limiting**: Implement rate limiting to prevent abuse
4. **Data Validation**: Validate all input data server-side
5. **PII Protection**: Encrypt sensitive data at rest and in transit
6. **Session Security**: Use secure session IDs and implement session expiration
7. **CORS**: Configure CORS properly for production
8. **Input Sanitization**: Sanitize all user inputs to prevent injection attacks

---

## Support

For API support or questions:
- **Email**: api-support@example.com
- **Documentation**: https://docs.example.com/api
- **Status Page**: https://status.example.com

---

**API Version**: 1.0  
**Last Updated**: 2024  
**Maintained By**: API Team


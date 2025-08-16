# Event Booking Backend

Backend service for the Event Booking application with OTP-based phone verification.

## Technology Stack

- **Runtime**: Node.js
- **Framework**: Express.js v4.18.2
- **Language**: TypeScript v5.3.2
- **Database**: Redis v5.3.2 (via ioredis)
- **SMS Service**: Twilio v4.19.0
- **Validation**: Zod v3.22.4
- **CORS**: cors v2.8.5
- **Environment Variables**: dotenv v16.3.1

## Features

- Phone number validation (E.164 format)
- OTP generation and verification
- Redis-based OTP storage with expiry
- SMS delivery via Twilio
- Input validation using Zod
- Error handling and logging
- Health check endpoint

## Project Structure

```
backend/
├── src/
│   ├── index.ts          # Application entry point
│   ├── routes/
│   │   └── otp.ts        # OTP-related routes
│   └── services/
│       └── otp.ts        # OTP service implementation
├── package.json
├── tsconfig.json
└── .env                  # Environment variables (create from .env.example)
```

## Prerequisites

1. Node.js (v16 or higher)
2. Redis server
3. Twilio account
4. npm or yarn package manager

## Setup Instructions

1. **Install Dependencies**:

   ```bash
   npm install
   ```

2. **Redis Setup**:

   - Install Redis:

     ```bash
     # macOS (using Homebrew)
     brew install redis
     brew services start redis

     # Ubuntu
     sudo apt-get install redis-server
     sudo systemctl start redis.service
     ```

   - Verify Redis is running:
     ```bash
     redis-cli ping
     # Should return "PONG"
     ```

3. **Environment Variables**:
   Create a `.env` file in the backend directory:

   ```env
   PORT=5000
   NODE_ENV=development
   REDIS_URL=redis://localhost:6379
   TWILIO_ACCOUNT_SID=your_account_sid
   TWILIO_AUTH_TOKEN=your_auth_token
   TWILIO_PHONE_NUMBER=your_twilio_phone_number
   ```

4. **Start the Server**:

   ```bash
   # Development mode
   npm run dev

   # Production build
   npm run build
   npm start
   ```

## API Endpoints

### OTP Routes

1. **Send OTP**

   - Endpoint: `POST /api/otp/send`
   - Body:
     ```json
     {
       "phone": "+919876543210"
     }
     ```
   - Response:
     ```json
     {
       "success": true,
       "message": "OTP sent successfully"
     }
     ```

2. **Verify OTP**
   - Endpoint: `POST /api/otp/verify`
   - Body:
     ```json
     {
       "phone": "+919876543210",
       "otp": "123456"
     }
     ```
   - Response:
     ```json
     {
       "success": true,
       "message": "OTP verified successfully"
     }
     ```

## Implementation Details

### OTP Service

- **Generation**: 6-digit random number
- **Expiry**: 5 minutes
- **Storage**: Redis with key format `otp:{phone_number}`
- **Phone Validation**: E.164 format using Zod schema
- **Error Handling**: Comprehensive error messages for various scenarios

### Security Measures

1. OTP expiry after 5 minutes
2. One-time use (deleted after verification)
3. Rate limiting (TODO)
4. Phone number validation
5. Secure environment variables

## Error Handling

The API returns structured error responses:

```json
{
  "success": false,
  "message": "Specific error message"
}
```

Common error scenarios:

- Invalid phone format
- OTP expired
- Invalid OTP
- Missing required fields
- Server/SMS service errors

## Monitoring & Maintenance

1. **Health Check**:

   - Endpoint: `GET /health`
   - Monitors server status

2. **Logging**:
   - Console logging for development
   - Error logging for SMS failures

## Future Improvements

1. Implement rate limiting
2. Add request validation middleware
3. Add unit tests
4. Add API documentation (Swagger/OpenAPI)
5. Add monitoring and metrics
6. Implement backup SMS provider

# Event Booking Frontend

Modern React application for event booking with phone-based authentication.

## Technology Stack

- **Framework**: React
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Icons**: react-icons
- **Build Tool**: Create React App
- **Package Manager**: npm

## Features

### Authentication

- Phone-based OTP verification
- Email signup alternative
- Google OAuth integration (planned)
- Forgot password functionality

### Components

1. **Auth Components**:

   - Login
   - SignUp (multi-step)
   - ForgotPassword

2. **Common Components**:

   - IconInput (reusable input with icon)
   - PasswordInput (with show/hide functionality)

3. **Event Components**:
   - EventCarousel
   - HighDemandEvents
   - AllEvents
   - SuccessfulEvents

## Project Structure

```
src/
├── components/
│   ├── auth/
│   │   ├── Login.tsx
│   │   ├── SignUp.tsx
│   │   └── ForgotPassword.tsx
│   ├── common/
│   │   ├── IconInput.tsx
│   │   └── PasswordInput.tsx
│   └── events/
│       ├── EventCarousel.tsx
│       └── ...
├── styles/
│   └── tailwind.css
└── App.tsx
```

## Prerequisites

1. Node.js (v16 or higher)
2. npm or yarn
3. Backend service running (see backend/README.md)

## Setup Instructions

1. **Install Dependencies**:

   ```bash
   npm install
   ```

2. **Environment Variables**:
   Create a `.env` file in the root directory:

   ```env
   REACT_APP_API_URL=http://localhost:5000/api
   ```

3. **Start Development Server**:

   ```bash
   npm start
   ```

4. **Build for Production**:
   ```bash
   npm run build
   ```

## SignUp Flow Implementation

### 1. Phone Signup Flow

- **Step 1**: Initial Details
  - Full Name (required)
  - Email Address (required)
  - Phone Number (10 digits)
- **Step 2**: OTP Verification

  - 6-digit OTP input
  - 5-minute validity
  - Resend option (TODO)

- **Step 3**: Password Setup
  - Password (min 6 characters)
  - Confirm Password

### 2. Email Signup Flow

- Single step form with:
  - Full Name
  - Email Address
  - Password
  - Confirm Password

### 3. Google Signup (Planned)

- OAuth 2.0 integration
- Profile information retrieval

## Backend Integration

### API Integration

```typescript
const API_URL = process.env.REACT_APP_API_URL || "http://localhost:5000/api";

// Send OTP
const sendOTP = async (phone: string) => {
  const response = await fetch(`${API_URL}/otp/send`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ phone }),
  });
  return response.json();
};

// Verify OTP
const verifyOTP = async (phone: string, otp: string) => {
  const response = await fetch(`${API_URL}/otp/verify`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ phone, otp }),
  });
  return response.json();
};
```

## Form Validation

### Phone Number Validation

- 10 digits required
- Auto-formatting (TODO)
- Country code handling (+91 for India)

### Email Validation

- Format validation using regex
- Required field validation

### Password Validation

- Minimum 6 characters
- Match confirmation
- Strength indicators (TODO)

## UI Components

### IconInput

Reusable input component with:

- Icon support
- Error handling
- Custom styling
- Accessibility features

### PasswordInput

Extended IconInput with:

- Show/Hide password toggle
- Password strength meter (TODO)
- Security recommendations (TODO)

## Error Handling

1. **Form Validation Errors**:

   - Field-level error messages
   - Form-level validation
   - Real-time validation

2. **API Errors**:

   - Connection errors
   - Server errors
   - Validation errors

3. **User Feedback**:
   - Loading states
   - Success messages
   - Error notifications

## State Management

Currently using React's built-in state management:

- Local state with useState
- Form data management
- Error state handling
- Loading state management

Future improvements:

- Consider Redux/Context for global state
- Implement persistent storage
- Add session management

## Styling

Using Tailwind CSS for:

- Responsive design
- Custom color scheme
- Component styling
- Dark mode support (TODO)

## Future Improvements

1. **Authentication**:

   - Add biometric authentication
   - Implement 2FA
   - Add social login options

2. **User Experience**:

   - Add form persistence
   - Implement auto-save
   - Add progress indicators
   - Improve error messages

3. **Performance**:

   - Add lazy loading
   - Implement caching
   - Optimize bundle size

4. **Testing**:

   - Add unit tests
   - Add integration tests
   - Add E2E tests

5. **Accessibility**:
   - Add ARIA labels
   - Improve keyboard navigation
   - Add screen reader support

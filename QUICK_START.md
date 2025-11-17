# 🎯 Quick Reference - Frontend & Backend Connection

## ✅ Current Status
- ✅ Backend Server: **Running on http://localhost:3000**
- ✅ MongoDB: **Connected (Atlas Cloud)**
- ✅ CORS: **Enabled**
- ✅ Authentication: **Implemented**

## 🔗 Key URLs

| Purpose | URL |
|---------|-----|
| Home Page | `http://localhost/index.html` |
| Login Page | `http://localhost/login.html` |
| Sign Up Page | `http://localhost/signup.html` |
| **API Test** | `http://localhost/test-api.html` |
| Backend Root | `http://localhost:3000` |
| Register API | `http://localhost:3000/api/auth/register` |
| Login API | `http://localhost:3000/api/auth/login` |

## 🧪 Test Credentials (After Registration)

```
Email: testuser@example.com
Password: TestPass123
```

## 📋 Steps to Test

### 1️⃣ Test API Connection
1. Open `test-api.html`
2. Click "Test Connection"
3. ✅ Should show "Server + MongoDB Connected"

### 2️⃣ Register a User
1. On `test-api.html`, scroll to registration section
2. Click "Register User"
3. ✅ Should get success response with token

### 3️⃣ Login with User
1. On `test-api.html`, scroll to login section
2. Click "Login"
3. ✅ Should get token and user data

### 4️⃣ Use Real Pages
1. Visit `signup.html` to create account
2. Visit `login.html` to login
3. ✅ Should be redirected to home page

## 🎨 Project Structure

```
HACKATHON/
├── frontend/
│   ├── index.html           ← Home page (6 trending courses)
│   ├── login.html           ← Login page
│   ├── signup.html          ← Sign up page
│   ├── test-api.html        ← 🧪 API TEST PAGE
│   ├── home.js
│   ├── login.js
│   ├── signup.js
│   ├── courses-data.js
│   └── [other files]
│
└── backend/
    ├── server.js            ← Express server
    ├── db.js                ← MongoDB connection
    ├── .env                 ← Configuration
    ├── package.json         ← Dependencies
    ├── models/
    │   └── user.js          ← User model with hashing
    └── routes/
        ├── auth.js          ← 🔐 Login/Register routes
        ├── courses.js
        └── admin.js
```

## 🔐 API Endpoints

### Registration
```
POST /api/auth/register
Body: {
  "name": "John Doe",
  "email": "john@example.com",
  "password": "Password123",
  "confirmPassword": "Password123"
}
```

### Login
```
POST /api/auth/login
Body: {
  "email": "john@example.com",
  "password": "Password123"
}
```

### Get Profile
```
GET /api/auth/profile/:userId
```

## 🔧 Configuration Files

### Backend `.env`
```
MONGO_URI=mongodb+srv://rishankatrish2004a7_db_user:%40Raj2004@cluster0.lqsrw0u.mongodb.net/?appName=Cluster0
JWT_SECRET=learnhub_secret_key_2024_jwt
PORT=3000
```

### Frontend API URL
**All frontend files use:**
```javascript
const API_BASE_URL = 'http://localhost:3000';
const API_URL = `${API_BASE_URL}/api/auth`;
```

## 📁 Files Responsible for Connection

### Frontend
- `login.js` - Sends POST to `/api/auth/login`
- `signup.js` - Sends POST to `/api/auth/register`
- `test-api.html` - Tests all endpoints

### Backend
- `server.js` - Middleware setup (CORS, JSON)
- `routes/auth.js` - Login/Register handlers
- `models/user.js` - Password hashing & comparison

## ⚡ How It Works

1. **User visits signup.html**
   ↓
2. **Fills form & clicks Sign Up**
   ↓
3. **Frontend sends POST to backend**
   ↓
4. **Backend validates & hashes password**
   ↓
5. **Saves user to MongoDB**
   ↓
6. **Returns JWT token**
   ↓
7. **Frontend stores token in localStorage**
   ↓
8. **User redirected to home page**

## ✨ Key Features

✅ Secure password hashing (bcryptjs)
✅ JWT token authentication
✅ MongoDB Atlas cloud database
✅ CORS enabled for frontend access
✅ Error handling on both sides
✅ Email validation
✅ Remember me functionality
✅ Password strength indicator
✅ Responsive design

## 🐛 Common Issues & Fixes

| Problem | Solution |
|---------|----------|
| "Connection refused" | Backend not running - run `npm run dev` in backend folder |
| "Email already registered" | Use different email address |
| Token not saving | Check localStorage is enabled, verify login response |
| CORS error | Make sure backend is running with CORS enabled |
| "MongoDB connection failed" | Check `.env` MONGO_URI is correct |

## 🚀 Start Here

1. **Open this file:** `test-api.html`
2. **Click:** "Test Connection"
3. **Click:** "Register User"
4. **Click:** "Login"
5. **All tests pass?** ✅ Everything is connected!

---

**Backend is running on http://localhost:3000**
**MongoDB is connected via Atlas Cloud**
**Frontend is ready to communicate**

# 🎓 LearnHub - Frontend & Backend Connection Guide

## ✅ What's Been Set Up

### Backend Server
- ✅ Running on `http://localhost:3000`
- ✅ MongoDB Connected (Atlas Cloud Database)
- ✅ CORS Enabled for frontend communication
- ✅ Express.js with all required middleware

### Authentication System
- ✅ User registration with validation
- ✅ Secure password hashing (bcryptjs)
- ✅ JWT token generation
- ✅ Login functionality
- ✅ User profile retrieval

### Frontend Pages
- ✅ Login page (`login.html`)
- ✅ Sign up page (`signup.html`)
- ✅ API Testing page (`test-api.html`)

## 🚀 How to Use

### Step 1: Verify Backend is Running
The backend server should already be running. Check by visiting:
```
http://localhost:3000
```
You should see: "Server + MongoDB Connected"

### Step 2: Test API Connection
1. Open `frontend/test-api.html` in your browser
2. Click "Test Connection" to verify the backend is accessible
3. Use the form to test registration and login

### Step 3: Create a Test User
1. Go to the test page: `test-api.html`
2. Fill in the registration form:
   - Name: Test User
   - Email: testuser@example.com
   - Password: TestPass123
3. Click "Register User"
4. You should see a success response with a token

### Step 4: Test Login
1. On the test page, fill in the login form:
   - Email: testuser@example.com
   - Password: TestPass123
2. Click "Login"
3. You should receive a token and user data

### Step 5: Use Login/Sign Up Pages
1. Visit `frontend/login.html` for the login page
2. Visit `frontend/signup.html` for the registration page
3. These pages are fully integrated with the backend

## 📱 Frontend Pages

### Home Page (`index.html`)
- 🏠 Home - Shows 6 trending courses
- 📚 Courses - Shows all 13 courses with search
- 🔓 Login - Redirects to login page
- ✍️ Sign Up - Redirects to sign up page

### Login Page (`login.html`)
```
Features:
- Email and password validation
- Remember me checkbox
- Error handling
- Loading state
- Token storage
- Auto-redirect on successful login
```

### Sign Up Page (`signup.html`)
```
Features:
- Full name, email, password fields
- Password strength indicator
- Password confirmation
- Email validation
- Auto-login after registration
- Auto-redirect to home
```

### API Testing Page (`test-api.html`)
```
Features:
- Test API connection
- Test user registration
- Test user login
- Run all tests sequentially
- View API responses
- Pre-filled test data
```

## 🔧 API Endpoints

### Authentication Endpoints

#### POST `/api/auth/register`
```json
Request:
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "Password123",
  "confirmPassword": "Password123"
}

Response:
{
  "success": true,
  "message": "Registration successful",
  "token": "jwt_token_here",
  "userId": "user_id",
  "name": "John Doe",
  "email": "john@example.com"
}
```

#### POST `/api/auth/login`
```json
Request:
{
  "email": "john@example.com",
  "password": "Password123"
}

Response:
{
  "success": true,
  "message": "Login successful",
  "token": "jwt_token_here",
  "userId": "user_id",
  "name": "John Doe",
  "email": "john@example.com",
  "role": "user"
}
```

#### GET `/api/auth/profile/:userId`
```json
Response:
{
  "success": true,
  "user": {
    "_id": "user_id",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "user",
    "enrolledCourses": [],
    "createdAt": "2024-11-17T..."
  }
}
```

## 🔐 Security Features

✅ Passwords hashed with bcryptjs (10 salt rounds)
✅ JWT tokens with 7-day expiration
✅ CORS protection
✅ Input validation on both client and server
✅ Email uniqueness check
✅ Password confirmation validation
✅ Error messages that don't leak information

## 📊 Database

### MongoDB Collections
- **users** - User accounts with profile data
  - name, email, password (hashed), role, enrolledCourses, etc.

### User Schema
```
{
  name: String,
  email: String (unique),
  password: String (hashed),
  role: String (user/admin),
  profileImage: String,
  bio: String,
  enrolledCourses: Array,
  createdAt: Date,
  updatedAt: Date
}
```

## 🧪 Testing Workflow

### Option 1: Using Test Page
1. Open `test-api.html` in browser
2. Use pre-filled form data
3. Click test buttons to verify functionality

### Option 2: Using Login/Sign Up Pages
1. Go to `signup.html` and create an account
2. Fill in all required fields
3. Set a strong password
4. Account will be created and you'll be logged in
5. After login, you'll be redirected to home page

### Option 3: Using API Testing Tools
Use Postman, Insomnia, or cURL to test endpoints directly:
```bash
# Test connection
curl http://localhost:3000

# Register user
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"John","email":"john@test.com","password":"Pass123","confirmPassword":"Pass123"}'

# Login
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"john@test.com","password":"Pass123"}'
```

## 🐛 Troubleshooting

### "Connection refused" Error
**Issue**: Backend is not responding
**Solution**:
1. Check if backend is running on port 3000
2. Run `npm run dev` in the backend folder
3. Verify MongoDB connection in .env file

### "Email already registered" Error
**Issue**: User with that email already exists
**Solution**: Use a different email address or delete the user from MongoDB

### CORS Error
**Issue**: Frontend can't reach backend due to CORS
**Solution**:
1. Make sure CORS is enabled in server.js
2. Check API_URL is correct in login.js and signup.js
3. Backend and frontend must be on same domain or CORS must allow cross-origin

### Token Not Saving
**Issue**: Authentication token not storing in localStorage
**Solution**:
1. Check browser console for errors
2. Make sure localStorage is enabled
3. Verify login response includes token field

## 📝 Files Structure

```
frontend/
├── index.html              # Home page
├── login.html              # Login page
├── signup.html             # Sign up page
├── test-api.html           # API testing page
├── home.js                 # Home page functionality
├── login.js                # Login functionality
├── signup.js               # Sign up functionality
├── courses-data.js         # Course data
└── [other files]

backend/
├── server.js               # Express server
├── db.js                   # MongoDB connection
├── .env                    # Environment variables
├── package.json            # Dependencies
├── models/
│   ├── user.js             # User model with hashing
│   ├── course.js           # Course model
│   └── lesson.js           # Lesson model
└── routes/
    ├── auth.js             # Authentication routes
    ├── courses.js          # Courses routes
    └── admin.js            # Admin routes
```

## ✨ Next Steps

1. ✅ Test the API connection using `test-api.html`
2. ✅ Create a test user via sign up page
3. ✅ Login with the test user
4. ✅ View user profile data
5. 🔜 Build course enrollment functionality
6. 🔜 Add progress tracking
7. 🔜 Create admin dashboard

## 🎯 Quick Start Checklist

- [x] Backend running on port 3000
- [x] MongoDB Atlas connected
- [x] CORS enabled
- [x] Login page created
- [x] Sign up page created
- [x] API test page created
- [x] User model with password hashing
- [x] Authentication routes working
- [ ] Test user registration
- [ ] Test user login
- [ ] Test token storage
- [ ] Test profile retrieval

---

**All systems are ready! Start testing the API using `test-api.html`**

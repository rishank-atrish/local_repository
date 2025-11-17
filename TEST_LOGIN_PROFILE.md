# 🧪 Test Guide - Login/Profile/Logout Flow

## ✅ Quick Test Checklist

### Test 1: Verify Home Page Initially Shows Login & Sign Up
- [ ] Open `http://localhost/index.html`
- [ ] Navigation bar shows: Home | Courses | **Login** | **Sign Up**
- [ ] Profile & Logout buttons are NOT visible

### Test 2: Test Login Flow
1. Click "🔓 Login"
2. Go to `http://localhost/login.html`
3. Enter test credentials:
   - Email: `test@example.com`
   - Password: `Test@123`
   - [ ] Check "Remember Me"
4. Click "Login"
5. Should see success message and redirect

### Test 3: Verify Navigation Changed After Login
- [ ] Page redirects to home (index.html)
- [ ] Navigation bar now shows: Home | Courses | **Profile** | **Logout**
- [ ] Login & Sign Up buttons are gone

### Test 4: Visit Profile Page
1. Click "👤 Profile"
2. Should see Profile Page with:
   - [ ] User avatar (👤 emoji)
   - [ ] User name displayed
   - [ ] User email displayed
   - [ ] Statistics: Courses Enrolled, Completed, Certificates
   - [ ] "My Enrolled Courses" section
   - [ ] "Logout" button at bottom

### Test 5: Test Logout from Profile
1. On profile page, click "🚪 Logout"
2. Should redirect to home page
3. Navigation should change back to: Login | Sign Up
4. Profile & Logout buttons should disappear

### Test 6: Test Logout from Navigation
1. Click "🔓 Login" again and login
2. From home page, click "🚪 Logout" in navigation
3. Should redirect to home
4. Navigation should update to Login & Sign Up

### Test 7: Test "Remember Me" Feature
1. Login and check "Remember Me"
2. Logout
3. Go to Login page
4. [ ] Email should be pre-filled
5. [ ] "Remember Me" checkbox should be checked

### Test 8: Test Sign Up Flow
1. Click "✍️ Sign Up"
2. Go to signup page
3. Create new account with:
   - Name: `Test User`
   - Email: `newuser@example.com`
   - Password: `TestPass123`
   - Confirm: `TestPass123`
4. Should see success and redirect to home
5. [ ] Navigation should show Profile & Logout
6. [ ] Click Profile to verify new user data

### Test 9: Test Browser Refresh Maintains Login
1. Login successfully
2. Refresh the page (F5)
3. [ ] Should still be logged in
4. [ ] Navigation should still show Profile & Logout
5. [ ] User data should persist

### Test 10: Test Clear Browser Data
1. Login successfully
2. Open DevTools (F12) → Application → Local Storage
3. Clear all localStorage for the site
4. Refresh page
5. [ ] Should show Login & Sign Up
6. [ ] Profile & Logout should be hidden

## 🎬 Expected Behavior Summary

| Action | Expected Result |
|--------|-----------------|
| Page Load (Not Logged In) | Login & Sign Up visible; Profile & Logout hidden |
| Click Login → Submit Credentials | Redirects to home, navigation updates |
| Page Load (Logged In) | Profile & Logout visible; Login & Sign Up hidden |
| Click Profile | Shows profile page with user info |
| Click Logout (from Profile) | Redirects to home, nav updates |
| Click Logout (from Navigation) | Redirects to home, nav updates |
| Browser Refresh | Maintains login status from localStorage |
| Clear localStorage | Returns to logged-out state |

## 🐛 Troubleshooting

### Issue: Navigation doesn't update after login
**Solution**: Make sure `checkAuthStatus()` is being called
- Check browser console (F12) for errors
- Verify localStorage has `authToken` (check in DevTools → Application)

### Issue: Profile page shows no user data
**Solution**: 
- Check that username is stored: `localStorage.getItem('userName')`
- Check browser console for JavaScript errors
- Verify user logged in correctly

### Issue: Logout doesn't work
**Solution**:
- Check that `handleLogout()` function exists in home.js
- Verify `localStorage.clear()` is being called
- Check browser console for errors

### Issue: "Login/Sign Up" links don't work
**Solution**:
- Verify `showLogin()` and `showSignup()` functions exist
- Check that onclick handlers are correct
- Make sure login.html and signup.html exist

## 📝 Test Data

Use these credentials for testing:

```
Email: test@example.com
Password: Test@123
Remember Me: Yes
```

Or create a new account during signup test.

## ✅ Success Criteria

All tests pass when:
- ✅ Navigation updates based on login status
- ✅ Profile page displays user information
- ✅ Logout clears all authentication
- ✅ Data persists after refresh
- ✅ Remember Me works correctly
- ✅ No console errors appear
- ✅ Smooth redirects between pages

---

**Test Status**: Ready
**Backend Status**: Running on http://localhost:3000
**Frontend Status**: Ready for testing

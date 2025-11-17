// Login functionality and API calls

// API endpoint configuration
// Update this to match your backend server address
const API_BASE_URL = 'http://localhost:3000';
const API_URL = `${API_BASE_URL}/api/auth`;

// Handle Login Form Submission
async function handleLogin(event) {
    event.preventDefault();

    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value;
    const rememberMe = document.getElementById('rememberMe').checked;

    // Clear previous messages
    clearMessages();

    // Validate input
    if (!email || !password) {
        showError('Please fill in all fields');
        return;
    }

    if (!isValidEmail(email)) {
        showError('Please enter a valid email address');
        return;
    }

    // Show loading state
    showLoading(true);

    try {
        // Send login request to backend
        const response = await fetch(`${API_URL}/login`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                email: email,
                password: password
            })
        });

        const data = await response.json();

        if (response.ok) {
            // Login successful
            showSuccess('Login successful! Redirecting...');
            
            // Store user data and token
            if (rememberMe) {
                localStorage.setItem('rememberMe', 'true');
                localStorage.setItem('userEmail', email);
            }
            
            // Store authentication token
            localStorage.setItem('authToken', data.token);
            localStorage.setItem('userId', data.userId);
            localStorage.setItem('userName', data.name);
            
            // Initialize user data arrays
            localStorage.setItem('enrolledCourses', JSON.stringify([]));
            localStorage.setItem('completedCourses', JSON.stringify([]));
            localStorage.setItem('certificates', JSON.stringify([]));

            // Redirect to home page after 1.5 seconds
            setTimeout(() => {
                window.location.href = 'index.html';
            }, 1500);
        } else {
            // Login failed
            showError(data.message || 'Login failed. Please check your credentials.');
        }
    } catch (error) {
        console.error('Error:', error);
        showError('Connection error. Make sure the backend server is running.');
    } finally {
        showLoading(false);
    }
}

// Show error message
function showError(message) {
    const errorDiv = document.getElementById('errorMessage');
    errorDiv.textContent = message;
    errorDiv.style.display = 'block';
}

// Show success message
function showSuccess(message) {
    const successDiv = document.getElementById('successMessage');
    successDiv.textContent = message;
    successDiv.style.display = 'block';
}

// Clear all messages
function clearMessages() {
    document.getElementById('errorMessage').style.display = 'none';
    document.getElementById('successMessage').style.display = 'none';
}

// Show/hide loading state
function showLoading(isLoading) {
    const loading = document.getElementById('loading');
    const loginBtn = document.getElementById('loginBtn');

    if (isLoading) {
        loading.style.display = 'block';
        loginBtn.disabled = true;
    } else {
        loading.style.display = 'none';
        loginBtn.disabled = false;
    }
}

// Email validation
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Pre-fill email if "Remember Me" was checked
window.addEventListener('DOMContentLoaded', () => {
    if (localStorage.getItem('rememberMe') === 'true') {
        const savedEmail = localStorage.getItem('userEmail');
        if (savedEmail) {
            document.getElementById('email').value = savedEmail;
            document.getElementById('rememberMe').checked = true;
        }
    }
});

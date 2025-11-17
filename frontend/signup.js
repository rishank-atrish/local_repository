// Signup functionality and API calls

// API endpoint configuration
// Update this to match your backend server address
const API_BASE_URL = 'http://localhost:3000';
const API_URL = `${API_BASE_URL}/api/auth`;

// Handle Signup Form Submission
async function handleSignup(event) {
    event.preventDefault();

    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value;
    const confirmPassword = document.getElementById('confirmPassword').value;

    // Clear previous messages
    clearMessages();

    // Validate input
    if (!name || !email || !password || !confirmPassword) {
        showError('Please fill in all fields');
        return;
    }

    if (!isValidEmail(email)) {
        showError('Please enter a valid email address');
        return;
    }

    if (password.length < 6) {
        showError('Password must be at least 6 characters');
        return;
    }

    if (password !== confirmPassword) {
        showError('Passwords do not match');
        return;
    }

    // Show loading state
    showLoading(true);

    try {
        // Send signup request to backend
        const response = await fetch(`${API_URL}/register`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                name: name,
                email: email,
                password: password,
                confirmPassword: confirmPassword
            })
        });

        const data = await response.json();

        if (response.ok) {
            // Signup successful
            showSuccess('Account created successfully! Logging you in...');
            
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
            // Signup failed
            showError(data.message || 'Signup failed. Please try again.');
        }
    } catch (error) {
        console.error('Error:', error);
        showError('Connection error. Make sure the backend server is running.');
    } finally {
        showLoading(false);
    }
}

// Check password strength
function checkPasswordStrength() {
    const password = document.getElementById('password').value;
    const strengthLevel = document.getElementById('strengthLevel');
    const strengthText = document.getElementById('strengthText');

    let strength = 0;
    let text = '';

    if (password.length >= 6) strength++;
    if (password.match(/[a-z]/) && password.match(/[A-Z]/)) strength++;
    if (password.match(/[0-9]/)) strength++;
    if (password.match(/[!@#$%^&*]/)) strength++;

    if (strength === 0) {
        strengthLevel.className = 'strength-level';
        strengthText.textContent = '';
    } else if (strength <= 2) {
        strengthLevel.className = 'strength-level weak';
        strengthText.textContent = 'Weak';
    } else if (strength === 3) {
        strengthLevel.className = 'strength-level medium';
        strengthText.textContent = 'Medium';
    } else {
        strengthLevel.className = 'strength-level strong';
        strengthText.textContent = 'Strong';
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
    const signupBtn = document.getElementById('signupBtn');

    if (isLoading) {
        loading.style.display = 'block';
        signupBtn.disabled = true;
    } else {
        loading.style.display = 'none';
        signupBtn.disabled = false;
    }
}

// Email validation
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

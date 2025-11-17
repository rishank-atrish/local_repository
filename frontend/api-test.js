// API Configuration - Update this if your backend URL changes
const API_BASE_URL = 'http://localhost:3000';

// Test API connection
async function testApiConnection() {
    console.log('Testing API connection...');
    try {
        const response = await fetch(`${API_BASE_URL}/`);
        const data = await response.text();
        console.log('✅ API Response:', data);
        return true;
    } catch (error) {
        console.error('❌ API Connection Failed:', error.message);
        return false;
    }
}

// Test Registration
async function testRegistration() {
    console.log('\n Testing User Registration...');
    try {
        const response = await fetch(`${API_BASE_URL}/api/auth/register`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                name: 'Test User',
                email: 'testuser@example.com',
                password: 'TestPassword123',
                confirmPassword: 'TestPassword123'
            })
        });

        const data = await response.json();
        console.log('Response Status:', response.status);
        console.log('Response Data:', data);
        return response.ok;
    } catch (error) {
        console.error('❌ Registration Test Failed:', error.message);
        return false;
    }
}

// Test Login
async function testLogin() {
    console.log('\n Testing User Login...');
    try {
        const response = await fetch(`${API_BASE_URL}/api/auth/login`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                email: 'testuser@example.com',
                password: 'TestPassword123'
            })
        });

        const data = await response.json();
        console.log('Response Status:', response.status);
        console.log('Response Data:', data);
        return response.ok;
    } catch (error) {
        console.error('❌ Login Test Failed:', error.message);
        return false;
    }
}

// Run all tests
async function runAllTests() {
    console.log('===== API Testing Suite =====\n');
    
    const apiConnection = await testApiConnection();
    
    if (!apiConnection) {
        console.error('\n⚠️  Cannot proceed - API is not responding');
        return;
    }

    await testRegistration();
    await testLogin();
    
    console.log('\n===== Testing Complete =====');
}

// Export for use in Node.js
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { testApiConnection, testRegistration, testLogin, runAllTests };
}

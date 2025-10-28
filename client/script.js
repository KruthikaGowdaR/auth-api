// script.js

// The base URL for your Node.js server
const BASE_URL = 'http://localhost:3000/api/auth';
const DASHBOARD_PAGE = 'dashboard.html'; // Redirect target

const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');
const messageDisplay = document.getElementById('message');
const registerBtn = document.getElementById('register-btn');
const loginBtn = document.getElementById('login-btn');


const handleAuth = async (endpoint) => {
    const data = {
        email: emailInput.value,
        password: passwordInput.value,
        // Optional: Include role for testing purposes (e.g., set to 'admin' sometimes)
        // role: 'user' 
    };

    if (!data.email || !data.password) {
        messageDisplay.className = 'error';
        messageDisplay.textContent = 'Please enter both email and password.';
        return;
    }
    
    // Clear previous message
    messageDisplay.textContent = 'Processing...';
    messageDisplay.className = ''; 

    try {
        const response = await fetch(`${BASE_URL}/${endpoint}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        });

        const result = await response.json();
        
        if (response.ok) {
            messageDisplay.className = 'success';
            messageDisplay.textContent = result.message || `${endpoint} successful!`;

            if (endpoint === 'login' && result.token) {
                // Store the JWT and redirect after successful login
                localStorage.setItem('jwtToken', result.token);
                messageDisplay.textContent = 'Login successful! Redirecting...';
                
                // Redirect after a short delay
                setTimeout(() => {
                    window.location.href = DASHBOARD_PAGE;
                }, 500);
            } 
            
            if (endpoint === 'register') {
                // If registration is successful, encourage user to log in
                 messageDisplay.textContent = 'Registration successful! You can now log in.';
            }

        } else {
            messageDisplay.className = 'error';
            // Specific handling for 'User already registered' which points to login
            if (endpoint === 'register' && result.message && result.message.includes('already registered')) {
                messageDisplay.textContent = 'User already exists. Please use the Login button.';
            } else {
                messageDisplay.textContent = result.message || `${endpoint} failed. Please check input.`;
            }
        }
        
    } catch (error) {
        console.error('API Error:', error);
        messageDisplay.className = 'error';
        messageDisplay.textContent = 'An API error occurred. Check server status.';
    }
};

// --- Event Listeners ---
registerBtn.addEventListener('click', () => handleAuth('register'));
loginBtn.addEventListener('click', () => handleAuth('login'));

// Note: You still need the 'dashboard.html' file from the previous response for the redirection to work.
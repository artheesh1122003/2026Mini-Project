// Initialize admin credentials if not set
if (!localStorage.getItem('adminCreds')) {
    localStorage.setItem('adminCreds', JSON.stringify({
        username: 'Artheesh',
        password: 'Artheesh123'
    }));
}

// DOM Elements
const loginSection = document.getElementById('login-form-section');
const forgotSection = document.getElementById('forgot-form-section');
const otpSection = document.getElementById('otp-form-section');
const newPwdSection = document.getElementById('new-pwd-form-section');

const loginForm = document.getElementById('login-form');
const forgotForm = document.getElementById('forgot-form');
const otpForm = document.getElementById('otp-form');
const newPwdForm = document.getElementById('new-pwd-form');

// Toggle between forms
document.getElementById('show-forgot-btn').addEventListener('click', (e) => {
    e.preventDefault();
    loginSection.classList.remove('active');
    setTimeout(() => forgotSection.classList.add('active'), 300);
});

document.getElementById('show-login-btn').addEventListener('click', (e) => {
    e.preventDefault();
    forgotSection.classList.remove('active');
    setTimeout(() => loginSection.classList.add('active'), 300);
});

// Hide all errors
function hideErrors() {
    document.querySelectorAll('.error-msg').forEach(el => el.style.display = 'none');
}

// 1. Handle Login
loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    hideErrors();
    const user = document.getElementById('login-username').value;
    const pass = document.getElementById('login-password').value;
    const creds = JSON.parse(localStorage.getItem('adminCreds'));

    if (user === creds.username && pass === creds.password) {
        sessionStorage.setItem('isAdmin', 'true');
        window.location.href = 'admin.html';
    } else {
        document.getElementById('login-error').style.display = 'block';
    }
});

// 2. Handle Forgot Password Request
forgotForm.addEventListener('submit', (e) => {
    e.preventDefault();
    hideErrors();
    const user = document.getElementById('forgot-username').value;
    const creds = JSON.parse(localStorage.getItem('adminCreds'));

    if (user === creds.username) {
        forgotSection.classList.remove('active');
        setTimeout(() => otpSection.classList.add('active'), 300);
    } else {
        document.getElementById('forgot-error').style.display = 'block';
    }
});

// 3. Handle OTP Verification
otpForm.addEventListener('submit', (e) => {
    e.preventDefault();
    hideErrors();
    const otp = document.getElementById('otp-input').value;

    // Simulated real-time OTP check
    if (otp === '1234') {
        otpSection.classList.remove('active');
        setTimeout(() => newPwdSection.classList.add('active'), 300);
    } else {
        document.getElementById('otp-error').style.display = 'block';
    }
});

// 4. Handle New Password Submission
newPwdForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const newPass = document.getElementById('new-password').value;
    const creds = JSON.parse(localStorage.getItem('adminCreds'));
    
    // Update local storage
    creds.password = newPass;
    localStorage.setItem('adminCreds', JSON.stringify(creds));
    
    const successMsg = document.getElementById('pwd-success');
    successMsg.style.display = 'block';
    
    setTimeout(() => {
        newPwdSection.classList.remove('active');
        setTimeout(() => loginSection.classList.add('active'), 300);
        successMsg.style.display = 'none';
        document.getElementById('login-password').value = '';
    }, 2000);
});

const wrapper = document.querySelector('.wrapper');
const registerLink = document.querySelector('.register-link');
const loginLink = document.querySelector('.login-link');

registerLink.onclick = () => {
    wrapper.classList.add('active');
};

loginLink.onclick = () => {
    wrapper.classList.remove('active');
};

// Password Toggle Logic
const togglePasswords = document.querySelectorAll('.toggle-password');
togglePasswords.forEach(toggle => {
    toggle.addEventListener('click', function() {
        const passwordInput = this.parentElement.querySelector('input');
        if (passwordInput.type === 'password') {
            passwordInput.type = 'text';
            this.classList.replace('bx-hide', 'bx-show');
        } else {
            passwordInput.type = 'password';
            this.classList.replace('bx-show', 'bx-hide');
        }
    });
});

// Validation Logic
const loginForm = document.getElementById('loginForm');
const registerForm = document.getElementById('registerForm');

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const passRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{10,}$/; // Increased to 10 for 'stronger'

function validateField(input, errorId, condition, errorMsg) {
    const errorSpan = document.getElementById(errorId);
    const inputBox = input.parentElement;
    if (condition) {
        inputBox.classList.remove('invalid');
        errorSpan.textContent = '';
        return true;
    } else {
        inputBox.classList.add('invalid');
        errorSpan.textContent = errorMsg;
        return false;
    }
}

function validateUsername(input, errorId = 'regUserError') {
    const value = input.value;
    const errorSpan = document.getElementById(errorId);
    const inputBox = input.parentElement;

    // Check for forbidden characters first
    const forbiddenRegex = /[^a-zA-Z0-9._]/;
    if (forbiddenRegex.test(value)) {
        inputBox.classList.add('invalid');
        errorSpan.textContent = "Only '.' and '_' are allowed as special characters.";
        return false;
    }

    // Check for standard requirements
    if (value.length < 3) {
        inputBox.classList.add('invalid');
        errorSpan.textContent = "Username must be at least 3 characters.";
        return false;
    }

    if (!/\d/.test(value)) {
        inputBox.classList.add('invalid');
        errorSpan.textContent = "Suggested: Add at least one number.";
        return false;
    }

    if (!/[._]/.test(value)) {
        inputBox.classList.add('invalid');
        errorSpan.textContent = "Suggested: Include '.' or '_' character.";
        return false;
    }

    inputBox.classList.remove('invalid');
    errorSpan.textContent = "";
    return true;
}

// Login Validation
loginForm.onsubmit = (e) => {
    e.preventDefault();
    const user = document.getElementById('loginUser');
    const pass = document.getElementById('loginPassword');

    const isUserValid = validateUsername(user, 'loginUserError');
    const isPassValid = passRegex.test(pass.value);

    validateField(pass, 'loginPassError', isPassValid, 'Invalid password format');

    if (isUserValid && isPassValid) {
        alert('Login Successful!');
    }
};

// Real-time feedback
document.getElementById('loginUser').oninput = function() {
    validateUsername(this, 'loginUserError');
};
document.getElementById('loginPassword').oninput = function() {
    validateField(this, 'loginPassError', passRegex.test(this.value), 'Invalid password format');
};

// Registration Validation
registerForm.onsubmit = (e) => {
    e.preventDefault();
    const user = document.getElementById('regUser');
    const email = document.getElementById('regEmail');
    const pass = document.getElementById('regPassword');

    const isUserValid = validateUsername(user, 'regUserError');
    const isEmailValid = emailRegex.test(email.value);
    const isPassValid = passRegex.test(pass.value);

    validateField(email, 'regEmailError', isEmailValid, 'Invalid email format');
    validateField(pass, 'regPassError', isPassValid, 'Use a stronger password (Min 10 chars, Upper, Special, Num)');

    if (isUserValid && isEmailValid && isPassValid) {
        alert('Registration Successful!');
    }
};

// Real-time feedback
document.getElementById('regUser').oninput = function() {
    validateUsername(this, 'regUserError');
};
document.getElementById('regEmail').oninput = function() {
    validateField(this, 'regEmailError', emailRegex.test(this.value), 'Invalid email format');
};
document.getElementById('regPassword').oninput = function() {
    validateField(this, 'regPassError', passRegex.test(this.value), 'Min 10 chars, Upper, Special, Num');
};

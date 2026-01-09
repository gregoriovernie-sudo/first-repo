document.addEventListener('DOMContentLoaded', () => {
    const registerForm = document.querySelector('form');

    if (registerForm) {
        registerForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const inputs = registerForm.querySelectorAll('input');
            const userData = {
                fullName: inputs[0].value.trim(),
                email: inputs[1].value.trim(),
                password: inputs[2].value,
                confirmPassword: inputs[3].value
            };

            registerUser(userData);
        });
    }
});

/**
 * Handle user registration
 * @param {Object} user
 */
function registerUser(user) {

    // Empty field check
    if (!user.fullName || !user.email || !user.password || !user.confirmPassword) {
        alert("Please fill in all fields.");
        return;
    }

    // Password match check
    if (user.password !== user.confirmPassword) {
        alert("Passwords do not match!");
        return;
    }

    // Get existing users
    const existingUsers = JSON.parse(localStorage.getItem('users')) || [];

    // Duplicate email check
    const isDuplicate = existingUsers.some(u => u.email === user.email);
    if (isDuplicate) {
        alert("This email is already registered.");
        return;
    }

    // Remove confirmPassword before saving
    const { confirmPassword, ...userToSave } = user;

    existingUsers.push(userToSave);
    localStorage.setItem('users', JSON.stringify(existingUsers));

    alert("Registration successful!");
    window.location.href = 'index.html';
}

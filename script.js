document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.getElementById('login-form');
    
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault(); 
        
        const username = document.getElementById('username').value;
        const password = document.getElementById('password').value;

        if (username && password) {
            alert('Login successful!'); 
            // Here you would typically send data to a server for authentication.
            console.log(`Username: ${username}, Password: ${password}`);
        } else {
            alert('Please enter both username and password.');
        }
    });

    // You could add similar listeners for the social login buttons
    const googleBtn = document.querySelector('.google-btn');
    const facebookBtn = document.querySelector('.facebook-btn');

    googleBtn.addEventListener('click', () => {
        alert('Redirecting to Google for sign-up...');
        // Add your Google Sign-In logic here
    });

    facebookBtn.addEventListener('click', () => {
        alert('Redirecting to Facebook for sign-up...');
        // Add your Facebook Sign-In logic here
    });
});
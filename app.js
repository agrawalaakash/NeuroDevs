console.log("Working Fine")
const MODEL_URL = 'path/to/your/model.json';
const model = await tf.loadLayersModel(MODEL_URL);

document.addEventListener('DOMContentLoaded', () => {
    // Select the login button and the login form
    const loginButton = document.querySelector('.login-button');
    const loginForm = document.querySelector('.login-form');

    // Add a click event listener to the login button
    if (loginButton && loginForm) {
        loginButton.addEventListener('click', () => {
            // Check the current display style of the form
            if (loginForm.style.display === 'block') {
                // If it's visible, hide it
                loginForm.style.display = 'none';
            } else {
                // If it's hidden, show it
                loginForm.style.display = 'block';
            }
        });
    }

    // You can keep the existing code for the chatbot icon if you have it
    const botIcon = document.getElementById('bot-icon');
    if (botIcon) {
        botIcon.addEventListener('click', () => {
            alert('Chatbot will open here!');
        });
    }

    // Check if TensorFlow is loaded
    if (typeof tf !== 'undefined') {
        console.log('TensorFlow.js is loaded successfully!');
    } else {
        console.log('TensorFlow.js failed to load.');
    }
});


const signupForm = document.getElementById('sign-up-form');

//Listen for form submission
signupForm.addEventListener('submit',function(event){
    //Prevent page refresh
    event.preventDefault();

//Get user inputs
const username = document.getElementById('username').value;
const email = document.getElementById('email').value;
const password = document.getElementById('password').value;
const ConfirmPassword = document.getElementById('confirm-password').value;

//Validation 1: check if email is valid
if(!isValidEmail(email)) {
    alert('Email is not valid');
    return;//Stop execution
}

//Validation 2: check if password is 8 characters or longer
if(password.length<8){
    alert('Password must be at least 8 characters');
    return;
}

//Validation 3: check if passwords match
if(password !== ConfirmPassword){
    alert('Passwords do not match')
    return;
}

//If all validations pass
alert('Sign up successful!')

// Email validation function - MUST BE DEFINED!
function isValidEmail(email) {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailPattern.test(email);
}

})


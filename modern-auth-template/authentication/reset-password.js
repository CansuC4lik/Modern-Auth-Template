const form = document.getElementById('reset-password-form');
const password = document.getElementById('password1');
const password2 = document.getElementById('password2');

form.addEventListener('submit',e =>{
    e.preventDefault();
    validateInputs();
});

const setError = (element, message) => {
    const inputControl = element.parentElement;
    const errorDisplay = inputControl.querySelector('.error');
    errorDisplay.innerText= message;
    inputControl.classList.add('error');
    inputControl.classList.remove('success');
}

const setSuccess = element => {
    const inputControl = element.parentElement;
    const errorDisplay = inputControl.querySelector('.error');
    errorDisplay.innerText = '';
    inputControl.classList.add('success');
    inputControl.classList.remove('error');
};

const validateInputs = () => {
    const passwordValue = password.value.trim();
    const password2Value = password2.value.trim();
    let success = true;

    if(passwordValue === ''){
        setError(password,'Password is required');
        success = false;
    }else if (passwordValue.length < 8){
        setError(password, 'Password must be at least 8 character.')
        success = false;
    }else{
        setSuccess(password);
    }

    if(password2Value === ''){
        setError(password2,'Please confirm your password');
        success = false;
    }else if (password2Value !== passwordValue){
        setError(password2,"Password doesn't match");
        success = false;
    }else{
        setSuccess(password2);
    }
    return success;
};
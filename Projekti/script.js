


const passwordInput = document.getElementById("password");
const togglePassword = document.getElementById("togglePassword");

if (passwordInput && togglePassword) {

    togglePassword.addEventListener("click", function() {

        if (passwordInput.type === "password") {

            passwordInput.type = "text";
            togglePassword.textContent = "Fshih";

        } else {

            passwordInput.type = "password";
            togglePassword.textContent = "Shfaq";

        }

    });

}




const loginForm = document.getElementById("login-form");

if (loginForm) {

    loginForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const email = document.getElementById("email").value.trim();
        const password = document.getElementById("password").value;
        const message = document.getElementById("loginMessage");

        const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

        if (email === "" || password === "") {

            message.textContent = "Ju lutem plotësoni të gjitha fushat!";
            message.className = "error-message";

        } else if (!emailPattern.test(email)) {

            message.textContent = "Email-i nuk është në formatin e duhur!";
            message.className = "error-message";

        } else if (password.length < 6) {

            message.textContent = "Fjalëkalimi duhet të ketë së paku 6 karaktere!";
            message.className = "error-message";

        } else {

            message.textContent = "Të dhënat u plotësuan në formatin e duhur!";
            message.className = "success-message";

        }

    });

}


const registerPassword = document.getElementById("register-password");
const confirmPassword = document.getElementById("confirm-password");

const showPasswordButtons = document.querySelectorAll(
    '.show-password[data-target]'
);

showPasswordButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        const targetId = button.getAttribute("data-target");
        const passwordField = document.getElementById(targetId);

        if (passwordField.type === "password") {

            passwordField.type = "text";
            button.textContent = "Fshih";

        } else {

            passwordField.type = "password";
            button.textContent = "Shfaq";

        }

    });

});


const registerForm = document.getElementById("register-form");

if (registerForm) {

    registerForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const fullname = document.getElementById("fullname").value.trim();
        const email = document.getElementById("register-email").value.trim();
        const phone = document.getElementById("phone").value.trim();
        const gender = document.getElementById("gjinia").value;

        const password = registerPassword.value;
        const confirmPasswordValue = confirmPassword.value;

        const message = document.getElementById("registerMessage");

        if (
            fullname === "" ||
            email === "" ||
            phone === "" ||
            gender === "" ||
            password === "" ||
            confirmPasswordValue === ""
        ) {

            message.textContent = "Ju lutem plotësoni të gjitha fushat!";
            message.className = "error-message";

        }

        else if (password.length < 6) {

            message.textContent = "Fjalëkalimi duhet të ketë së paku 6 karaktere!";
            message.className = "error-message";

        }

        else if (password !== confirmPasswordValue) {

            message.textContent = "Fjalëkalimet nuk përputhen!";
            message.className = "error-message";

        }

        else {

            message.textContent = "Regjistrimi u krye me sukses!";
            message.className = "success-message";

            registerForm.reset();

            showPasswordButtons.forEach(function(button) {
                button.textContent = "Shfaq";
            });

        }

    });

}

const form = document.getElementById("form");
const email = document.getElementById("email");
const password = document.getElementById("password");

form.addEventListener("submit", function (event) {
    let emailInput = email.value;
    let passwordInput = password.value;
    event.preventDefault();
    let user = {
        email: emailInput,
        password: passwordInput,
    };
    console.log(user);
})

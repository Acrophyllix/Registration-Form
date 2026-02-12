const form = document.getElementById("registerForm");
const firstName = document.getElementById("firstName");
const lastName = document.getElementById("lastName");
const password = document.getElementById("password");
const confirmPassword = document.getElementById("confirmPassword");

const formCard = document.getElementById("formCard");
const successCard = document.getElementById("successCard");

function lettersOnly(input) {
    input.value = input.value.replace(/[^a-zA-Z ]/g, "");
}

firstName.addEventListener("input", () => lettersOnly(firstName));
lastName.addEventListener("input", () => lettersOnly(lastName));

form.addEventListener("submit", function (e) {
    e.preventDefault();

    let valid = true;

    if (password.value !== confirmPassword.value) {
        confirmPassword.nextElementSibling.style.display = "block";
        valid = false;
    } else {
        confirmPassword.nextElementSibling.style.display = "none";
    }

    if (valid) {
        formCard.classList.add("d-none");
        successCard.classList.remove("d-none");
        form.reset();
    }
});

function resetForm() {
    successCard.classList.add("d-none");
    formCard.classList.remove("d-none");
}

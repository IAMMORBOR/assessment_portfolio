
const form = document.getElementById("contactForm");

const nameErrorMessage = document.querySelector(".name-error-message");
const phoneErrorMessage = document.querySelector(".phone-error-message");
const emailErrorMessage = document.querySelector(".email-error-message");
const messageErrorMessage = document.querySelector(".message-error-message");
const subjectErrorMessage = document.querySelector(".subject-error-message");

form.addEventListener("submit", function (e) {
    let isValid = true;

    const name = form.name.value.trim();
    const phone = form.phone.value.trim();
    const email = form.email.value.trim();
    const message = form.message.value.trim();
    const subject = form.message.value.trim();

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    // NAME
    if (name === "") {
        nameErrorMessage.textContent = "Name is required.";
        nameErrorMessage.style.display = "block";
        isValid = false;
    } else {
        nameErrorMessage.style.display = "none";
    }

    // PHONE
    if (phone === "") {
        phoneErrorMessage.textContent = "Phone number is required.";
        phoneErrorMessage.style.display = "block";
        isValid = false;
    } else {
        phoneErrorMessage.style.display = "none";
    }

    // EMAIL
    if (email === "") {
        emailErrorMessage.textContent = "Email address is required.";
        emailErrorMessage.style.display = "block";
        isValid = false;
    } else if (!emailPattern.test(email)) {
        emailErrorMessage.textContent = "Please enter a valid email address.";
        emailErrorMessage.style.display = "block";
        isValid = false;
    } else {
        emailErrorMessage.style.display = "none";
    }

    // MESSAGE
    if (subject === "") {
        subjectErrorMessage.textContent = "subject is required.";
        subjectErrorMessage.style.display = "block";
        isValid = false;
    } else {
        subjectErrorMessage.style.display = "none";
    }

    if (message === "") {
        messageErrorMessage.textContent = "Message is required.";
        messageErrorMessage.style.display = "block";
        isValid = false;
    } else if (message.length < 10) {
        messageErrorMessage.textContent = "Message must be at least 10 characters.";
        messageErrorMessage.style.display = "block";
        isValid = false;
    } else {
        messageErrorMessage.style.display = "none";
    }

    // FINAL CHECK
    if (!isValid) {
        e.preventDefault();
    }
});

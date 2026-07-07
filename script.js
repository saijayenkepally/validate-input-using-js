const form = document.getElementById("contactForm");

form.addEventListener("submit", function (e) {

    e.preventDefault();

    // Input fields
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const subject = document.getElementById("subject").value.trim();
    const message = document.getElementById("message").value.trim();

    // Error fields
    const nameError = document.getElementById("nameError");
    const emailError = document.getElementById("emailError");
    const phoneError = document.getElementById("phoneError");
    const subjectError = document.getElementById("subjectError");
    const messageError = document.getElementById("messageError");
    const successMessage = document.getElementById("successMessage");

    // Clear previous messages
    nameError.textContent = "";
    emailError.textContent = "";
    phoneError.textContent = "";
    subjectError.textContent = "";
    messageError.textContent = "";
    successMessage.textContent = "";

    let valid = true;

    // Name Validation
    if (name === "") {
        nameError.textContent = "Name is required.";
        valid = false;
    } else if (name.length < 3) {
        nameError.textContent = "Name must contain at least 3 characters.";
        valid = false;
    }

    // Email Validation
    const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

    if (email === "") {
        emailError.textContent = "Email is required.";
        valid = false;
    } else if (!email.match(emailPattern)) {
        emailError.textContent = "Enter a valid email address.";
        valid = false;
    }

    // Phone Validation
    const phonePattern = /^[0-9]{10}$/;

    if (phone === "") {
        phoneError.textContent = "Phone number is required.";
        valid = false;
    } else if (!phone.match(phonePattern)) {
        phoneError.textContent = "Phone number must contain exactly 10 digits.";
        valid = false;
    }

    // Subject Validation
    if (subject === "") {
        subjectError.textContent = "Subject is required.";
        valid = false;
    }

    // Message Validation
    if (message === "") {
        messageError.textContent = "Message is required.";
        valid = false;
    } else if (message.length < 20) {
        messageError.textContent = "Message should contain at least 20 characters.";
        valid = false;
    }

    // Success
    if (valid) {
        successMessage.textContent = "✅ Your message has been sent successfully!";

        form.reset();
    }

});
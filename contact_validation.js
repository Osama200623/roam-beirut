// ==========================================================================
// Name Validation
// ==========================================================================
function validateName() {
    var idText = document.getElementById('name');
    var idLabel = document.getElementById('name-error');

    if (idText.value.search(/^[A-Za-z ]{2,}$/) == -1) {
        //if input is invalid
        idText.style.borderColor = "red";
        idLabel.style.color = "orange";
        idLabel.innerHTML = "Name must be at least 2 letters and shouldn't contain any numbers or symbols.";
        idLabel.style.display = "block";
        return false;
    }
    else {
        //if input is valid
        idText.style.borderColor = "green";
        idLabel.style.color = "black";
        idLabel.innerHTML = "";
        idLabel.style.display = "none";
        return true;
    }
}

// ==========================================================================
// Email Validation
// ==========================================================================
function validateEmail() {
    var idText = document.getElementById('email');
    var idLabel = document.getElementById('email-error');

    if (idText.value.search(/^[^\s@]+@[^\s@]+\.[^\s@]+$/) == -1) {
        //if input is invalid
        idText.style.borderColor = "red";
        idLabel.style.color = "orange";
        idLabel.innerHTML = "Please enter a valid email address.";
        idLabel.style.display = "block";
        return false;
    }
    else {
        //if input is valid
        idText.style.borderColor = "green";
        idLabel.style.color = "black";
        idLabel.innerHTML = "";
        idLabel.style.display = "none";
        return true;
    }
}

// ==========================================================================
// Subject Validation
// ==========================================================================
function validateSubject() {
    var idText = document.getElementById('subject');
    var idLabel = document.getElementById('subject-error');

    if (idText.value.search(/^.+$/) == -1) {
        //if input is invalid
        idText.style.borderColor = "red";
        idLabel.style.color = "orange";
        idLabel.innerHTML = "Subject is required.";
        idLabel.style.display = "block";
        return false;
    }
    else {
        //if input is invalid
        idText.style.borderColor = "green";
        idLabel.style.color = "black";
        idLabel.innerHTML = "";
        idLabel.style.display = "none";
        return true;
    }
}

// ==========================================================================
// Message Validation
// ==========================================================================
function validateMessage() {
    var idText = document.getElementById('message');
    var idLabel = document.getElementById('message-error');

    if (idText.value.search(/^[\s\S]{10,999}$/) == -1) {
        idText.style.borderColor = "red";
        idLabel.style.color = "orange";
        idLabel.innerHTML = "Message must be at least 10 characters and less than 1000.";
        idLabel.style.display = "block";
        return false;
    }
    else {
        idText.style.borderColor = "green";
        idLabel.style.color = "black";
        idLabel.innerHTML = "";
        idLabel.style.display = "none";
        return true;
    }
}

// ==========================================================================
// Form Submission Handler
// ==========================================================================
var form = document.getElementById("contact-form");

form.addEventListener("submit", function (event) {
    var isNameValid = validateName();
    var isEmailValid = validateEmail();
    var isSubjectValid = validateSubject();
    var isMessageValid = validateMessage();

    //if all inputs are true and i clicked the submit button
    var isValid = isNameValid && isEmailValid && isSubjectValid && isMessageValid;

    if (!isValid) {
        //prevent the form from submitting in case of invalid information
        event.preventDefault();
    }
    // If valid, the form submits naturally via POST to contact.php
});

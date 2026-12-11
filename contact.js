
// Get the contact form
document.getElementById("contactForm").addEventListener("submit", function(event) {

    // Stop the form from refreshing the page
    event.preventDefault();

    // Get the information entered by the visitor
    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let phone = document.getElementById("phone").value;

    // Check that the information is entered
    if (name.trim() === "" || email.trim() === "" || phone.trim() === "") {
        document.getElementById("formMessage").textContent =
            "Please complete all fields.";
        return;
    }

    // Check the phone number
    let phonePattern = /^[0-9()+\-\s]{7,20}$/;

    if (!phonePattern.test(phone)) {
        document.getElementById("formMessage").textContent =
            "Please enter a valid phone number.";
        return;
    }

    // Display a confirmation message
    document.getElementById("formMessage").textContent =
        "Thank you, " + name + "! We received your information. " +
        "Kings Martial Arts will contact you back as soon as we can.";

    // Clear the form
    document.getElementById("contactForm").reset();

});

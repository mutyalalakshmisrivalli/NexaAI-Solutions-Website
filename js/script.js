
// NexaAI Solutions - JavaScript

console.log("NexaAI Solutions website loaded successfully!");

// Contact Form Functionality

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    // Get form values
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const subject = document.getElementById("subject").value.trim();
    const message = document.getElementById("message").value.trim();

    // Validate form fields
    if (name === "" || email === "" || subject === "" || message === "") {

        alert("Please fill in all the fields.");

        return;

    }

    // Validate email format
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {

        alert("Please enter a valid email address.");

        return;

    }

    // Display success message
    alert(
        "Thank you, " + name + "!\n\n" +
        "Your message has been submitted successfully.\n" +
        "Our team will get back to you soon."
    );

    // Clear the form
    contactForm.reset();

    console.log("Contact form demo submitted successfully!");

});

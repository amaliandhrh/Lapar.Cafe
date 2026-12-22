
document.addEventListener("DOMContentLoaded", function () {

    const contactForm = document.getElementById("contact-form");
    const contactSuccess = document.getElementById("contact-success");
    const contactReset = document.getElementById("contact-reset");

    if (!contactForm) return;


    // SUBMIT CONTACT FORM

    contactForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const name = document.getElementById("contact-name").value.trim();
        const email = document.getElementById("contact-email").value.trim();
        const subject = document.getElementById("contact-subject").value;
        const message = document.getElementById("contact-message").value.trim();


        // VALIDATION

        if (!name || !email || !subject || !message) {
            alert("Please complete all required fields.");
            return;
        }


        const contactMessage = {

            name: name,
            email: email,
            subject: subject,
            message: message,
            date: new Date().toLocaleString()

        };


        // SAVE MESSAGE TO LOCAL STORAGE

        try {

            const savedMessages = JSON.parse(
                localStorage.getItem("laparContactMessages") || "[]"
            );

            savedMessages.push(contactMessage);

            localStorage.setItem(
                "laparContactMessages",
                JSON.stringify(savedMessages)
            );


            // SHOW SUCCESS MESSAGE

            contactForm.hidden = true;
            contactSuccess.hidden = false;

            contactSuccess.scrollIntoView({
                behavior: "smooth",
                block: "center"
            });

        }

        catch (error) {

            alert("Unable to save your message in this browser. Please try again.");

        }

    });



    // SEND ANOTHER MESSAGE

    if (contactReset) {

        contactReset.addEventListener("click", function () {

            contactForm.reset();

            contactForm.hidden = false;
            contactSuccess.hidden = true;

            contactForm.scrollIntoView({
                behavior: "smooth",
                block: "center"
            });

        });

    }

});

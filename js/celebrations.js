
document.addEventListener("DOMContentLoaded", () => {

    // =========================================
    // ELEMENTS
    // =========================================

    const celebrationForm = document.getElementById("celebration-form");

    const bookingDate = document.getElementById("booking-date");

    const bookingSuccess = document.getElementById("booking-success");

    const bookingFormWrapper = document.querySelector(
        ".booking-form-wrapper"
    );

    const resetButton = document.getElementById("booking-reset-btn");


    // =========================================
    // SET MINIMUM BOOKING DATE
    // =========================================

    function setMinimumDate() {

        if (!bookingDate) return;

        const today = new Date();

        const year = today.getFullYear();
        const month = String(today.getMonth() + 1).padStart(2, "0");
        const day = String(today.getDate()).padStart(2, "0");

        const minimumDate = `${year}-${month}-${day}`;

        bookingDate.min = minimumDate;
    }

    setMinimumDate();


    // =========================================
    // FORMAT DATE
    // =========================================

    function formatDate(dateValue) {

        const date = new Date(dateValue + "T00:00:00");

        return date.toLocaleDateString("en-MY", {
            day: "numeric",
            month: "long",
            year: "numeric"
        });
    }


    // =========================================
    // FORM SUBMISSION
    // =========================================

    if (celebrationForm) {

        celebrationForm.addEventListener("submit", function(event) {

            event.preventDefault();

            // Get form values
            const customerName = document
                .getElementById("booking-name")
                .value.trim();

            const customerPhone = document
                .getElementById("booking-phone")
                .value.trim();

            const customerEmail = document
                .getElementById("booking-email")
                .value.trim();

            const celebrationType = document
                .getElementById("celebration-type")
                .value;

            const selectedDate = bookingDate.value;

            const selectedTime = document
                .getElementById("booking-time")
                .value;

            const guestCount = document
                .getElementById("guest-count")
                .value;

            const budget = document
                .getElementById("booking-budget")
                .value;

            const specialRequest = document
                .getElementById("booking-request")
                .value.trim();


            // =================================
            // VALIDATION
            // =================================

            if (!customerName || !customerPhone ||
                !celebrationType || !selectedDate ||
                !selectedTime || !guestCount) {

                alert("Please complete all required fields.");
                return;
            }

            // Phone number validation
            const phonePattern = /^[0-9+\-\s]{8,15}$/;

            if (!phonePattern.test(customerPhone)) {
                alert("Please enter a valid phone number.");
                return;
            }

            // Email validation
            if (customerEmail) {

                const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

                if (!emailPattern.test(customerEmail)) {
                    alert("Please enter a valid email address.");
                    return;
                }
            }

            // Date validation
            const today = new Date();
            today.setHours(0, 0, 0, 0);

            const chosenDate = new Date(selectedDate + "T00:00:00");

            if (chosenDate < today) {
                alert("Please select today or a future date.");
                return;
            }

            // Guest validation
            const guests = Number(guestCount);

            if (!Number.isInteger(guests) || guests < 1 || guests > 100) {
                alert("Please enter a guest count between 1 and 100.");
                return;
            }


            // =================================
            // CREATE BOOKING DATA
            // =================================

            const bookingReference =
                "CELE-" + Date.now().toString().slice(-8);

            const bookingData = {

                reference: bookingReference,

                customerName: customerName,
                customerPhone: customerPhone,
                customerEmail: customerEmail,

                celebrationType: celebrationType,

                bookingDate: selectedDate,
                formattedDate: formatDate(selectedDate),

                bookingTime: selectedTime,

                guestCount: guests,

                budget: budget,

                specialRequest: specialRequest,

                status: "Pending Confirmation",

                submittedAt: new Date().toISOString()

            };


            // =================================
            // SAVE BOOKING TO LOCAL STORAGE
            // =================================

            try {

                let savedBookings = JSON.parse(
                    localStorage.getItem("laparCelebrationBookings")
                ) || [];

                savedBookings.push(bookingData);

                localStorage.setItem(
                    "laparCelebrationBookings",
                    JSON.stringify(savedBookings)
                );

            } catch (error) {

                alert(
                    "Unable to save your booking in this browser. Please check your browser storage."
                );

                return;
            }


            // =================================
            // SHOW SUCCESS MESSAGE
            // =================================

            if (bookingFormWrapper) {

                const form = bookingFormWrapper.querySelector(
                    ".celebration-form"
                );

                if (form) {
                    form.hidden = true;
                }
            }

            if (bookingSuccess) {

                bookingSuccess.hidden = false;

                bookingSuccess.scrollIntoView({
                    behavior: "smooth",
                    block: "center"
                });

                // Add booking reference to success message
                const referenceText = document.createElement("p");

                referenceText.className = "booking-reference";

                referenceText.textContent =
                    "Your Booking Reference: " + bookingReference;

                bookingSuccess.appendChild(referenceText);
            }

            console.log("Celebration Booking Saved:", bookingData);

        });

    }


    // =========================================
    // MAKE ANOTHER BOOKING
    // =========================================

    if (resetButton) {

        resetButton.addEventListener("click", () => {

            if (celebrationForm) {
                celebrationForm.reset();
            }

            if (bookingSuccess) {
                bookingSuccess.hidden = true;

                const referenceText = bookingSuccess.querySelector(
                    ".booking-reference"
                );

                if (referenceText) {
                    referenceText.remove();
                }
            }

            if (celebrationForm) {
                celebrationForm.hidden = false;
            }

            setMinimumDate();

            document.getElementById("booking-section").scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

        });

    }

});

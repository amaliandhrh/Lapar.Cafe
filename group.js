
/* =========================================
   #LAPAR CAFE - GROUP MEMBERS
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    const memberCards = document.querySelectorAll(".member-card");

    const modal = document.getElementById("member-modal");
    const closeButton = document.getElementById("modal-close");

    const modalName = document.getElementById("modal-name");
    const modalRole = document.getElementById("modal-role");
    const modalStudentId = document.getElementById("modal-student-id");
    const modalGroup = document.getElementById("modal-group");
    const modalBio = document.getElementById("modal-bio");
    const modalContribution = document.getElementById("modal-contribution");


    // OPEN MEMBER POPUP
    memberCards.forEach(function (card) {

        const button = card.querySelector(".member-button");

        button.addEventListener("click", function () {

            modalName.textContent = card.dataset.name;
            modalRole.textContent = card.dataset.role;
            modalStudentId.textContent = card.dataset.studentId;
            modalGroup.textContent = card.dataset.group;
            modalBio.textContent = card.dataset.bio;
            modalContribution.textContent = card.dataset.contribution;

            modal.classList.add("active");

            document.body.style.overflow = "hidden";

        });

    });


    // CLOSE POPUP
    function closeModal() {

        modal.classList.remove("active");

        document.body.style.overflow = "";

    }


    closeButton.addEventListener("click", closeModal);


    // CLOSE WHEN CLICKING OUTSIDE THE BOX
    modal.addEventListener("click", function (event) {

        if (event.target === modal) {
            closeModal();
        }

    });


    // CLOSE USING ESCAPE KEY
    document.addEventListener("keydown", function (event) {

        if (event.key === "Escape" && modal.classList.contains("active")) {
            closeModal();
        }

    });

});

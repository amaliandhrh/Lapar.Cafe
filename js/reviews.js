/* =========================================
   #LAPAR CAFE - CUSTOMER REVIEWS
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    const reviewGrid = document.getElementById("reviewGrid");
    const searchInput = document.getElementById("reviewSearch");
    const filterButtons = document.querySelectorAll(".filter-btn");
    const sortSelect = document.getElementById("reviewSort");
    const reviewCount = document.getElementById("reviewCount");
    const emptyMessage = document.getElementById("reviewsEmpty");

    const reviewForm = document.getElementById("customerReviewForm");
    const nameInput = document.getElementById("customerName");
    const ratingInput = document.getElementById("customerRating");
    const commentInput = document.getElementById("customerComment");
    const photoInput = document.getElementById("customerPhoto");
    const photoPreview = document.getElementById("photoPreview");
    const formMessage = document.getElementById("reviewFormMessage");

    const lightbox = document.getElementById("reviewLightbox");
    const lightboxImage = document.getElementById("lightboxImage");
    const lightboxCaption = document.getElementById("lightboxCaption");
    const lightboxClose = document.getElementById("lightboxClose");

    if (!reviewGrid) return;

    const STORAGE_KEY = "laparCustomerReviews";

    let selectedRating = "all";


    /* =====================================
       CREATE REVIEW CARD
    ===================================== */

    function createReviewCard(review) {

        const card = document.createElement("article");
        card.className = "customer-review-card";
        card.dataset.rating = String(review.rating);

        const imageContainer = document.createElement("div");
        imageContainer.className = "customer-review-image";

        if (review.photo) {

            const img = document.createElement("img");
            img.src = review.photo;
            img.alt = "Photo shared by " + review.name;

            imageContainer.appendChild(img);

            img.addEventListener("click", function () {
                openLightbox(review.photo, review.name);
            });

        } else {

            imageContainer.classList.add("review-no-photo");

            const noPhoto = document.createElement("span");
            noPhoto.textContent = "NO PHOTO";
            imageContainer.appendChild(noPhoto);

        }

        const content = document.createElement("div");
        content.className = "customer-review-content";

        const top = document.createElement("div");
        top.className = "review-card-top";

        const avatar = document.createElement("div");
        avatar.className = "review-avatar";
        avatar.textContent = review.name.charAt(0).toUpperCase();

        const identity = document.createElement("div");

        const reviewerName = document.createElement("h3");
        reviewerName.textContent = review.name;

        const date = document.createElement("p");
        date.className = "review-date";
        date.textContent = review.date || "Recently";

        identity.appendChild(reviewerName);
        identity.appendChild(date);

        top.appendChild(avatar);
        top.appendChild(identity);

        const stars = document.createElement("div");
        stars.className = "review-stars";
        stars.textContent =
            "★".repeat(review.rating) +
            "☆".repeat(5 - review.rating);

        stars.setAttribute(
            "aria-label",
            review.rating + " out of 5 stars"
        );

        const comment = document.createElement("p");
        comment.className = "review-comment";
        comment.textContent = review.comment;

        const source = document.createElement("span");
        source.className = "review-source";
        source.textContent = "Customer Review";

        content.appendChild(top);
        content.appendChild(stars);
        content.appendChild(comment);
        content.appendChild(source);

        card.appendChild(imageContainer);
        card.appendChild(content);

        return card;
    }


    /* =====================================
       LOAD SAVED CUSTOMER REVIEWS
    ===================================== */

    function loadSavedReviews() {

        try {

            const savedReviews = JSON.parse(
                localStorage.getItem(STORAGE_KEY) || "[]"
            );

            savedReviews.forEach(function (review) {
                const card = createReviewCard(review);
                card.dataset.userReview = "true";
                reviewGrid.prepend(card);
            });

        } catch (error) {

            console.error("Unable to load saved reviews:", error);

        }

    }

    loadSavedReviews();


    /* =====================================
       SEARCH, FILTER AND SORT
    ===================================== */

    function updateReviews() {

        const cards = Array.from(
            reviewGrid.querySelectorAll(".customer-review-card")
        );

        const searchTerm = searchInput.value.toLowerCase().trim();

        let visibleCards = [];

        cards.forEach(function (card) {

            const cardText = card.innerText.toLowerCase();
            const cardRating = card.dataset.rating;

            const matchesSearch = cardText.includes(searchTerm);

            const matchesRating =
                selectedRating === "all" ||
                cardRating === selectedRating;

            const shouldShow = matchesSearch && matchesRating;

            card.classList.toggle("is-hidden", !shouldShow);

            if (shouldShow) {
                visibleCards.push(card);
            }

        });


        /* SORT REVIEWS */

        const sortValue = sortSelect.value;

        if (sortValue === "high") {

            visibleCards.sort(function (a, b) {
                return Number(b.dataset.rating) -
                       Number(a.dataset.rating);
            });

        } else if (sortValue === "low") {

            visibleCards.sort(function (a, b) {
                return Number(a.dataset.rating) -
                       Number(b.dataset.rating);
            });

        } else {

            visibleCards.sort(function (a, b) {

                if (a.dataset.userReview === "true" &&
                    b.dataset.userReview !== "true") return -1;

                if (b.dataset.userReview === "true" &&
                    a.dataset.userReview !== "true") return 1;

                return cards.indexOf(a) - cards.indexOf(b);

            });

        }


        visibleCards.forEach(function (card) {
            reviewGrid.appendChild(card);
        });


        reviewCount.textContent =
            "Showing " + visibleCards.length +
            " of " + cards.length + " reviews";

        emptyMessage.hidden = visibleCards.length !== 0;

    }


    searchInput.addEventListener("input", updateReviews);

    filterButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            filterButtons.forEach(function (btn) {
                btn.classList.remove("active");
            });

            button.classList.add("active");

            selectedRating = button.dataset.filter;

            updateReviews();

        });

    });

    sortSelect.addEventListener("change", updateReviews);


    /* =====================================
       PHOTO PREVIEW
    ===================================== */

    photoInput.addEventListener("change", function () {

        photoPreview.replaceChildren();

        const file = photoInput.files[0];

        if (!file) return;

        if (!file.type.startsWith("image/")) {
            formMessage.textContent = "Please select an image file.";
            photoInput.value = "";
            return;
        }

        if (file.size > 1.5 * 1024 * 1024) {
            formMessage.textContent =
                "Please choose an image smaller than 1.5MB.";

            photoInput.value = "";
            return;
        }

        const reader = new FileReader();

        reader.onload = function (event) {

            const preview = document.createElement("img");
            preview.src = event.target.result;
            preview.alt = "Review photo preview";

            photoPreview.appendChild(preview);

            formMessage.textContent = "";

        };

        reader.readAsDataURL(file);

    });


    /* =====================================
       SUBMIT CUSTOMER REVIEW
    ===================================== */

    reviewForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const name = nameInput.value.trim();
        const rating = Number(ratingInput.value);
        const comment = commentInput.value.trim();
        const file = photoInput.files[0];

        if (!name || !rating || !comment) {

            formMessage.textContent =
                "Please complete your name, rating and review.";

            return;

        }

        if (rating < 1 || rating > 5) {
            formMessage.textContent = "Please select a valid rating.";
            return;
        }

        if (file && file.size > 1.5 * 1024 * 1024) {

            formMessage.textContent =
                "Your photo must be smaller than 1.5MB.";

            return;

        }


        function saveReview(photoData) {

            const newReview = {
                id: Date.now(),
                name: name,
                rating: rating,
                comment: comment,
                photo: photoData,
                date: new Date().toLocaleDateString("en-MY", {
                    day: "numeric",
                    month: "short",
                    year: "numeric"
                })
            };


            try {

                const savedReviews = JSON.parse(
                    localStorage.getItem(STORAGE_KEY) || "[]"
                );

                savedReviews.unshift(newReview);

                localStorage.setItem(
                    STORAGE_KEY,
                    JSON.stringify(savedReviews)
                );


                /* ADD REVIEW TO WEBSITE IMMEDIATELY */

                const newCard = createReviewCard(newReview);

                newCard.dataset.userReview = "true";

                reviewGrid.prepend(newCard);


                /* RESET FILTERS AND SEARCH */

                searchInput.value = "";
                selectedRating = "all";
                sortSelect.value = "featured";

                filterButtons.forEach(function (button) {

                    button.classList.toggle(
                        "active",
                        button.dataset.filter === "all"
                    );

                });


                updateReviews();

                reviewForm.reset();
                photoPreview.replaceChildren();

                formMessage.textContent =
                    "Thank you! Your review has been added successfully.";

                reviewGrid.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });

            } catch (error) {

                formMessage.textContent =
                    "Unable to save your review. Please try a smaller photo or remove the photo.";

            }

        }


        if (file) {

            const reader = new FileReader();

            reader.onload = function (event) {
                saveReview(event.target.result);
            };

            reader.onerror = function () {
                formMessage.textContent =
                    "Unable to read your photo. Please try again.";
            };

            reader.readAsDataURL(file);

        } else {

            saveReview(null);

        }

    });


    /* =====================================
       IMAGE LIGHTBOX
    ===================================== */

    function openLightbox(imageSrc, caption) {

        if (!imageSrc) return;

        lightboxImage.src = imageSrc;
        lightboxCaption.textContent = caption;

        lightbox.classList.add("active");
        lightbox.setAttribute("aria-hidden", "false");

        document.body.style.overflow = "hidden";

    }


    document.querySelectorAll(
        ".customer-review-image img"
    ).forEach(function (img) {

        img.addEventListener("click", function () {

            const card = img.closest(".customer-review-card");
            const reviewer = card.querySelector(".review-card-top h3");

            openLightbox(img.src, reviewer.textContent);

        });

    });


    function closeLightbox() {

        lightbox.classList.remove("active");
        lightbox.setAttribute("aria-hidden", "true");

        document.body.style.overflow = "";

    }

    lightboxClose.addEventListener("click", closeLightbox);

    lightbox.addEventListener("click", function (event) {

        if (event.target === lightbox) {
            closeLightbox();
        }

    });

    document.addEventListener("keydown", function (event) {

        if (event.key === "Escape") {
            closeLightbox();
        }

    });


    /* INITIAL DISPLAY */

    updateReviews();

});
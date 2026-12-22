
// =========================================
// #LAPAR CAFE - GLOBAL JAVASCRIPT
// Mobile Navigation + Back to Top
// =========================================

(function () {
    "use strict";
    

    // MOBILE NAVIGATION
    var menuButton = document.querySelector(".menu-toggle");
    var navigation = document.querySelector(".main-nav");

    if (menuButton && navigation) {
        menuButton.addEventListener("click", function () {
            var isOpen = navigation.classList.toggle("open");

            menuButton.setAttribute(
                "aria-expanded",
                isOpen ? "true" : "false"
            );

            menuButton.setAttribute(
                "aria-label",
                isOpen ? "Close navigation" : "Open navigation"
            );
        });

        var navLinks = navigation.querySelectorAll("a");

        for (var i = 0; i < navLinks.length; i++) {
            navLinks[i].addEventListener("click", function () {
                navigation.classList.remove("open");
                menuButton.setAttribute("aria-expanded", "false");
                menuButton.setAttribute("aria-label", "Open navigation");
            });
        }
    }


    // BACK TO TOP BUTTON

    var backToTop = document.createElement("button");

    backToTop.id = "backToTop";
    backToTop.className = "back-to-top";
    backToTop.type = "button";
    backToTop.innerHTML = "↑";
    backToTop.setAttribute("aria-label", "Back to top");
    backToTop.setAttribute("title", "Back to top");

    document.body.appendChild(backToTop);

    // Show button after scrolling
    window.addEventListener("scroll", function () {
        if (window.scrollY > 350) {
            backToTop.classList.add("show");
        } else {
            backToTop.classList.remove("show");
        }
    });

    // Smooth scroll to top
    backToTop.addEventListener("click", function () {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });

}());
/* =========================================
   HOMEPAGE VIDEO SOUND CONTROL
========================================= */

const heroVideo = document.getElementById("heroVideo");
const soundToggle = document.getElementById("soundToggle");
const soundIcon = document.getElementById("soundIcon");
const soundText = document.getElementById("soundText");

if (heroVideo && soundToggle) {

    // Cuba autoplay dengan bunyi dahulu
    heroVideo.muted = false;

    heroVideo.play().then(() => {

        // Autoplay dengan bunyi berjaya
        soundIcon.textContent = "🔊";
        soundText.textContent = "ON";

    }).catch(() => {

        // Browser block autoplay dengan bunyi
        heroVideo.muted = true;

        soundIcon.textContent = "🔇";
        soundText.textContent = "ON";

    });

    // Butang ON / OFF
    soundToggle.addEventListener("click", function () {

        heroVideo.muted = !heroVideo.muted;

        if (heroVideo.muted) {
            soundIcon.textContent = "🔇";
            soundText.textContent = "OFF";
        } else {
            soundIcon.textContent = "🔊";
            soundText.textContent = "ON";
        }

    });

}

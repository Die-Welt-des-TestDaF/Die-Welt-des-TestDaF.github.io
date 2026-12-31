/*
=========================================
Die Welt des TestDaF
Version 1.0
app.js
=========================================
*/

// ================================
// Application
// ================================

const App = {

    version: "1.0",

    init() {

        console.log("Die Welt des TestDaF");

        this.currentYear();

        this.cardAnimation();

        this.registerButtons();

    },

    // Footer Year
    currentYear() {

        const footer = document.querySelector("footer p");

        if (!footer) return;

        footer.innerHTML =
            "© " + new Date().getFullYear() + " Die Welt des TestDaF";

    },

    // Card Hover Animation
    cardAnimation() {

        const cards = document.querySelectorAll(".card");

        cards.forEach(card => {

            card.addEventListener("mouseenter", () => {

                card.style.transform = "translateY(-8px)";

            });

            card.addEventListener("mouseleave", () => {

                card.style.transform = "";

            });

        });

    },

    // Buttons
    registerButtons() {

        const buttons = document.querySelectorAll(".button");

        buttons.forEach(button => {

            button.addEventListener("click", function () {

                if (button.classList.contains("disabled")) {

                    event.preventDefault();

                    alert("Diese Aufgabe wird bald veröffentlicht.");

                }

            });

        });

    }

};


// ================================
// Start App
// ================================

document.addEventListener("DOMContentLoaded", () => {

    App.init();

});

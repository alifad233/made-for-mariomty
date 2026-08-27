"use strict";


/* =====================================
   LOGIN
===================================== */

const loginForm = document.getElementById("loginForm");
const loginPage = document.getElementById("loginPage");
const mainWebsite = document.getElementById("mainWebsite");
const loginMessage = document.getElementById("loginMessage");


/* ================================
   SECRET LOGIN
================================ */

const correctUsername = "princess";
const correctPassword = "123456";


/* ================================
   LOGIN SUBMIT
================================ */

if (loginForm) {

    loginForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const username =
            document.getElementById("username").value.trim();

        const password =
            document.getElementById("password").value;


        if (
            username === correctUsername &&
            password === correctPassword
        ) {

            /* Save login */
            localStorage.setItem("loggedIn", "true");

            loginMessage.textContent =
                "Welcome to your little world ♡";


            loginPage.style.transition =
                "1s ease";

            loginPage.style.opacity =
                "0";


            setTimeout(function () {

                loginPage.classList.add("hidden");

                if (mainWebsite) {
                    mainWebsite.classList.remove("hidden");
                }

                window.scrollTo({
                    top: 0,
                    behavior: "instant"
                });

            }, 1000);


        } else {

            loginMessage.textContent =
                "Hmm... that's not the secret password 👀♡";


            const card =
                document.querySelector(".login-card");


            if (card) {

                card.animate(
                    [
                        { transform: "translateX(0)" },
                        { transform: "translateX(-8px)" },
                        { transform: "translateX(8px)" },
                        { transform: "translateX(-5px)" },
                        { transform: "translateX(5px)" },
                        { transform: "translateX(0)" }
                    ],
                    {
                        duration: 400
                    }
                );

            }

        }

    });

}


/* =====================================
   KEEP USER LOGGED IN
===================================== */

if (
    localStorage.getItem("loggedIn") === "true"
) {

    if (loginPage) {
        loginPage.classList.add("hidden");
    }

    if (mainWebsite) {
        mainWebsite.classList.remove("hidden");
    }

}


/* =====================================
   MOODS
===================================== */

const moodCards =
    document.querySelectorAll(".mood-card");


const moodModal =
    document.getElementById("moodModal");


const closeMood =
    document.getElementById("closeMood");


const modalCartoon =
    document.getElementById("modalCartoon");


const modalRealImage =
    document.getElementById("modalRealImage");


const modalTitle =
    document.getElementById("modalTitle");


const modalDescription =
    document.getElementById("modalDescription");


/* =====================================
   MOOD DATA
===================================== */

const moods = {

    angry: {

        cartoon:
            "angry cartoon.jpeg",

        real:
            "angry her.jpeg",

        title:
            "Yep... That's You 😤♡",

        description:
            "Okay okay... I definitely recognize this one 😂"

    },


    cute: {

        cartoon:
            "cuteee.jpeg",

        real:
            "cuteee.jpeg",

        title:
            "Okay... You're Too Cute 🥹♡",

        description:
            "The cartoon actually got pretty close."

    },


    usual: {

        cartoon:
            "cartoon usualyy.jpeg",

        real:
            "cuteee.jpeg",

        title:
            "Just You ♡",

        description:
            "My favorite version is simply... you."

    }

};


/* =====================================
   OPEN MOOD
===================================== */

moodCards.forEach(function (card) {

    card.addEventListener("click", function () {

        const mood =
            card.dataset.mood;

        const selectedMood =
            moods[mood];


        if (!selectedMood || !moodModal) {
            return;
        }


        if (modalCartoon) {

            modalCartoon.src =
                selectedMood.cartoon;

        }


        if (modalRealImage) {

            modalRealImage.src =
                selectedMood.real;

        }


        if (modalTitle) {

            modalTitle.textContent =
                selectedMood.title;

        }


        if (modalDescription) {

            modalDescription.textContent =
                selectedMood.description;

        }


        moodModal.classList.remove("hidden");

        document.body.style.overflow =
            "hidden";

    });

});


/* =====================================
   CLOSE MOOD
===================================== */

function closeMoodModal() {

    if (moodModal) {

        moodModal.classList.add("hidden");

    }

    document.body.style.overflow = "";

}


if (closeMood) {

    closeMood.addEventListener(
        "click",
        closeMoodModal
    );

}


if (moodModal) {

    moodModal.addEventListener(
        "click",
        function (event) {

            if (event.target === moodModal) {

                closeMoodModal();

            }

        }
    );

}


/* =====================================
   LOVE LETTER
===================================== */

const openLetter =
    document.getElementById("openLetter");


const closeLetter =
    document.getElementById("closeLetter");


const letterPaper =
    document.getElementById("letterPaper");


if (openLetter && letterPaper) {

    openLetter.addEventListener(
        "click",
        function () {

            letterPaper.classList.remove(
                "hidden"
            );


            letterPaper.scrollIntoView({
                behavior: "smooth",
                block: "center"
            });

        }
    );

}


if (closeLetter && letterPaper) {

    closeLetter.addEventListener(
        "click",
        function () {

            letterPaper.classList.add(
                "hidden"
            );

        }
    );

}


/* =====================================
   ESCAPE KEY
===================================== */

document.addEventListener(
    "keydown",
    function (event) {

        if (event.key !== "Escape") {
            return;
        }


        /* Close mood */

        if (
            moodModal &&
            !moodModal.classList.contains("hidden")
        ) {

            closeMoodModal();

        }


        /* Close letter */

        if (
            letterPaper &&
            !letterPaper.classList.contains("hidden")
        ) {

            letterPaper.classList.add(
                "hidden"
            );

        }

    }
);


/* =====================================
   VIDEO
===================================== */

const reasonVideo =
    document.querySelector(
        ".video-reason-card video"
    );


if (reasonVideo) {

    reasonVideo.addEventListener(
        "error",
        function () {

            console.log(
                "Video could not be loaded. Check the file name and folder."
            );

        }
    );

}


/* =====================================
   PAGE LOAD
===================================== */

window.addEventListener(
    "load",
    function () {

        window.scrollTo(
            0,
            0
        );

    }
);
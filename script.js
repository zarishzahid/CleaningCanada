/* =====================================================
   CLEANING CANADA
   JAVASCRIPT
===================================================== */


/* =====================================================
   MOBILE MENU
===================================================== */

const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");

menuToggle.addEventListener("click", () => {
    nav.classList.toggle("active");
});

document.querySelectorAll(".nav a").forEach(link => {
    link.addEventListener("click", () => {
        nav.classList.remove("active");
    });
});


/* =====================================================
   STICKY HEADER
===================================================== */

const header = document.getElementById("header");

window.addEventListener("scroll", () => {

    if (window.scrollY > 30) {
        header.classList.add("scrolled");
    } else {
        header.classList.remove("scrolled");
    }

});


/* =====================================================
   SCROLL REVEAL ANIMATION
===================================================== */

const revealElements = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver(
    entries => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                revealObserver.unobserve(entry.target);
            }

        });

    },
    {
        threshold: 0.12
    }
);

revealElements.forEach(element => {
    revealObserver.observe(element);
});


/* =====================================================
   ANIMATED COUNTERS
===================================================== */

const counters = document.querySelectorAll(".counter");

const counterObserver = new IntersectionObserver(
    entries => {

        entries.forEach(entry => {

            if (!entry.isIntersecting) return;

            const counter = entry.target;
            const target = Number(counter.dataset.target);

            let current = 0;
            const duration = 1600;
            const increment = target / (duration / 16);

            const updateCounter = () => {

                current += increment;

                if (current < target) {

                    counter.textContent = Math.floor(current).toLocaleString();

                    requestAnimationFrame(updateCounter);

                } else {

                    counter.textContent = target.toLocaleString();

                }

            };

            updateCounter();

            counterObserver.unobserve(counter);

        });

    },
    {
        threshold: 0.5
    }
);

counters.forEach(counter => {
    counterObserver.observe(counter);
});


/* =====================================================
   BEFORE / AFTER SLIDER
===================================================== */

const comparisonRange = document.getElementById("comparisonRange");
const beforeImage = document.getElementById("beforeImage");
const comparisonSlider = document.getElementById("comparisonSlider");

function updateComparison(value) {

    beforeImage.style.width = `${value}%`;

    comparisonSlider.style.left = `${value}%`;

}


comparisonRange.addEventListener("input", event => {

    updateComparison(event.target.value);

});


/* =====================================================
   BEFORE / AFTER MOUSE SUPPORT
===================================================== */

const comparison = document.querySelector(".comparison");

let isDragging = false;

comparison.addEventListener("mousedown", () => {
    isDragging = true;
});

window.addEventListener("mouseup", () => {
    isDragging = false;
});

comparison.addEventListener("mousemove", event => {

    if (!isDragging) return;

    const rect = comparison.getBoundingClientRect();

    let percentage =
        ((event.clientX - rect.left) / rect.width) * 100;

    percentage = Math.max(0, Math.min(100, percentage));

    comparisonRange.value = percentage;

    updateComparison(percentage);

});


/* =====================================================
   BEFORE / AFTER TOUCH SUPPORT
===================================================== */

comparison.addEventListener(
    "touchmove",
    event => {

        const touch = event.touches[0];
        const rect = comparison.getBoundingClientRect();

        let percentage =
            ((touch.clientX - rect.left) / rect.width) * 100;

        percentage = Math.max(0, Math.min(100, percentage));

        comparisonRange.value = percentage;

        updateComparison(percentage);

    },
    {
        passive: true
    }
);


/* =====================================================
   FAQ ACCORDION
===================================================== */

const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach(item => {

    const question = item.querySelector(".faq-question");
    const answer = item.querySelector(".faq-answer");

    question.addEventListener("click", () => {

        faqItems.forEach(otherItem => {

            if (otherItem !== item) {

                otherItem.classList.remove("active");

                const otherAnswer =
                    otherItem.querySelector(".faq-answer");

                otherAnswer.style.maxHeight = null;

            }

        });


        item.classList.toggle("active");


        if (item.classList.contains("active")) {

            answer.style.maxHeight =
                answer.scrollHeight + "px";

        } else {

            answer.style.maxHeight = null;

        }

    });

});


/* =====================================================
   QUOTE FORM
===================================================== */

const quoteForm = document.getElementById("quoteForm");
const formSuccess = document.getElementById("formSuccess");

quoteForm.addEventListener("submit", event => {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const service = document.getElementById("service").value;

    if (!name || !email || !phone || !service) {

        alert("Please complete all required fields.");

        return;

    }

    formSuccess.classList.add("show");

    quoteForm.reset();

    setTimeout(() => {
        formSuccess.classList.remove("show");
    }, 6000);

});


/* =====================================================
   BACK TO TOP
===================================================== */

const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", () => {

    if (window.scrollY > 500) {

        backToTop.classList.add("show");

    } else {

        backToTop.classList.remove("show");

    }

});


backToTop.addEventListener("click", () => {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});


/* =====================================================
   PREVENT EMPTY SOCIAL LINKS FROM JUMPING
===================================================== */

document.querySelectorAll('a[href="#"]').forEach(link => {

    link.addEventListener("click", event => {
        event.preventDefault();
    });

});


/* =====================================================
   CURRENT YEAR
===================================================== */

const currentYear = new Date().getFullYear();

document.querySelector(".footer-bottom p").innerHTML =
    `© ${currentYear} Cleaning Canada. All Rights Reserved.`;
    
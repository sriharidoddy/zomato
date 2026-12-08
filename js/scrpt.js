// =========================
// LOCATION INPUT
// =========================

const locationInput = document.getElementById("location");
const foodCards = document.querySelectorAll(".food-card");
const navigationLinks = document.querySelectorAll("header ul li a");


// =========================
// LOCATION INPUT EFFECT
// =========================

locationInput.addEventListener("input", function () {

    if (this.value.trim() !== "") {
        this.style.borderColor = "#e23744";
    } else {
        this.style.borderColor = "#eeeeee";
    }

});


// =========================
// ENTER KEY
// =========================

locationInput.addEventListener("keydown", function (event) {

    if (event.key === "Enter") {

        const location = this.value.trim();

        if (location === "") {
            showToast("Please enter your delivery location 📍");
        } else {
            showToast("Location entered: " + location + " 📍");
        }

    }

});


// =========================
// TOAST MESSAGE
// =========================

function showToast(message) {

    const oldToast = document.querySelector(".toast-message");

    if (oldToast) {
        oldToast.remove();
    }

    const toast = document.createElement("div");

    toast.className = "toast-message";
    toast.textContent = message;

    document.body.appendChild(toast);

    setTimeout(() => {
        toast.classList.add("show");
    }, 10);

    setTimeout(() => {

        toast.classList.remove("show");

        setTimeout(() => {
            toast.remove();
        }, 400);

    }, 3000);

}


// =========================
// NAVIGATION EFFECTS
// =========================

navigationLinks.forEach(link => {

    link.addEventListener("mouseenter", function () {
        this.style.transform = "translateY(-3px)";
    });

    link.addEventListener("mouseleave", function () {
        this.style.transform = "translateY(0)";
    });

    link.addEventListener("click", function (event) {

        if (this.getAttribute("href") === "") {
            event.preventDefault();
            showToast("This feature will be available soon 🚀");
        }

    });

});


// =========================
// FOOD CARD SCROLL ANIMATION
// =========================

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("visible");

            observer.unobserve(entry.target);

        }

    });

}, {
    threshold: 0.15
});


foodCards.forEach(card => {
    observer.observe(card);
});


console.log("Food delivery website loaded successfully 🍔");
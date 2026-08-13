// ==============================
// DAY 07 - JAVASCRIPT
// ==============================

// Button Event + DOM Manipulation

const button = document.getElementById("clickBtn");
const message = document.getElementById("message");

button.addEventListener("click", function () {

    message.textContent = "Great! You just triggered a JavaScript event 🚀";

    button.innerHTML = "Interaction Completed ✓";
});


// ==============================
// SCROLL TO TOP
// ==============================

const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", function () {

    if (window.scrollY > 400) {
        topBtn.style.display = "flex";
        topBtn.style.alignItems = "center";
        topBtn.style.justifyContent = "center";
    } 
    else {
        topBtn.style.display = "none";
    }

});


topBtn.addEventListener("click", function () {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});
// --- 1. Automatic Slideshow (photo1.jpg, photo2.jpg, photo3.jpg) ---
let slideIndex = 0;

function showSlides() {
    let slides = document.getElementsByClassName("slide");
    for (let i = 0; i < slides.length; i++) {
        slides[i].style.display = "none";
    }
    slideIndex++;
    if (slideIndex > slides.length) {
        slideIndex = 1;
    }
    slides[slideIndex - 1].style.display = "block";
    setTimeout(showSlides, 3000);
}

showSlides();

// --- 2. Volunteer Progress Bar, Reset, and Full Capacity Check ---
let progress = 0;
const joinBtn = document.getElementById("join");
const resetBtn = document.getElementById("reset");
const bar = document.getElementById("bar");
const statusMsg = document.getElementById("status-msg");

joinBtn.addEventListener("click", function () {
    if (progress < 100) {
        progress += 10;
        bar.style.width = progress + "%";
        bar.textContent = progress + "%";
    }
    if (progress === 100) {
        statusMsg.textContent = "Registration full!";
        joinBtn.disabled = true;
    }
});

resetBtn.addEventListener("click", function () {
    progress = 0;
    bar.style.width = "0%";
    bar.textContent = "0%";
    statusMsg.textContent = "";
    joinBtn.disabled = false;
});

// --- 3. Independent FAQ Accordion Toggle ---
const collapsibleBtns = document.querySelectorAll(".collapsible");

collapsibleBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
        const panel = this.nextElementSibling;
        if (panel.style.display === "block") {
            panel.style.display = "none";
        } else {
            panel.style.display = "block";
        }
    });
});
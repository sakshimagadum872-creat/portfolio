const gradients = [
    "linear-gradient(135deg, #bd519e, #48c6ef)",
    "linear-gradient(135deg, #e78b8b, #026025)",
    "linear-gradient(135deg, #1dd1a1, #54a0ff)",
    "linear-gradient(135deg, #522c9e, #0a7a7a)",
    "linear-gradient(135deg, #d37654, #a8bc59)"
];

let i = 0;

// Auto background change
function changeBackground() {
    document.body.style.background = gradients[i];
    i = (i + 1) % gradients.length;
}

// change every 4 seconds
setInterval(changeBackground, 4000);

// initial load
changeBackground();


// smooth scroll
function scrollToSection(id) {
    document.getElementById(id).scrollIntoView({ behavior: "smooth" });
}
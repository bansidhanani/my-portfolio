// Welcome Message
alert("Welcome to My Portfolio Website!");

// Navigation Menu
function home() {
    document.getElementById("home").scrollIntoView();
}

function about() {
    document.getElementById("about").scrollIntoView();
}

function services() {
    document.getElementById("services").scrollIntoView();
}

function portfolio() {
    document.getElementById("portfolio").scrollIntoView();
}

function contact() {
    document.getElementById("contact").scrollIntoView();
}

// Contact Form Message
document.getElementById("contactForm").addEventListener("submit", function(event) {
    event.preventDefault();

    alert("Thank you for contacting me!");

    this.reset();
});

// Console Message
console.log("My Portfolio Website is Working!");
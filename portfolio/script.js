// 🌙 THEME TOGGLE
const toggle = document.getElementById("theme-toggle");
const body = document.body;
const label = document.getElementById("theme-label");

toggle.onclick = () => {
    body.classList.toggle("dark");
    label.textContent = body.classList.contains("dark") ? "Light" : "Dark";
};


// 🔗 NAV ACTIVE LINK
const links = document.querySelectorAll(".nav-link");
links.forEach(link => {
    link.addEventListener("click", () => {
        links.forEach(l => l.classList.remove("active"));
        link.classList.add("active");
    });
});


// 💌 EMAIL + PHONE POPUP OPEN / CLOSE

// EMAIL
const emailBtn = document.getElementById("email-btn");
const emailPopup = document.getElementById("email-popup");
const closeEmailBtn = document.getElementById("close-popup");

// PHONE
const phoneBtn = document.getElementById("phone-btn");
const phonePopup = document.getElementById("phone-popup");
const closePhoneBtn = document.getElementById("close-phone-popup");

// OPEN
emailBtn.onclick = () => emailPopup.style.display = "flex";
phoneBtn.onclick = () => phonePopup.style.display = "flex";

// CLOSE BUTTON
closeEmailBtn.onclick = () => emailPopup.style.display = "none";
closePhoneBtn.onclick = () => phonePopup.style.display = "none";

// CLOSE WHEN CLICK OUTSIDE
window.onclick = (e) => {
    if(e.target == emailPopup) emailPopup.style.display = "none";
    if(e.target == phonePopup) phonePopup.style.display = "none";
};


// 🚀 EMAILJS INITIALIZE
(function(){
    emailjs.init("VgF2olg9WCslkaB48"); // your public key
})();


// 📩 SEND EMAIL FROM POPUP FORM
document.querySelector(".popup-box form")
.addEventListener("submit", function(e){
    e.preventDefault();

    emailjs.sendForm(
        "service_1uc37bk",
        "template_98txbla",
        this
    ).then(() => {
        alert("Message sent successfully 💌");
        this.reset();
        popup.style.display = "none";
    }, (error) => {
        alert("Failed to send 😢");
        console.log(error);
    });
});
// hamburger add
const hamburger = document.getElementById("hamburger");
const navbar = document.getElementById("navbar");

hamburger.addEventListener("click", () => {
    navbar.classList.toggle("active");
});


function openModal(imageSrc) {
    document.getElementById("certificateModal").style.display = "flex";
    document.getElementById("certificateImage").src = imageSrc;
}

function closeModal() {
    document.getElementById("certificateModal").style.display = "none";
}

window.onclick = function(event) {
    const modal = document.getElementById("certificateModal");

    if (event.target == modal) {
        modal.style.display = "none";
    }
}



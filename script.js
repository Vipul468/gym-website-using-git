// 🚀 Join Button
function joinNow() {
    alert("Welcome to Vipul Fitness Gym 💪🔥");
}

// 📞 Contact Button
function contactMsg() {
    alert("Thank you Vipul! We will contact you soon 📞");
}

// 🌿 Smooth Scroll (Professional Touch)
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", function (e) {
        e.preventDefault();

        document.querySelector(this.getAttribute("href")).scrollIntoView({
            behavior: "smooth"
        });
    });
});

// 🔥 Navbar Shadow on Scroll
window.addEventListener("scroll", function () {
    const navbar = document.querySelector(".navbar");

    if (window.scrollY > 50) {
        navbar.style.boxShadow = "0px 4px 10px rgba(0,0,0,0.5)";
    } else {
        navbar.style.boxShadow = "none";
    }
});

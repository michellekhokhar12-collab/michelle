
// =====================================
// MICHELLE'S PORTFOLIO
// JavaScript - Interactive Features
// =====================================


// 1. AVATAR MOUSE TRACKING

const avatar = document.querySelector(".avatar-placeholder");

document.addEventListener("mousemove", function(event) {

    if (!avatar) return;

    const rect = avatar.getBoundingClientRect();

    const avatarCenterX = rect.left + rect.width / 2;
    const avatarCenterY = rect.top + rect.height / 2;

    const mouseX = event.clientX;
    const mouseY = event.clientY;

    const distanceX = mouseX - avatarCenterX;
    const distanceY = mouseY - avatarCenterY;

    const angle = Math.atan2(distanceY, distanceX);

    const moveX = Math.cos(angle) * 5;
    const moveY = Math.sin(angle) * 5;

    avatar.style.setProperty("--eye-x", moveX + "px");
    avatar.style.setProperty("--eye-y", moveY + "px");

});


// 2. SMOOTH SCROLL FOR NAVIGATION

const navigationLinks = document.querySelectorAll(
    '.nav-links a, .logo, .nav-button, .hero-buttons a'
);

navigationLinks.forEach(function(link) {

    link.addEventListener("click", function(event) {

        const targetId = link.getAttribute("href");

        if (!targetId || !targetId.startsWith("#")) return;

        const targetSection = document.querySelector(targetId);

        if (targetSection) {
            event.preventDefault();

            targetSection.scrollIntoView({
                behavior: "smooth"
            });
        }

    });

});


// 3. FOOTER YEAR

const footer = document.querySelector(".footer");

if (footer) {

    const yearText = footer.querySelectorAll("p")[1];

    if (yearText) {
        yearText.textContent =
            "© " + new Date().getFullYear() +
            " Michelle Khokhar. All rights reserved.";
    }

}

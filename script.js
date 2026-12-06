
// =====================================
// MICHELLE'S PORTFOLIO
// JavaScript - Interactive Features
// =====================================


// =====================================
// 1. INTERACTIVE AVATAR
// =====================================

const avatar = document.querySelector(".avatar-placeholder");
const avatarImage = document.getElementById("interactive-avatar");

if (avatar && avatarImage) {

    const poses = [
        "avatar-center.png",
        "avatar-blink.png",
        "avatar-eyes-left.png",
        "avatar-eyes-right.png",
        "avatar-head-left.png",
        "avatar-head-right.png"
    ];

    // Preload all avatar images
    poses.forEach(function(file) {
        const image = new Image();
        image.src = file;
    });

    let targetPose = "avatar-center.png";
    let displayedPose = "avatar-center.png";
    let isBlinking = false;
    let swapTimer;

    avatarImage.style.transition = "opacity 180ms ease";

    // Change avatar pose smoothly
    function displayPose(file) {

    if (displayedPose === file) return;

    clearTimeout(swapTimer);

    const nextImage = new Image();

    nextImage.onload = function() {
        avatarImage.src = file;
        displayedPose = file;
    };

    nextImage.src = file;
}

    function setTargetPose(file) {
        targetPose = file;

        if (!isBlinking) {
            displayPose(file);
        }
    }

    
// Follow the cursor only when it is near the avatar
document.addEventListener("mousemove", function(event) {

    const rect = avatar.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const distance = event.clientX - centerX;

    const interactionRange = 320;

    if (Math.abs(distance) > interactionRange) {
        setTargetPose("avatar-center.png");
    } else if (distance < -rect.width * 0.45) {
        setTargetPose("avatar-head-left.png");
    } else if (distance < -rect.width * 0.12) {
        setTargetPose("avatar-eyes-left.png");
    } else if (distance > rect.width * 0.45) {
        setTargetPose("avatar-head-right.png");
    } else if (distance > rect.width * 0.12) {
        setTargetPose("avatar-eyes-right.png");
    } else {
        setTargetPose("avatar-center.png");
    }

});
    
    // Return to centre when cursor leaves the browser
    window.addEventListener("mouseout", function(event) {
        if (!event.relatedTarget) {
            setTargetPose("avatar-center.png");
        }
    });

    // Occasional natural blink
    function scheduleBlink() {

        const delay = 2000 + Math.random() * 500;

        setTimeout(function() {

            isBlinking = true;
            displayPose("avatar-blink.png");

            setTimeout(function() {
                isBlinking = false;
                displayPose(targetPose);
                scheduleBlink();
            }, 180);

        }, delay);
    }

    scheduleBlink();
}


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

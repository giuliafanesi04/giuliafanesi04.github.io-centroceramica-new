
const hamburger = document.getElementById("hamburger");
const closeMenu = document.getElementById("close-menu");
const sideMenu = document.getElementById("side-menu");
const overlay = document.getElementById("menu-overlay");

function openMenu() {
    sideMenu.classList.add("active");
    overlay.classList.add("active");
    hamburger.setAttribute("aria-expanded", "true");
}

function closeSideMenu() {
    sideMenu.classList.remove("active");
    overlay.classList.remove("active");
    hamburger.setAttribute("aria-expanded", "false");
}

hamburger.addEventListener("click", openMenu);
closeMenu.addEventListener("click", closeSideMenu);
overlay.addEventListener("click", closeSideMenu);



// =================================
// CAROUSEL WITH IMAGES AND VIDEOS
// =================================

const tilesCarousel = document.getElementById("tilesCarousel");

if (tilesCarousel) {

    const carousel = new bootstrap.Carousel(tilesCarousel, {
        interval: false,
        ride: false,
        wrap: true
    });

    let slideTimer;

    
function startActiveSlide() {

    clearTimeout(slideTimer);

    const activeSlide = tilesCarousel.querySelector(
        ".carousel-item.active"
    );

    const video = activeSlide.querySelector("video");

    if (video) {

        video.currentTime = 0;

        const playVideo = function () {
            video.play().catch(function (error) {
                console.log("Video playback error:", error);
            });
        };

        if (video.readyState >= 2) {
            playVideo();
        } else {
            video.addEventListener("canplay", playVideo, {
                once: true
            });
        }

    } else {

        slideTimer = setTimeout(function () {
            carousel.next();
        }, 4000);

    }
}


    // Stop timers and videos before changing slide
    tilesCarousel.addEventListener("slide.bs.carousel", function () {

        clearTimeout(slideTimer);

        const videos = tilesCarousel.querySelectorAll("video");

        videos.forEach(function (video) {
            video.pause();
        });

    });

    // Start the newly active slide
    tilesCarousel.addEventListener("slid.bs.carousel", function () {
        startActiveSlide();
    });

    // Go to the next slide when a video ends
    const videos = tilesCarousel.querySelectorAll("video");

    videos.forEach(function (video) {

        video.addEventListener("ended", function () {
            carousel.next();
        });

    });

    // Start the first slide
    startActiveSlide();

}

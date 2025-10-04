let currentPlayButton = null;
let videoPlaying = false;
const overlay = document.getElementById("videoOverlay");
const videoBox = document.getElementById("videoBox");
const videoFrame = document.getElementById("videoFrame");
const closeButton = document.getElementById("closeButton");
const hamburger = document.getElementById("hamburger-toggle");
const mobileMenu = document.getElementById("mobile-menu");
function openVideoModal(button, videoUrl) {
    currentPlayButton = button;
    videoFrame.src = videoUrl + "?autoplay=1&controls=1";
    overlay.style.display = "flex";
    button.className = "ri-pause-fill play-button";
    videoPlaying = true;
}
function closeModal() {
    videoBox.classList.add("fade-out");
    if (currentPlayButton) currentPlayButton.className = "ri-play-fill play-button";
    setTimeout(()=>{
        overlay.style.display = "none";
        videoBox.classList.remove("fade-out");
        videoFrame.src = "";
        videoPlaying = false;
        currentPlayButton = null;
    }, 300);
}
overlay.addEventListener("click", (e)=>{
    if (e.target === overlay || e.target === closeButton) closeModal();
});
document.addEventListener("keydown", (e)=>{
    if (e.key === "Escape" && overlay.style.display === "flex") closeModal();
});
hamburger.addEventListener("change", ()=>{
    mobileMenu.classList.toggle("active");
});

//# sourceMappingURL=KUN__UZ.677c60b6.js.map

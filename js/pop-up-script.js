const popup = document.getElementById("videoPopup");
const popupVideo = document.getElementById("popupVideo");
const btnClose = popup.querySelector(".popup-close");
const btnNext = popup.querySelector(".popup-next");
const btnPrev = popup.querySelector(".popup-prev");

let currentVideos = [];
let currentVideoIndex = 0;

function openVideoPopup(chapterIndex, videoIndex = 0) {
  document.dispatchEvent(new CustomEvent("stopAllAudio"));

  currentVideos = SLIDER_DATA[chapterIndex].videos;
  currentVideoIndex = videoIndex;

  playVideo();
  popup.classList.add("active");
}

function playVideo() {
  popupVideo.src = currentVideos[currentVideoIndex];
  popupVideo.currentTime = 0;
  popupVideo.play();
}

btnNext.addEventListener("click", () => {
  currentVideoIndex = (currentVideoIndex + 1) % currentVideos.length;
  playVideo();
});
btnPrev.addEventListener("click", () => {
  currentVideoIndex = (currentVideoIndex - 1 + currentVideos.length) % currentVideos.length;
  playVideo();
});

btnClose.addEventListener("click", () => {
  popupVideo.pause();
  popup.classList.remove("active");
});

// ========== HERO VIDEO SWITCHING (JavaScript part in transcript) ==========

// grab elements
const nextBtn = document.querySelector(".next-btn");
const heroVideo = document.querySelector(".hero-video");
const heroSource = heroVideo.querySelector("source");

// list of hero videos (your real files)
const videoSources = [
  "videos/hero-1.mp4",
  "videos/hero-2.mp4",
  "videos/hero-3.mp4",
  "videos/hero-4.mp4",
];

let index = 0;

// initial load
heroSource.src = videoSources[index];
heroVideo.load();
heroVideo.play();

// when clicking "Next", go to the next source
nextBtn.addEventListener("click", () => {
  index++;

  // loop through videos (0–3) like explained in transcript (but cleaner)
  if (index >= videoSources.length) {
    index = 0;
  }

  heroSource.src = videoSources[index];
  heroVideo.load();
  heroVideo.play();
});

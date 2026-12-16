const anniversaryDate = new Date(2026, 11, 30, 0, 0, 0); // Month is zero-based: 11 = December

function updateCountdown() {
  const now = new Date();
  let target = anniversaryDate;

  // If the anniversary has passed, show the countdown to next year's anniversary.
  if (now > target) {
    target = new Date(now.getFullYear() + 1, 11, 30, 0, 0, 0);
  }

  const difference = target - now;
  const days = Math.floor(difference / (1000 * 60 * 60 * 24));
  const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((difference / (1000 * 60)) % 60);
  const seconds = Math.floor((difference / 1000) % 60);

  document.getElementById("days").textContent = String(days).padStart(2, "0");
  document.getElementById("hours").textContent = String(hours).padStart(2, "0");
  document.getElementById("minutes").textContent = String(minutes).padStart(2, "0");
  document.getElementById("seconds").textContent = String(seconds).padStart(2, "0");

  const caption = document.getElementById("countdownCaption");
  caption.textContent = now.toDateString() === anniversaryDate.toDateString()
    ? "Happy anniversary, darling! ♡"
    : "Until our special day ♡";
}
updateCountdown();
setInterval(updateCountdown, 1000);

// Background music: browsers require a visitor to press Play first.
const music = document.getElementById("backgroundMusic");
const musicToggle = document.getElementById("musicToggle");
const musicLabel = document.getElementById("musicLabel");

musicToggle.addEventListener("click", async () => {
  if (music.paused) {
    try {
      await music.play();
      musicToggle.setAttribute("aria-pressed", "true");
      musicLabel.textContent = "Pause our song";
    } catch (error) {
      musicLabel.textContent = "Add our-song.mp3";
      alert("Add your music file at assets/music/our-song.mp3, then try again.");
    }
  } else {
    music.pause();
    musicToggle.setAttribute("aria-pressed", "false");
    musicLabel.textContent = "Play our song";
  }
});

// Reveal the hidden message and sprinkle a few hearts.
const surpriseButton = document.getElementById("surpriseButton");
const surpriseMessage = document.getElementById("surpriseMessage");
surpriseButton.addEventListener("click", () => {
  surpriseMessage.hidden = false;
  surpriseButton.textContent = "Surprise opened ♡";
  surpriseButton.disabled = true;
  surpriseMessage.scrollIntoView({ behavior: "smooth", block: "center" });
});

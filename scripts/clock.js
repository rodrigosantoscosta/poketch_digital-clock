const screen = document.getElementById("screen");
const digits = document.querySelectorAll(".digit");
const colon = document.querySelector(".colon");

// Background music (Jubilife City - Day)
const audioUrl =
  "https://jetta.vgmtreasurechest.com/soundtracks/pokemon-diamond-and-pearl-super-music-collection/pzcppisr/1-22.%20Jubilife%20City%20%28Day%29.mp3";

const bgAudio = document.createElement("audio");
bgAudio.src = audioUrl;
bgAudio.loop = true;
bgAudio.preload = "auto";
bgAudio.id = "bg-audio";
bgAudio.style.display = "none";
document.body.appendChild(bgAudio);

// Music control state and UI
let musicEnabled = true; // user-controlled mute/play state
const musicToggle = document.getElementById("music-toggle");

function updateMusicButton() {
  if (!musicToggle) return;
  musicToggle.setAttribute("aria-pressed", musicEnabled ? "true" : "false");
  musicToggle.textContent = musicEnabled ? "Music: On" : "Music: Off";
}

if (musicToggle) {
  musicToggle.addEventListener("click", (e) => {
    musicEnabled = !musicEnabled;
    updateMusicButton();
    updateAudioState();
  });
}

// Volume slider wiring
const volumeSlider = document.getElementById("volume-slider");
const volumeValue = document.getElementById("volume-value");

function setVolumeFromSlider() {
  if (!volumeSlider) return;
  const v = Math.max(0, Math.min(100, Number(volumeSlider.value || 100)));
  bgAudio.volume = v / 100;
  if (volumeValue) volumeValue.textContent = `${v}%`;
  volumeSlider.setAttribute("aria-valuenow", String(v));
}

if (volumeSlider) {
  volumeSlider.addEventListener("input", () => {
    setVolumeFromSlider();
  });
}

function tryPlayAudio() {
  // Attempt to play; if autoplay is blocked, user interaction (click) will start it.
  bgAudio.play().catch((err) => {
    // Autoplay often blocked by browsers; no hard error required.
    console.warn("Background audio autoplay prevented:", err);
  });
}

function updateAudioState() {
  // Music is controlled only by the music toggle button (musicEnabled)
  const shouldBeUnmuted = musicEnabled;
  bgAudio.muted = !shouldBeUnmuted;
  if (shouldBeUnmuted) {
    // Ensure playback has started (autoplay may be blocked until user interaction)
    tryPlayAudio();
  }
}

function getDigitsPath() {
  return screen.classList.contains("on")
    ? "assets/digits/screen-on/"
    : "assets/digits/screen-off/";
}

function updateClock() {
  const now = new Date();

  const h = now.getHours().toString().padStart(2, "0");
  const m = now.getMinutes().toString().padStart(2, "0");
  const time = [...h, ...m];

  const basePath = getDigitsPath();

  digits.forEach((img, i) => {
    img.src = `${basePath}${time[i]}.png`;
  });

  colon.src = `${basePath}colon.png`;
}


screen.addEventListener("click", () => {
  screen.classList.toggle("on");
  screen.classList.toggle("off");
  updateClock();
});

setInterval(updateClock, 1000);
updateClock();
// Try to start audio on load if screen is on (may be blocked until user interacts).
updateMusicButton();
// initialize volume control UI and audio volume (apply before attempting playback)
setVolumeFromSlider();
updateAudioState();

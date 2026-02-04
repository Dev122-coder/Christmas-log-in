// background music element
const audio = document.getElementById("bg-music");

// default volume
audio.volume = 0.7;

// try autoplay muted
audio.muted = true;
audio.play().catch(() => {
    console.log("Autoplay blocked (normal)");
});

// unmute on first click
function unlockAudio() {
    audio.muted = false;
    audio.play();
    document.removeEventListener("click", unlockAudio);
    document.removeEventListener("keydown", unlockAudio);
}
document.addEventListener("click", unlockAudio);
document.addEventListener("keydown", unlockAudio);

// MUSIC BUTTON
const btn = document.getElementById("music-toggle");
btn.addEventListener("click", () => {
    if (audio.paused) {
        audio.play();
        btn.classList.add("playing");
        btn.textContent = "🔊";
    } else {
        audio.pause();
        btn.classList.remove("playing");
        btn.textContent = "🔈";
    }
});


// BIRTHDAY SURPRISE

function startSurprise() {
    document.getElementById("surprise").scrollIntoView({
        behavior: "smooth"
    });

    createConfetti();
}

// CONFETTI ANIMATION

function createConfetti() {
    const emojis = ["💗", "💕", "✨", "🎉", "🌸"];

    for (let i = 0; i < 35; i++) {
        const item = document.createElement("div");

        item.innerHTML =
            emojis[Math.floor(Math.random() * emojis.length)];

        item.style.position = "fixed";
        item.style.left = Math.random() * 100 + "vw";
        item.style.top = "-30px";
        item.style.fontSize = "22px";
        item.style.zIndex = "999";
        item.style.pointerEvents = "none";

        document.body.appendChild(item);

        const duration = 2000 + Math.random() * 2000;

        item.animate([
            { transform: "translateY(0) rotate(0deg)", opacity: 1 },
            { transform: "translateY(110vh) rotate(360deg)", opacity: 0 }
        ], {
            duration: duration
        });

        setTimeout(() => {
            item.remove();
        }, duration);
    }
}

// SPECIAL LETTER


function openLetter() {

    const envelope = document.getElementById("envelope");
    const button = document.getElementById("letterButton");

    envelope.classList.toggle("open");

    if (envelope.classList.contains("open")) {

        button.innerHTML = "Close Letter ♡";

        createConfetti();

    } else {

        button.innerHTML = "Open Your Letter 💌";

    }
}

// BACKGROUND MUSIC

const birthdayMusic = document.getElementById("birthdayMusic");
const musicButton = document.getElementById("musicButton");

async function toggleMusic() {

    if (birthdayMusic.paused) {
        try {
            await birthdayMusic.play();
            musicButton.innerHTML = "♫ Pause Music";
        } catch (error) {
            musicButton.innerHTML = "Music unavailable";
        }
    } else {
        birthdayMusic.pause();
        musicButton.innerHTML = "♫ Play Music";
    }
}

// CHANGE BIRTHDAY PERSON NAME HERE

document.getElementById("personName").textContent =
    "Beautiful Soul!";

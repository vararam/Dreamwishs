/* =================================
   1. BACKGROUND MUSIC
================================= */

const birthdayMusic = document.getElementById("birthdayMusic");
const musicButton = document.getElementById("musicButton");

let isStarting = false;

musicButton.addEventListener("click", async function () {

    if (isStarting) return;

    if (birthdayMusic.paused) {

        isStarting = true;
        musicButton.disabled = true;

        try {

            await birthdayMusic.play();

            musicButton.innerHTML = "❚❚ Pause Music 🎵";
            musicButton.setAttribute("aria-pressed", "true");

        } catch (error) {

            console.error("Music Error:", error);

            musicButton.innerHTML = "▶ Try Again 🎵";

        } finally {

            isStarting = false;
            musicButton.disabled = false;

        }

    } else {

        birthdayMusic.pause();

        musicButton.innerHTML = "▶ Play Music 🎵";
        musicButton.setAttribute("aria-pressed", "false");

    }

});

birthdayMusic.addEventListener("ended", function () {

    musicButton.innerHTML = "▶ Play Music 🎵";

});

/* =================================
   2. SURPRISE BUTTON
================================= */

const surpriseBtn = document.getElementById("surpriseBtn");
const surpriseMessage = document.getElementById("surpriseMessage");

surpriseBtn.addEventListener("click", function () {

  const isHidden = surpriseMessage.hidden;

  surpriseMessage.hidden = !isHidden;

  surpriseBtn.setAttribute("aria-expanded", String(isHidden));

  surpriseBtn.innerHTML = isHidden
    ? "Close Your Surprise 💜"
    : "Open Your Surprise 💌";

});


/* =================================
   3. INTERACTIVE BIRTHDAY CAKE
================================= */

const birthdayCake = document.getElementById("birthdayCake");
const cakeArea = document.getElementById("cakeArea");

birthdayCake.addEventListener("click", function () {

  birthdayCake.classList.remove("is-celebrating");

  void birthdayCake.offsetWidth;

  birthdayCake.classList.add("is-celebrating");

  cakeArea.querySelectorAll(".confetti-piece").forEach(piece => {
    piece.remove();
  });

  const colors = [
    "#ff75b5",
    "#bd77ca",
    "#ffd166",
    "#8ecae6",
    "#b8e986",
    "#ff9f9f"
  ];

  for (let i = 0; i < 30; i++) {

    const confetti = document.createElement("span");

    confetti.classList.add("confetti-piece");

    const x = (Math.random() - 0.5) * 250;
    const y = (Math.random() - 0.5) * 220;
    const rotation = Math.random() * 720;

    confetti.style.backgroundColor =
      colors[Math.floor(Math.random() * colors.length)];

    confetti.style.setProperty("--x", `${x}px`);
    confetti.style.setProperty("--y", `${y}px`);
    confetti.style.setProperty("--rotation", `${rotation}deg`);

    cakeArea.appendChild(confetti);

    setTimeout(() => {
      confetti.remove();
    }, 1100);

  }

  setTimeout(() => {
    birthdayCake.classList.remove("is-celebrating");
  }, 700);

});

/* =================================
   4. SPECIAL BIRTHDAY LETTER
================================= */

const letterButton = document.getElementById("letterButton");
const letterPaper = document.getElementById("letterPaper");
const letterEnvelope = document.getElementById("letterEnvelope");

letterButton.addEventListener("click", function () {

  const isHidden = letterPaper.hidden;

  letterPaper.hidden = !isHidden;

  letterEnvelope.classList.toggle("is-open", isHidden);

  letterButton.setAttribute("aria-expanded", String(isHidden));

  letterButton.innerHTML = isHidden
    ? "Close Your Letter 💜"
    : "Open Your Letter 💌";

});

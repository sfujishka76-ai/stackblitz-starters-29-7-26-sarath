/* =====================================
   OPEN INVITATION + MUSIC
====================================== */

const welcome = document.getElementById("welcome");
const enterBtn = document.getElementById("enterBtn");
const openButton = document.getElementById("openBtn");
const invitation = document.getElementById("invitation");
const bgMusic = document.getElementById("bgMusic");
const musicToggle = document.getElementById("musicToggle");

let musicPlaying = false;

const setMusicUI = (playing) => {
  musicPlaying = playing;
  if (!musicToggle) return;
  musicToggle.hidden = false;
  musicToggle.classList.toggle("is-playing", playing);
  musicToggle.setAttribute("aria-pressed", String(playing));
  musicToggle.setAttribute(
    "aria-label",
    playing ? "Mute music" : "Play music"
  );
};

const playMusic = async () => {
  if (!bgMusic) return false;
  try {
    bgMusic.volume = 0.4;
    await bgMusic.play();
    setMusicUI(true);
    return true;
  } catch (err) {
    setMusicUI(false);
    return false;
  }
};

const pauseMusic = () => {
  if (!bgMusic) return;
  bgMusic.pause();
  setMusicUI(false);
};

const openInvitation = async () => {
  if (welcome) {
    welcome.classList.add("is-leaving");
    document.body.classList.add("is-unlocked");
    setTimeout(() => {
      welcome.classList.add("is-hidden");
      welcome.setAttribute("aria-hidden", "true");
      document.querySelectorAll(".hero .reveal").forEach((el, index) => {
        el.style.animationDelay = `${0.08 + index * 0.1}s`;
        el.classList.add("hero-animate");
      });
    }, 700);
  }

  await playMusic();
};

if (enterBtn) {
  enterBtn.addEventListener("click", openInvitation);
}

if (musicToggle) {
  musicToggle.addEventListener("click", async () => {
    if (musicPlaying) {
      pauseMusic();
    } else {
      await playMusic();
    }
  });
}

if (openButton && invitation) {
  openButton.addEventListener("click", () => {
    invitation.scrollIntoView({ behavior: "smooth" });
  });
}

/* =====================================
   FLOATING PETALS
====================================== */

const petalsRoot = document.getElementById("petals");

const createPetals = () => {
  if (!petalsRoot) return;

  const count = window.matchMedia("(max-width: 560px)").matches ? 10 : 16;

  for (let i = 0; i < count; i += 1) {
    const petal = document.createElement("span");
    petal.className = "petal";
    petal.style.left = `${Math.random() * 100}%`;
    petal.style.animationDuration = `${8 + Math.random() * 10}s`;
    petal.style.animationDelay = `${Math.random() * 8}s`;
    petal.style.setProperty("--drift", `${(Math.random() - 0.5) * 80}px`);
    petal.style.setProperty("--size", `${8 + Math.random() * 10}px`);
    petal.style.setProperty("--rot", `${Math.random() * 360}deg`);
    petalsRoot.appendChild(petal);
  }
};

createPetals();

/* =====================================
   SCROLL REVEALS
====================================== */

const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12,
      rootMargin: "0px 0px -24px 0px",
    }
  );

  revealElements.forEach((el) => {
    if (el.closest(".hero")) return;
    revealObserver.observe(el);
  });
} else {
  revealElements.forEach((el) => el.classList.add("visible"));
}

/* =====================================
   WEDDING COUNTDOWN
   06 September 2026 · 11:56 AM
====================================== */

const weddingDate = new Date(2026, 8, 6, 11, 56, 0).getTime();

const pad = (value) => String(value).padStart(2, "0");

const daysEl = document.getElementById("days");
const hoursEl = document.getElementById("hours");
const minutesEl = document.getElementById("minutes");
const secondsEl = document.getElementById("seconds");
const timerEl = document.querySelector(".timer");

const updateCountdown = () => {
  const remaining = weddingDate - Date.now();

  if (remaining <= 0) {
    clearInterval(countdownTimer);
    if (timerEl) {
      timerEl.innerHTML =
        '<div class="wedding-day">Today is our Wedding Day</div>';
    }
    return;
  }

  const days = Math.floor(remaining / (1000 * 60 * 60 * 24));
  const hours = Math.floor(
    (remaining % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
  );
  const minutes = Math.floor((remaining % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((remaining % (1000 * 60)) / 1000);

  if (daysEl) daysEl.textContent = pad(days);
  if (hoursEl) hoursEl.textContent = pad(hours);
  if (minutesEl) minutesEl.textContent = pad(minutes);
  if (secondsEl) secondsEl.textContent = pad(seconds);
};

updateCountdown();
const countdownTimer = setInterval(updateCountdown, 1000);

// Background music
const music = document.getElementById("music");
const musicBtn = document.getElementById("musicBtn");

musicBtn.addEventListener("click", async () => {
    if (music.paused) {
        try {
            await music.play();
            musicBtn.textContent = "♫ Pause Music";
        } catch (error) {
            alert("Please add soft-instrumental.mp3 inside the music folder.");
        }
    } else {
        music.pause();
        musicBtn.textContent = "♫ Music";
    }
});

// Open and close love letter
const openLetter = document.getElementById("openLetter");
const envelope = document.getElementById("envelope");

openLetter.addEventListener("click", () => {
    envelope.classList.toggle("open");

    openLetter.textContent = envelope.classList.contains("open")
        ? "Close My Letter ♡"
        : "Open My Letter 💌";
});

// Birthday candle surprise
const blow = document.getElementById("blow");
const flames = document.getElementById("flames");
const birthdayMessage = document.getElementById("birthdayMessage");

blow.addEventListener("click", () => {
    flames.classList.toggle("off");

    if (flames.classList.contains("off")) {
        birthdayMessage.textContent =
            "Happy Birthday Dr. Aakash! ♡ May all your wishes come true!";

        blow.textContent = "Light The Candles Again";

        createHearts();
    } else {
        birthdayMessage.textContent = "";
        blow.textContent = "Blow The Candles ✨";
    }
});

// Floating celebration hearts
function createHearts() {
    const symbols = ["♡", "♥", "✨", "✿"];

    for (let i = 0; i < 35; i++) {
        const heart = document.createElement("span");

        heart.textContent =
            symbols[Math.floor(Math.random() * symbols.length)];

        heart.style.position = "fixed";
        heart.style.left = Math.random() * 100 + "vw";
        heart.style.top = "-30px";
        heart.style.fontSize = (15 + Math.random() * 20) + "px";
        heart.style.color = "#e9b88b";
        heart.style.zIndex = "999";
        heart.style.pointerEvents = "none";
        heart.style.transition = "transform 3s linear, opacity 3s";

        document.body.appendChild(heart);

        requestAnimationFrame(() => {
            heart.style.transform =
                `translateY(${window.innerHeight + 60}px) rotate(360deg)`;
            heart.style.opacity = "0";
        });

        setTimeout(() => heart.remove(), 3200);
    }
}

// Reveal animations while scrolling
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        }
    });
}, { threshold: 0.15 });

document.querySelectorAll(
    ".polaroid, .timeline-item, .section h2"
).forEach(element => {
    element.style.opacity = "0";
    element.style.transform = "translateY(20px)";
    element.style.transition = "all 0.8s ease";
    observer.observe(element);
});

// Add visible animation
const style = document.createElement("style");

style.textContent = `
    .show {
        opacity: 1 !important;
        transform: translateY(0) !important;
    }
`;

document.head.appendChild(style);
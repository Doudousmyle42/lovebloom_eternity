document.addEventListener("DOMContentLoaded", () => {
    
    // Check if GSAP is loaded
    if (typeof gsap === 'undefined') {
        console.error("GSAP not loaded.");
        return;
    }

    // Safe plugin registration
    try {
        if (typeof ScrollToPlugin !== 'undefined') {
            gsap.registerPlugin(ScrollToPlugin);
        } else {
            console.warn("ScrollToPlugin not loaded.");
        }
    } catch (e) {
        console.warn("Plugin registration failed:", e);
    }

    // Hero Animation
    try {
        const title = document.querySelector("#title");
        const subtitle = document.querySelector("#subtitle");

        if (title) gsap.from(title, { opacity: 0, y: 60, duration: 1.8, ease: "power3.out" });
        if (subtitle) gsap.from(subtitle, { opacity: 0, y: 40, delay: 0.4, duration: 1.8, ease: "power3.out" });
    } catch (e) {
        console.error("GSAP Animation Error:", e);
    }
});

// Audio setup
let audio;
try {
    audio = new Audio('music/VJMiAmore.mp3');
    audio.loop = true;
} catch (e) {
    console.error("Audio setup failed:", e);
}

let isPlaying = false;

function toggleMusic() {
    if (!audio) return;
    
    if (isPlaying) {
        audio.pause();
        const icon = document.getElementById('music-icon');
        if(icon) icon.textContent = '🔇';
    } else {
        audio.play().catch(error => console.log("Audio play failed:", error));
        const icon = document.getElementById('music-icon');
        if(icon) icon.textContent = '🔊';
    }
    isPlaying = !isPlaying;
}

function startExperience() {
    // Start music
    if (!isPlaying) {
        toggleMusic();
    }

    // Scroll to next section
    if (typeof gsap !== 'undefined') {
        gsap.to(window, { duration: 2, scrollTo: window.innerHeight });

        // Story animation
        gsap.to(".story p", {
            opacity: 1,
            y: 0,
            stagger: 1,
            duration: 2,
            delay: 1
        });

        // Final text animation
        gsap.to("#finalText", {
            opacity: 1,
            duration: 3,
            delay: 8,
            onComplete: startHearts
        });
    } else {
        // Fallback if GSAP fails
        window.scrollTo({ top: window.innerHeight, behavior: 'smooth' });
    }
}

// Hearts Effect
function startHearts() {
    setInterval(createHeart, 400);
}

function createHeart() {
    const heart = document.createElement("div");
    heart.classList.add("heart");
    heart.innerHTML = "💖";
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.fontSize = (Math.random() * 20 + 15) + "px";
    heart.style.animationDuration = (Math.random() * 4 + 4) + "s";
    document.body.appendChild(heart);

    setTimeout(() => heart.remove(), 8000);
}

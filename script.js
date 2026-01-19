// Mood Swing Website - Main Script
// Randomly selects and applies a mood on each page load

document.addEventListener('DOMContentLoaded', () => {
    // Get a random mood
    const mood = moods[Math.floor(Math.random() * moods.length)];

    // Apply the mood
    applyMood(mood);

    // Create floating elements
    createFloatingElements(mood.floatingEmojis);

    // Add some entrance animations
    animateEntrance();
});

function applyMood(mood) {
    const root = document.documentElement;

    // Apply colors as CSS custom properties
    root.style.setProperty('--primary', mood.colors.primary);
    root.style.setProperty('--secondary', mood.colors.secondary);
    root.style.setProperty('--accent', mood.colors.accent);
    root.style.setProperty('--bg-start', mood.colors.bgStart);
    root.style.setProperty('--bg-end', mood.colors.bgEnd);
    root.style.setProperty('--text', mood.colors.text);

    // Apply background gradient
    document.body.style.background = `linear-gradient(135deg, ${mood.colors.bgStart}, ${mood.colors.bgEnd})`;

    // Apply font class
    document.body.classList.add(mood.font);

    // Update text content
    document.getElementById('moodEmoji').textContent = mood.emoji;
    document.getElementById('mainTitle').textContent = mood.title;
    document.getElementById('tagline').textContent = mood.tagline;
    document.getElementById('cardTitle').textContent = mood.cardTitle;
    document.getElementById('cardMessage').textContent = mood.cardMessage;
    document.getElementById('buttonText').textContent = mood.buttonText;
    document.getElementById('hint').textContent = mood.hint;
    document.getElementById('footerText').textContent = mood.footer;

    // Update facts
    document.getElementById('fact1').textContent = mood.facts[0];
    document.getElementById('fact2').textContent = mood.facts[1];
    document.getElementById('fact3').textContent = mood.facts[2];

    // Apply special class if exists
    if (mood.specialClass) {
        document.getElementById('moodEmoji').classList.add(mood.specialClass);
        if (mood.specialClass === 'rainbow') {
            document.querySelector('.mood-card').classList.add('rainbow');
        }
    }

    // Update page title
    document.title = `Mood Swing - ${mood.name} Mode ${mood.emoji}`;

    // Update button gradient
    const button = document.getElementById('refreshBtn');
    button.style.background = `linear-gradient(135deg, ${mood.colors.primary}, ${mood.colors.secondary})`;
    button.style.boxShadow = `0 10px 40px -10px ${mood.colors.primary}`;

    // Update card title color
    document.getElementById('cardTitle').style.color = mood.colors.accent;

    // Log the mood for fun
    console.log(`%c🎭 Mood Swing activated: ${mood.name} Mode! ${mood.emoji}`,
        `color: ${mood.colors.primary}; font-size: 16px; font-weight: bold;`);
}

function createFloatingElements(emojis) {
    const container = document.getElementById('floatingElements');
    const numElements = 15;

    for (let i = 0; i < numElements; i++) {
        const element = document.createElement('div');
        element.className = 'floating-item';
        element.textContent = emojis[Math.floor(Math.random() * emojis.length)];

        // Random position and animation timing
        element.style.left = `${Math.random() * 100}%`;
        element.style.animationDuration = `${10 + Math.random() * 20}s`;
        element.style.animationDelay = `${-Math.random() * 20}s`;
        element.style.fontSize = `${1 + Math.random() * 2}rem`;
        element.style.opacity = `${0.1 + Math.random() * 0.3}`;

        container.appendChild(element);
    }
}

function animateEntrance() {
    // Staggered animation for facts
    const facts = document.querySelectorAll('.fact-item');
    facts.forEach((fact, index) => {
        fact.style.opacity = '0';
        fact.style.transform = 'translateY(20px)';
        fact.style.transition = 'all 0.5s ease';

        setTimeout(() => {
            fact.style.opacity = '1';
            fact.style.transform = 'translateY(0)';
        }, 800 + (index * 150));
    });
}

// Easter egg: Konami code for super chaos mode
let konamiCode = [];
const konamiSequence = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];

document.addEventListener('keydown', (e) => {
    konamiCode.push(e.key);
    konamiCode = konamiCode.slice(-10);

    if (konamiCode.join(',') === konamiSequence.join(',')) {
        activateSuperChaosMode();
    }
});

function activateSuperChaosMode() {
    console.log('%c🌀 SUPER CHAOS MODE ACTIVATED! 🌀',
        'color: #ff00ff; font-size: 24px; font-weight: bold; text-shadow: 2px 2px #00ffff;');

    // Rainbow everything
    document.body.style.animation = 'rainbow 0.5s linear infinite';

    // Rapid mood switching
    let switchCount = 0;
    const chaosInterval = setInterval(() => {
        const randomMood = moods[Math.floor(Math.random() * moods.length)];
        document.body.style.background = `linear-gradient(135deg, ${randomMood.colors.bgStart}, ${randomMood.colors.bgEnd})`;
        document.getElementById('moodEmoji').textContent = randomMood.emoji;
        switchCount++;

        if (switchCount > 20) {
            clearInterval(chaosInterval);
            location.reload();
        }
    }, 100);
}

// Add click counter for dramatic effect
let clickCount = 0;
document.getElementById('refreshBtn').addEventListener('click', (e) => {
    clickCount++;

    // Add some flair before reload
    const button = e.target;
    button.style.transform = 'scale(0.9)';

    setTimeout(() => {
        button.style.transform = 'scale(1.1)';
    }, 100);
});

// Console welcome message
console.log(`
%c🎭 Welcome to Mood Swing! 🎭

This website has a personality crisis every time you refresh.
It's like a mood ring, but for the internet.

Try the Konami Code for a surprise! ⬆️⬆️⬇️⬇️⬅️➡️⬅️➡️🅱️🅰️

Made with 💜 and questionable mental stability.
`, 'color: #a855f7; font-size: 12px;');

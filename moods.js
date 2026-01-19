// Mood Swing Website - Mood Definitions
// Each mood defines a complete personality for the website

const moods = [
    {
        name: "Happy",
        emoji: "😊",
        colors: {
            primary: "#fbbf24",
            secondary: "#f59e0b",
            accent: "#fb923c",
            bgStart: "#1a1a2e",
            bgEnd: "#16213e",
            text: "#ffffff"
        },
        font: "font-playful",
        title: "YAYYY! You're Here! 🎉",
        tagline: "Today is going to be AMAZING!",
        cardTitle: "Good Vibes Only! ✨",
        cardMessage: "Did you know? Every time you smile, the universe smiles back at you! Okay, that's probably not scientifically accurate, but who cares? You're awesome and today is YOUR day!",
        buttonText: "More Happy! 🌈",
        hint: "Pro tip: Refreshing spreads joy (probably)",
        facts: [
            "🌟 You're doing great!",
            "💛 Happiness is contagious",
            "🎈 Good things are coming"
        ],
        footer: "Made with 💛 and excessive optimism",
        floatingEmojis: ["🎉", "✨", "🌟", "💫", "🎊", "🌈", "💛", "🎈"],
        specialClass: "bounce"
    },
    {
        name: "Angry",
        emoji: "😤",
        colors: {
            primary: "#ef4444",
            secondary: "#dc2626",
            accent: "#f97316",
            bgStart: "#1f0000",
            bgEnd: "#2d0a0a",
            text: "#ffffff"
        },
        font: "font-bold",
        title: "UGH. WHAT DO YOU WANT?!",
        tagline: "Everything is terrible and I'm FINE.",
        cardTitle: "EXCUSE ME?! 🔥",
        cardMessage: "Oh, so you thought you could just casually visit this website? WITHOUT AN APPOINTMENT?! The AUDACITY. The absolute NERVE. I cannot BELIEVE the disrespect I face on a daily basis!",
        buttonText: "CLICK ME IF YOU DARE 💢",
        hint: "Go ahead. Make my day.",
        facts: [
            "🔥 Rage fuels productivity",
            "💢 This is fine. Everything is fine.",
            "⚡ Anger = Passion (debatable)"
        ],
        footer: "Made with 🔥 and barely contained fury",
        floatingEmojis: ["💢", "🔥", "😤", "💥", "⚡", "🌋", "👊", "😠"],
        specialClass: "shake"
    },
    {
        name: "Sleepy",
        emoji: "😴",
        colors: {
            primary: "#8b5cf6",
            secondary: "#7c3aed",
            accent: "#a78bfa",
            bgStart: "#0f0f1a",
            bgEnd: "#1a1a2e",
            text: "#c4b5fd"
        },
        font: "font-modern",
        title: "zzZZzz... huh? oh... hi...",
        tagline: "Five more minutes... please...",
        cardTitle: "so tired... 💤",
        cardMessage: "listen... I don't know how you got here... and honestly I'm too exhausted to care... the bed is calling me... can you hear it? it's singing a lullaby... so peaceful...",
        buttonText: "lemme sleep... 😪",
        hint: "yawn... whatever...",
        facts: [
            "💤 Sleep is important...",
            "🛏️ Beds exist... use them...",
            "☁️ Clouds are like sky pillows..."
        ],
        footer: "made with... zzz... 😴",
        floatingEmojis: ["💤", "😴", "🌙", "⭐", "☁️", "🛏️", "😪", "🌜"],
        specialClass: "slow-pulse"
    },
    {
        name: "Chaotic",
        emoji: "🤪",
        colors: {
            primary: "#ec4899",
            secondary: "#06b6d4",
            accent: "#84cc16",
            bgStart: "#1a0a2e",
            bgEnd: "#0a1a2e",
            text: "#ffffff"
        },
        font: "font-playful",
        title: "Y̷̢̛E̸̛̳S̷̱̈́ HELLO CHAOS TIME!!!",
        tagline: "Normal is BORING! Let's get WEIRD! 🦑",
        cardTitle: "RANDOM NONSENSE ACTIVATED 🎪",
        cardMessage: "Did you know that if you spin around 47 times while thinking about cheese, absolutely nothing happens? But ALSO maybe you'll unlock the secret of the universe? Only one way to find out! WHEEEEE!",
        buttonText: "PUSH FOR CHAOS 🎲",
        hint: "WARNING: May cause spontaneous dancing",
        facts: [
            "🦑 Squids have opinions",
            "🌀 Reality is a suggestion",
            "🎪 Normal is overrated"
        ],
        footer: "Made with ✨CHAOS✨ and questionable decisions",
        floatingEmojis: ["🤪", "🎪", "🦑", "🌀", "🎲", "🃏", "🎭", "🔮"],
        specialClass: "rainbow"
    },
    {
        name: "Romantic",
        emoji: "😍",
        colors: {
            primary: "#f472b6",
            secondary: "#ec4899",
            accent: "#fb7185",
            bgStart: "#1a0a14",
            bgEnd: "#2a0a1e",
            text: "#fce7f3"
        },
        font: "font-elegant",
        title: "Oh, My Darling... 💕",
        tagline: "Love is in the digital air tonight...",
        cardTitle: "A Love Letter to You 💌",
        cardMessage: "From the moment you clicked that link, I knew... this connection was special. Your browser and my server, dancing together in perfect HTTP harmony. Is this what they call... true love?",
        buttonText: "Swoon Again 💗",
        hint: "Every refresh brings us closer together...",
        facts: [
            "💕 Love is everywhere",
            "🌹 You deserve flowers",
            "💫 Soulmates exist (maybe)"
        ],
        footer: "Made with 💕 and hopeless romanticism",
        floatingEmojis: ["💕", "💗", "💖", "💘", "💝", "🌹", "💌", "😍"],
        specialClass: ""
    },
    {
        name: "Philosophical",
        emoji: "🤔",
        colors: {
            primary: "#6366f1",
            secondary: "#4f46e5",
            accent: "#818cf8",
            bgStart: "#0a0a1a",
            bgEnd: "#1a1a3a",
            text: "#e0e7ff"
        },
        font: "font-elegant",
        title: "But What Does It Mean...?",
        tagline: "In the grand tapestry of existence, you refreshed.",
        cardTitle: "A Deep Thought 🌌",
        cardMessage: "If a website changes its mood in the forest, and no one is around to see it, does it still have an existential crisis? Perhaps we are all just visitors in the vast digital void, seeking meaning in random number generators...",
        buttonText: "Ponder Deeper 🧠",
        hint: "The real question is... why are you here?",
        facts: [
            "🌌 The universe is vast",
            "🤔 Questions breed questions",
            "🧘 Perhaps pixels are conscious?"
        ],
        footer: "Made with 🤔 and existential pondering",
        floatingEmojis: ["🤔", "🧠", "🌌", "💭", "📚", "🔭", "🧘", "♾️"],
        specialClass: ""
    },
    {
        name: "Sarcastic",
        emoji: "😏",
        colors: {
            primary: "#14b8a6",
            secondary: "#0d9488",
            accent: "#2dd4bf",
            bgStart: "#0a1a1a",
            bgEnd: "#0a2a2a",
            text: "#ccfbf1"
        },
        font: "font-modern",
        title: "Oh WOW, Another Visitor... 🙄",
        tagline: "I'm SO thrilled you decided to grace me with your presence.",
        cardTitle: "Slow Clap for You 👏",
        cardMessage: "Congratulations! You've successfully loaded a webpage. I'm sure your parents are SO proud. Would you like a medal? A trophy perhaps? Or maybe just the satisfaction of knowing you've accomplished the bare minimum?",
        buttonText: "Sure, Click Again. See If I Care.",
        hint: "Oh, you're still here? How... delightful.",
        facts: [
            "👏 Wow. Amazing. Incredible.",
            "🙄 Color me impressed",
            "💅 I'm living for this energy"
        ],
        footer: "Made with 😏 and subtle shade",
        floatingEmojis: ["😏", "🙄", "💅", "👏", "🎭", "☕", "💁", "✨"],
        specialClass: ""
    },
    {
        name: "Spooky",
        emoji: "👻",
        colors: {
            primary: "#a855f7",
            secondary: "#7c3aed",
            accent: "#c084fc",
            bgStart: "#0a0a0a",
            bgEnd: "#1a0a2a",
            text: "#e9d5ff"
        },
        font: "font-spooky",
        title: "W̸̡̛e̷̛̳l̷̰̈́c̵̱o̷̢m̸̛̳ë̷̱́...",
        tagline: "They say this website is... haunted... 👁️",
        cardTitle: "Something Lurks Here... 🕯️",
        cardMessage: "You shouldn't have come here... Late at night, the pixels start to move on their own. The code whispers secrets from the void. Some say if you refresh at exactly 3:33 AM, you'll see... HER.",
        buttonText: "If You Dare... 🦇",
        hint: "Did something just move in the corner...?",
        facts: [
            "👻 Ghosts love WiFi",
            "🕯️ The spirits are watching",
            "🦇 Darkness falls..."
        ],
        footer: "Made with 🖤 and cursed energy",
        floatingEmojis: ["👻", "🦇", "🕷️", "🕯️", "💀", "🌑", "👁️", "🔮"],
        specialClass: ""
    },
    {
        name: "Motivational",
        emoji: "💪",
        colors: {
            primary: "#f59e0b",
            secondary: "#d97706",
            accent: "#fbbf24",
            bgStart: "#1a1505",
            bgEnd: "#2a200a",
            text: "#fef3c7"
        },
        font: "font-bold",
        title: "YOU CAN DO IT! 🏆",
        tagline: "Champions aren't born, they REFRESH! 🔥",
        cardTitle: "BELIEVE IN YOURSELF! 🌟",
        cardMessage: "Listen here, CHAMPION! Every great achievement started with someone deciding not to give up. You visited this website, and THAT takes COURAGE! Now get out there and CRUSH your goals like the ABSOLUTE LEGEND you are!",
        buttonText: "GET PUMPED! 💥",
        hint: "Every refresh is a step toward GREATNESS!",
        facts: [
            "🏆 You're a winner!",
            "💪 Strength comes from within",
            "🔥 Today is YOUR day!"
        ],
        footer: "Made with 💪 and UNSTOPPABLE ENERGY",
        floatingEmojis: ["💪", "🏆", "🔥", "⭐", "🎯", "💥", "🚀", "👑"],
        specialClass: ""
    },
    {
        name: "Dramatic",
        emoji: "😭",
        colors: {
            primary: "#3b82f6",
            secondary: "#2563eb",
            accent: "#60a5fa",
            bgStart: "#0a0a1e",
            bgEnd: "#0a1a2e",
            text: "#bfdbfe"
        },
        font: "font-elegant",
        title: "Why... Why Must Life Be So Cruel...",
        tagline: "The tragedy of existence weighs upon my servers... 💔",
        cardTitle: "A Soliloquy of Sorrow 🎭",
        cardMessage: "To refresh, or not to refresh? That is the question! Whether 'tis nobler in the browser to suffer the slings and arrows of outrageous loading times, or to take arms against a sea of 404 errors... Alas, poor User! I knew them, Horatio!",
        buttonText: "*Weeps Dramatically* 😢",
        hint: "Even the refresh button weeps for thee...",
        facts: [
            "😭 So much emotion...",
            "🎭 Life is but a stage",
            "💔 The drama never ends"
        ],
        footer: "Made with 💔 and theatrical suffering",
        floatingEmojis: ["😭", "💔", "🎭", "🌧️", "😢", "💧", "🥀", "🎪"],
        specialClass: ""
    }
];

// Export for use in script.js
if (typeof module !== 'undefined' && module.exports) {
    module.exports = moods;
}

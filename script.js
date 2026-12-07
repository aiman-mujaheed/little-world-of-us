
// ===================================
// 1. LOVE LETTER
// ===================================

const envelopeButton = document.getElementById("envelopeButton");
const envelopeIcon = document.getElementById("envelopeIcon");
const envelopeHint = document.getElementById("envelopeHint");

const letterPaper = document.getElementById("letterPaper");
const letterToggle = document.getElementById("letterToggle");
const typedLetter = document.getElementById("typedLetter");

const loveMessage = `I don't always know how to express
everything I feel, but I hope you know
how special you are to me.

Thank you for being part of my life.
Thank you for the little moments,
the laughter, and all the memories.

I may not be perfect, and sometimes
I might not find the right words,
but I want you to know that
I'm really happy to have you.

No matter how ordinary the day is,
you somehow make it a little more special.

And if you ever forget how much
you mean to me, come back here
and read this little letter again.

Hope you don't get tired of me.
With my annoying, childish, jealousy behavior.

I hope we can stay together forever💜,
Can't wait to make moree memories with you!

I love you soo mucch moree, ninamesarahh!! 💜`;

let letterOpened = false;
let typingTimer = null;

function typeLetter() {
    let index = 0;

    typedLetter.textContent = "";

    function typeNextCharacter() {
        if (index < loveMessage.length) {
            typedLetter.textContent += loveMessage.charAt(index);
            index++;
            typingTimer = setTimeout(typeNextCharacter, 35);
        }
    }

    typeNextCharacter();
}

function openLetter() {
    if (letterOpened) return;

    letterOpened = true;

    letterPaper.classList.remove("hidden");

    envelopeIcon.textContent = "💌";
    envelopeHint.textContent = "A little message from my heart ♡";

    letterToggle.textContent = "Close my letter ♡";

    createHearts(12);
    typeLetter();
}

function closeLetter() {
    letterOpened = false;

    clearTimeout(typingTimer);

    letterPaper.classList.add("hidden");

    envelopeHint.textContent =
        "Tap the envelope to open your letter ♡";

    letterToggle.textContent = "Open my letter 💜";

    typedLetter.textContent = "";
}

envelopeButton.addEventListener("click", openLetter);

letterToggle.addEventListener("click", () => {
    if (letterOpened) {
        closeLetter();
    } else {
        openLetter();
    }
});


// ===================================
// 2. RANDOM REASONS
// ===================================

const reasons = [
    "Your smile makes my day better. 💜",
    "You make ordinary moments special.",
    "I love the way you laugh. ♡",
    "You are my favourite notification.",
    "I feel lucky to have you in my life.",
    "You make me smile without even trying.",
    "Even a simple conversation with you means a lot.",
    "You are someone I never get tired of.",
    "You make my world a little brighter.",
    "Simply because you're YOU. 🥹"
];

const reasonText = document.getElementById("reasonText");
const reasonButton = document.getElementById("reasonButton");

let previousReason = -1;

reasonButton.addEventListener("click", () => {
    let newReason;

    do {
        newReason = Math.floor(Math.random() * reasons.length);
    } while (newReason === previousReason);

    previousReason = newReason;
    reasonText.textContent = reasons[newReason];
});


// ===================================
// 3. VIRTUAL HUG
// ===================================

const hugButton = document.getElementById("hugButton");
const hugIcon = document.getElementById("hugIcon");
const hugMessage = document.getElementById("hugMessage");

hugButton.addEventListener("click", () => {
    hugIcon.textContent = "🫂";
    hugMessage.textContent =
        "Here's the biggest virtual hug ever! Sending you lots of love, Sayang! 💜";

    createHearts(15);

    hugButton.textContent = "One more hug! ♡";
});


// ===================================
// 4. FLOATING HEART ANIMATION
// ===================================

function createHearts(amount) {
    const container = document.getElementById("floatingHearts");

    for (let i = 0; i < amount; i++) {
        const heart = document.createElement("span");

        heart.classList.add("heart");
        heart.textContent = ["💜", "💕", "♡", "💗"][
            Math.floor(Math.random() * 4)
        ];

        heart.style.left = Math.random() * 100 + "%";
        heart.style.fontSize = (15 + Math.random() * 20) + "px";
        heart.style.animationDuration = (3 + Math.random() * 3) + "s";

        container.appendChild(heart);

        heart.addEventListener("animationend", () => {
            heart.remove();
        });
    }
}

// Create occasional floating hearts
setInterval(() => {
    createHearts(1);
}, 2500);


// ===================================
// 5. WELCOME CONSOLE MESSAGE
// ===================================

console.log("Made with love, especially for Sayang 💜");


// ===================================
// 6. INTERACTIVE POLAROID GALLERY
// ===================================

const memoryCards = document.querySelectorAll(".polaroid-card");

const memoryModal = document.getElementById("memoryModal");
const modalImage = document.getElementById("modalImage");
const modalTitle = document.getElementById("modalTitle");
const modalDate = document.getElementById("modalDate");
const modalCaption = document.getElementById("modalCaption");
const closeModal = document.getElementById("closeModal");

// Open popup when photo is clicked
memoryCards.forEach(card => {

    card.addEventListener("click", () => {
                if (card.classList.contains("album-card")) {
            return;
        }

        const image = card.dataset.image;
        const title = card.dataset.title;
        const date = card.dataset.date;
        const caption = card.dataset.caption;

        modalImage.src = image;
        modalTitle.textContent = title;
        modalDate.textContent = date;
        modalCaption.textContent = caption;

        memoryModal.classList.add("active");

    });

});

// Close popup
closeModal.addEventListener("click", () => {
    memoryModal.classList.remove("active");
});

// Close when clicking outside the photo
memoryModal.addEventListener("click", (event) => {

    if (event.target === memoryModal) {
        memoryModal.classList.remove("active");
    }

});

// Close using Escape key
document.addEventListener("keydown", (event) => {

    if (event.key === "Escape") {
        memoryModal.classList.remove("active");
    }

});


// ===================================
// 7. VIRTUAL GIFT BOX
// ===================================

const giftBox = document.getElementById("giftBox");
const giftEmoji = document.getElementById("giftEmoji");
const giftHint = document.getElementById("giftHint");
const giftReveal = document.getElementById("giftReveal");

let giftOpened = false;

giftBox.addEventListener("click", () => {

    if (giftOpened) return;

    giftOpened = true;

    // Change gift appearance
    giftBox.classList.add("opened");
    giftEmoji.textContent = "🎀";

    // Update hint
    giftHint.textContent = "Your little surprise is here! ♡";

    // Reveal surprise message
    giftReveal.classList.remove("hidden");

    // Create floating hearts
    createHearts(25);

});


// ===================================
// 8. BACKGROUND MUSIC PLAYER
// ===================================

const backgroundMusic =
    document.getElementById("backgroundMusic");

const musicButton =
    document.getElementById("musicButton");

const musicIcon =
    document.getElementById("musicIcon");

const musicStatus =
    document.getElementById("musicStatus");


musicButton.addEventListener("click", async () => {

    if (backgroundMusic.paused) {

        try {

            await backgroundMusic.play();

            musicButton.textContent = "⏸ Pause our song";
            musicIcon.textContent = "🎶";

            musicStatus.textContent =
                "Now playing just for you, Sayang 💜";

        } catch (error) {

            musicStatus.textContent =
                "Couldn't play the song. Check your music file!";

            console.error("Music error:", error);

        }

    } else {

        backgroundMusic.pause();

        musicButton.textContent = "▶ Play our song";
        musicIcon.textContent = "🎵";

        musicStatus.textContent =
            "Music paused. Sending you hugs instead ♡";

    }

});


// Reset player when song ends (for non-loop playback)
backgroundMusic.addEventListener("ended", () => {

    musicButton.textContent = "▶ Play our song";
    musicIcon.textContent = "🎵";

});


const secretPassword = document.getElementById("secretPassword");
const unlockButton = document.getElementById("unlockButton");
const secretFeedback = document.getElementById("secretFeedback");
const secretReveal = document.getElementById("secretReveal");
const secretIcon = document.getElementById("secretIcon");

unlockButton.addEventListener("click", () => {

    if (secretPassword.value.trim().toLowerCase() === "ninamesarah") {

        secretIcon.textContent = "🔓";
        secretFeedback.textContent = "Correct password! You did it, Sayang! 💜";
        secretFeedback.style.color = "#8e62bd";

        secretReveal.classList.remove("hidden");
        unlockButton.textContent = "Unlocked ♡";
        unlockButton.disabled = true;

        createHearts(20);

    } else {

        secretFeedback.textContent = "Oops! That's not the secret password. Try again, Sayang ♡";
        secretFeedback.style.color = "#d477a5";

        secretPassword.value = "";
        secretPassword.focus();

    }

});

secretPassword.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
        unlockButton.click();
    }
});



// =========================
// WELCOME SCREEN & MUSIC
// =========================

const welcomeScreen = document.getElementById("welcomeScreen");
const enterButton = document.getElementById("enterButton");

if (enterButton && welcomeScreen) {
    enterButton.addEventListener("click", async () => {

        if (backgroundMusic) {
            backgroundMusic.volume = 0.5;

            try {
                await backgroundMusic.play();

                musicButton.textContent = "⏸ Pause our song";
                musicIcon.textContent = "🎶";
                musicStatus.textContent =
                    "Now playing just for you, Sayang 💜";

            } catch (error) {
                console.log("Music could not autoplay:", error);
            }
        }

        // Floating hearts transition
for (let i = 0; i < 25; i++) {
    const heart = document.createElement("div");

    heart.textContent = "♡";
    heart.style.position = "fixed";
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.bottom = "-30px";
    heart.style.fontSize = (15 + Math.random() * 25) + "px";
    heart.style.color = "#e78ba5";
    heart.style.zIndex = "10000";
    heart.style.pointerEvents = "none";
    heart.style.transition = "transform 2s ease, opacity 2s ease";

    document.body.appendChild(heart);

    requestAnimationFrame(() => {
        heart.style.transform =
            `translateY(-${window.innerHeight + 100}px) rotate(360deg)`;
        heart.style.opacity = "0";
    });

    setTimeout(() => heart.remove(), 2200);
}

setTimeout(() => {
    welcomeScreen.classList.add("hide");

    const littleWorldMessage =
        document.getElementById("littleWorldMessage");

    if (littleWorldMessage) {
        littleWorldMessage.classList.add("show");
const messageText = littleWorldMessage.querySelector("p");
const messageSubtext = littleWorldMessage.querySelector("span");

const originalText = messageText.textContent;
const originalSubtext = messageSubtext.textContent;

messageText.textContent = "";
messageSubtext.textContent = "";

let letterIndex = 0;
let subIndex = 0;

const typing = setInterval(() => {
    if (letterIndex < originalText.length) {
        messageText.textContent += originalText.charAt(letterIndex);
        letterIndex++;
    } else if (subIndex < originalSubtext.length) {
        messageSubtext.textContent += originalSubtext.charAt(subIndex);
        subIndex++;
    } else {
        clearInterval(typing);
    }
}, 65);

        setTimeout(() => {
            littleWorldMessage.classList.remove("show");
        }, 6500);
    }

}, 500);
    });
}


// UNIVERSAL ALBUM SYSTEM

const albumCards = document.querySelectorAll(".album-card");
const albumModal = document.getElementById("cafeAlbumModal");
const closeAlbumModal = document.getElementById("closeCafeAlbum");
const albumPhotoGrid = document.getElementById("cafePhotoGrid");
const albumModalTitle = document.getElementById("albumModalTitle");
const albumModalDate = document.getElementById("albumModalDate");
const albumModalCaption = document.getElementById("albumModalCaption");

const albumPhotos = {
    cafe: [
        "images/cafe/cafe.jpg",
        "images/cafe/nina2.jpg"
    ],

    US: [
        "images/US/us1.jpg",
        "images/US/us2.jpg"
    ],

    Cat: [
        "images/Cat/cat1.jpg",
        "images/Cat/nina2.jpg"
    ]
};

albumCards.forEach(card => {
    card.addEventListener("click", () => {
        const albumName = card.dataset.album;
        const photos = albumPhotos[albumName] || [];
        albumModalTitle.textContent = card.dataset.title || "Our Memories ♡";
albumModalDate.textContent = card.dataset.date || "";
albumModalCaption.textContent = card.dataset.caption || "";

        albumPhotoGrid.innerHTML = "";

        photos.forEach(photo => {
            const img = document.createElement("img");
            img.src = photo;
            img.alt = "Our memory";
            albumPhotoGrid.appendChild(img);
        });

        albumModal.classList.add("active");
    });
});

// Close album
closeAlbumModal.addEventListener("click", () => {
    albumModal.classList.remove("active");
});

// Close when clicking outside
albumModal.addEventListener("click", (event) => {
    if (event.target === albumModal) {
        albumModal.classList.remove("active");
    }
});

// FULLSCREEN IMAGE VIEWER

const imageLightbox = document.getElementById("imageLightbox");
const lightboxImage = document.getElementById("lightboxImage");
const closeLightbox = document.getElementById("closeLightbox");

// Open image in fullscreen
albumPhotoGrid.addEventListener("click", (event) => {
    if (event.target.tagName === "IMG") {
        lightboxImage.src = event.target.src;
        imageLightbox.classList.add("active");
    }
});

// Close fullscreen
closeLightbox.addEventListener("click", () => {
    imageLightbox.classList.remove("active");
});

// Close when clicking outside image
imageLightbox.addEventListener("click", (event) => {
    if (event.target === imageLightbox) {
        imageLightbox.classList.remove("active");
    }
});

// Close with Escape key
document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
        imageLightbox.classList.remove("active");
    }
});
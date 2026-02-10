// ===== Global State =====
let noClickCount = 0;
let currentReasonIndex = 0;
let gameScore = 0;
let gameActive = false;

// ===== Reasons Data =====
const reasons = [
    { icon: '😊', text: 'Your smile lights up my entire world' },
    { icon: '🌟', text: 'You make every ordinary moment feel extraordinary' },
    { icon: '💫', text: 'Your laugh is my favorite sound in the universe' },
    { icon: '🎨', text: 'You see beauty in everything, including me' },
    { icon: '🌈', text: 'You bring color to my black and white days' },
    { icon: '☀️', text: 'You are my sunshine on the cloudiest days' },
    { icon: '🎵', text: 'Your voice is the sweetest melody I know' },
    { icon: '💝', text: 'You understand me like no one else ever has' },
    { icon: '🌺', text: 'You make me want to be a better person' },
    { icon: '✨', text: 'With you, every day feels like magic' }
];

// ===== Tease Messages =====
const teaseMessages = [
    "Come on, don't be shy 💕",
    "You know you want to say yes 😊",
    "The YES button is looking lonely...",
    "I promise I don't bite 😇",
    "Just click YES already! 💗",
    "You're making this harder than it needs to be 😄",
    "Pretty please? 🥺"
];

// ===== DOM Elements =====
const landingScreen = document.getElementById('landing-screen');
const revealScreen = document.getElementById('reveal-screen');
const mainContent = document.getElementById('main-content');
const yesBtn = document.getElementById('yes-btn');
const noBtn = document.getElementById('no-btn');
const teaseMessage = document.getElementById('tease-message');
const continueBtn = document.getElementById('continue-btn');

// ===== Landing Screen Logic =====

// YES Button Click
yesBtn.addEventListener('click', () => {
    // Hide landing, show reveal
    landingScreen.classList.remove('active');
    revealScreen.classList.add('active');

    // Create confetti
    createConfetti();
});

// NO Button Logic - Make it run away
noBtn.addEventListener('mouseenter', () => {
    if (window.innerWidth > 768) { // Only on desktop
        moveNoButton();
    }
});

noBtn.addEventListener('click', (e) => {
    e.preventDefault();
    if (window.innerWidth > 768) {
        moveNoButton();
    }
});

function moveNoButton() {
    noClickCount++;

    // Show tease message
    const messageIndex = Math.min(noClickCount - 1, teaseMessages.length - 1);
    teaseMessage.textContent = teaseMessages[messageIndex];

    // Add special effects after multiple attempts
    if (noClickCount >= 5) {
        noBtn.style.animation = 'shake 0.5s';
        setTimeout(() => {
            noBtn.style.animation = '';
        }, 500);
    }

    // Move button to random position
    const maxX = window.innerWidth - noBtn.offsetWidth - 40;
    const maxY = window.innerHeight - noBtn.offsetHeight - 40;

    const randomX = Math.random() * maxX;
    const randomY = Math.random() * maxY;

    noBtn.classList.add('running');
    noBtn.style.left = randomX + 'px';
    noBtn.style.top = randomY + 'px';
}

// Add shake animation
const style = document.createElement('style');
style.textContent = `
    @keyframes shake {
        0%, 100% { transform: translateX(0); }
        25% { transform: translateX(-10px); }
        75% { transform: translateX(10px); }
    }
`;
document.head.appendChild(style);

// ===== Confetti Creation =====
function createConfetti() {
    const confettiContainer = document.querySelector('.confetti-container');
    const colors = ['#ff6ec7', '#c084fc', '#ff1493', '#a855f7', '#e9d5ff', '#fce7f3'];

    for (let i = 0; i < 100; i++) {
        setTimeout(() => {
            const confetti = document.createElement('div');
            confetti.className = 'confetti';
            confetti.style.left = Math.random() * 100 + '%';
            confetti.style.background = colors[Math.floor(Math.random() * colors.length)];
            confetti.style.animationDelay = Math.random() * 2 + 's';
            confetti.style.animationDuration = (Math.random() * 2 + 2) + 's';
            confettiContainer.appendChild(confetti);

            // Remove after animation
            setTimeout(() => confetti.remove(), 5000);
        }, i * 30);
    }

    // Create flower confetti
    createFlowerConfetti();
}

// ===== Flower Confetti Creation =====
function createFlowerConfetti() {
    const flowerContainer = document.querySelector('.flower-confetti-container');
    if (!flowerContainer) return;

    const flowers = ['🌸', '🌺', '🌹', '🌷', '🌻', '💐', '🏵️', '🌼'];

    for (let i = 0; i < 80; i++) {
        setTimeout(() => {
            const flower = document.createElement('div');
            flower.textContent = flowers[Math.floor(Math.random() * flowers.length)];
            flower.style.position = 'absolute';
            flower.style.left = Math.random() * 100 + '%';
            flower.style.top = '-50px';
            flower.style.fontSize = (Math.random() * 20 + 20) + 'px';
            flower.style.animation = `confettiFall ${Math.random() * 3 + 3}s linear forwards`;
            flower.style.animationDelay = Math.random() * 2 + 's';
            flowerContainer.appendChild(flower);

            // Remove after animation
            setTimeout(() => flower.remove(), 6000);
        }, i * 40);
    }
}

// ===== Continue to Main Content =====
continueBtn.addEventListener('click', () => {
    revealScreen.classList.remove('active');
    mainContent.classList.add('active');

    // Smooth scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ===== Reasons Carousel =====
const reasonCard = document.querySelector('.reason-card');
const prevReasonBtn = document.getElementById('prev-reason');
const nextReasonBtn = document.getElementById('next-reason');
const reasonCounter = document.getElementById('reason-counter');

function updateReason() {
    const reason = reasons[currentReasonIndex];
    reasonCard.innerHTML = `
        <div class="reason-icon">${reason.icon}</div>
        <p class="reason-text">${reason.text}</p>
    `;
    reasonCounter.textContent = `${currentReasonIndex + 1} / ${reasons.length}`;
}

prevReasonBtn.addEventListener('click', () => {
    currentReasonIndex = (currentReasonIndex - 1 + reasons.length) % reasons.length;
    updateReason();
});

nextReasonBtn.addEventListener('click', () => {
    currentReasonIndex = (currentReasonIndex + 1) % reasons.length;
    updateReason();
});

// ===== Mini Game - Catch Hearts =====
const canvas = document.getElementById('game-canvas');
const ctx = canvas.getContext('2d');
const startGameBtn = document.getElementById('start-game');
const scoreDisplay = document.getElementById('score');

let hearts = [];
let basket = { x: 250, y: 350, width: 100, height: 20 };

// Mouse movement for basket
canvas.addEventListener('mousemove', (e) => {
    if (!gameActive) return;
    const rect = canvas.getBoundingClientRect();
    basket.x = e.clientX - rect.left - basket.width / 2;
    basket.x = Math.max(0, Math.min(canvas.width - basket.width, basket.x));
});

// Touch support for mobile
canvas.addEventListener('touchmove', (e) => {
    if (!gameActive) return;
    e.preventDefault();
    const rect = canvas.getBoundingClientRect();
    const touch = e.touches[0];
    basket.x = touch.clientX - rect.left - basket.width / 2;
    basket.x = Math.max(0, Math.min(canvas.width - basket.width, basket.x));
});

function startGame() {
    gameActive = true;
    gameScore = 0;
    hearts = [];
    scoreDisplay.textContent = gameScore;
    startGameBtn.textContent = 'Playing...';
    startGameBtn.disabled = true;

    // Game duration: 30 seconds
    const gameInterval = setInterval(() => {
        if (gameActive) {
            spawnHeart();
        }
    }, 1000);

    setTimeout(() => {
        gameActive = false;
        clearInterval(gameInterval);
        startGameBtn.textContent = 'Play Again';
        startGameBtn.disabled = false;
        alert(`Game Over! You caught ${gameScore} hearts! 💕`);
    }, 30000);

    gameLoop();
}

function spawnHeart() {
    hearts.push({
        x: Math.random() * (canvas.width - 30),
        y: -30,
        speed: 2 + Math.random() * 2
    });
}

function gameLoop() {
    if (!gameActive) return;

    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Draw basket
    ctx.fillStyle = '#c084fc';
    ctx.fillRect(basket.x, basket.y, basket.width, basket.height);
    ctx.fillStyle = '#a855f7';
    ctx.fillRect(basket.x, basket.y, basket.width, 5);

    // Update and draw hearts
    hearts = hearts.filter(heart => {
        heart.y += heart.speed;

        // Check collision with basket
        if (heart.y + 30 >= basket.y &&
            heart.y <= basket.y + basket.height &&
            heart.x + 30 >= basket.x &&
            heart.x <= basket.x + basket.width) {
            gameScore++;
            scoreDisplay.textContent = gameScore;
            return false; // Remove heart
        }

        // Remove if off screen
        if (heart.y > canvas.height) {
            return false;
        }

        // Draw heart
        ctx.font = '30px Arial';
        ctx.fillText('❤️', heart.x, heart.y);

        return true;
    });

    requestAnimationFrame(gameLoop);
}

startGameBtn.addEventListener('click', startGame);

// ===== Mario-style Jump Game =====
const marioCanvas = document.getElementById('mario-canvas');
const marioCtx = marioCanvas ? marioCanvas.getContext('2d') : null;
const startMarioBtn = document.getElementById('start-mario');
const marioScoreDisplay = document.getElementById('mario-score');

let marioGameActive = false;
let marioScore = 0;
let player = { x: 50, y: 200, width: 40, height: 40, velocityY: 0, jumping: false };
let obstacles = [];
let marioGameSpeed = 3;

// Space bar to jump
document.addEventListener('keydown', (e) => {
    if (e.code === 'Space' && marioGameActive && !player.jumping) {
        e.preventDefault();
        player.velocityY = -12;
        player.jumping = true;
    }
});

function startMarioGame() {
    marioGameActive = true;
    marioScore = 0;
    obstacles = [];
    player.y = 200;
    player.velocityY = 0;
    player.jumping = false;
    marioGameSpeed = 3;
    marioScoreDisplay.textContent = marioScore;
    startMarioBtn.textContent = 'Playing...';
    startMarioBtn.disabled = true;

    // Spawn obstacles
    const obstacleInterval = setInterval(() => {
        if (marioGameActive) {
            obstacles.push({
                x: marioCanvas.width,
                y: 240,
                width: 30,
                height: 60
            });
        }
    }, 2000);

    // Game duration: 60 seconds
    setTimeout(() => {
        marioGameActive = false;
        clearInterval(obstacleInterval);
        startMarioBtn.textContent = 'Play Again';
        startMarioBtn.disabled = false;
        alert(`Amazing! You scored ${marioScore} points! 💕`);
    }, 60000);

    marioGameLoop();
}

function marioGameLoop() {
    if (!marioGameActive) return;

    // Clear canvas
    marioCtx.clearRect(0, 0, marioCanvas.width, marioCanvas.height);

    // Draw ground
    marioCtx.fillStyle = '#c084fc';
    marioCtx.fillRect(0, 280, marioCanvas.width, 20);

    // Update player physics
    player.velocityY += 0.6; // Gravity
    player.y += player.velocityY;

    // Ground collision
    if (player.y >= 200) {
        player.y = 200;
        player.velocityY = 0;
        player.jumping = false;
    }

    // Draw player (heart character)
    marioCtx.font = '40px Arial';
    marioCtx.fillText('❤️', player.x, player.y + 40);

    // Update and draw obstacles
    obstacles = obstacles.filter(obstacle => {
        obstacle.x -= marioGameSpeed;

        // Check collision
        if (obstacle.x < player.x + player.width &&
            obstacle.x + obstacle.width > player.x &&
            obstacle.y < player.y + player.height &&
            obstacle.y + obstacle.height > player.y) {
            // Game over
            marioGameActive = false;
            startMarioBtn.textContent = 'Try Again';
            startMarioBtn.disabled = false;
            alert(`Oh no! You scored ${marioScore} points! 💔`);
            return false;
        }

        // Increase score when obstacle passes
        if (obstacle.x + obstacle.width < player.x && !obstacle.scored) {
            marioScore++;
            marioScoreDisplay.textContent = marioScore;
            obstacle.scored = true;

            // Increase difficulty
            if (marioScore % 5 === 0) {
                marioGameSpeed += 0.5;
            }
        }

        // Draw obstacle
        marioCtx.fillStyle = '#ff1493';
        marioCtx.fillRect(obstacle.x, obstacle.y, obstacle.width, obstacle.height);

        return obstacle.x > -obstacle.width;
    });

    // Draw score
    marioCtx.fillStyle = '#2d2d2d';
    marioCtx.font = '20px Bubblegum Sans';
    marioCtx.fillText(`Score: ${marioScore}`, 10, 30);

    requestAnimationFrame(marioGameLoop);
}

if (startMarioBtn) {
    startMarioBtn.addEventListener('click', startMarioGame);
}

// ===== Photo Gallery Lightbox =====
const photoItems = document.querySelectorAll('.photo-item');
const lightbox = document.getElementById('lightbox');
const lightboxClose = document.querySelector('.lightbox-close');
const lightboxCaption = document.querySelector('.lightbox-caption');

photoItems.forEach(item => {
    item.addEventListener('click', () => {
        const caption = item.querySelector('p').textContent;
        lightboxCaption.textContent = caption;
        lightbox.classList.add('active');
    });
});

lightboxClose.addEventListener('click', () => {
    lightbox.classList.remove('active');
});

lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) {
        lightbox.classList.remove('active');
    }
});

// ===== Secret Note =====
const unlockSecretBtn = document.getElementById('unlock-secret');
const secretNote = document.getElementById('secret-note');

unlockSecretBtn.addEventListener('click', () => {
    secretNote.classList.toggle('revealed');
    if (secretNote.classList.contains('revealed')) {
        unlockSecretBtn.textContent = 'Hide Secret 💌';
        unlockSecretBtn.style.background = 'linear-gradient(135deg, #a855f7, #c084fc)';
    } else {
        unlockSecretBtn.textContent = 'Unlock My Heart 💌';
        unlockSecretBtn.style.background = 'linear-gradient(135deg, #ff6ec7, #c084fc)';
    }
});

// ===== Smooth Scrolling for Navigation =====
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href');
        const targetSection = document.querySelector(targetId);

        if (targetSection) {
            const offsetTop = targetSection.offsetTop - 80; // Account for fixed nav
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// ===== Scroll Reveal Animation =====
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe timeline items
document.querySelectorAll('.timeline-item').forEach(item => {
    item.style.opacity = '0';
    item.style.transform = 'translateY(50px)';
    item.style.transition = 'all 0.6s ease';
    observer.observe(item);
});

// ===== Initialize =====
updateReason();

console.log('💗 Valentine\'s website loaded successfully!');

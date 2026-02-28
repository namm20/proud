let currentBite = 0;
const totalBites = 6;
let score = 0;
const affirmations = [
    "You are so hardworking! 💪",
    "I'm so proud of you! ✨",
    "You deserve the world 🌎",
    "Rest well, my hero 💖",
    "You did your best today! 🌟"
];

function showAlert(text) {
    document.getElementById('alert-msg').innerText = text;
    document.getElementById('custom-alert').classList.remove('hidden');
}

function closeAlert() {
    document.getElementById('custom-alert').classList.add('hidden');
}

function nextStep(step) {
    document.querySelectorAll('.card').forEach(c => c.classList.add('hidden'));
    document.getElementById('step' + step).classList.remove('hidden');
    if(step === 5) spawnHearts();
}

function startEating(emoji) {
    currentBite = 0;
    document.getElementById('eating-zone').innerText = emoji;
    nextStep(4);
}

function takeBite() {
    currentBite++;
    const dots = document.querySelectorAll('.dot');
    if (currentBite <= totalBites) {
        dots[currentBite - 1].classList.add('active');
        document.getElementById('eating-zone').style.transform = `scale(${1 - currentBite * 0.12})`;
    }

    if (currentBite === 1) {
        showAlert("Good boyy! Here's another one...");
    } else if (currentBite === 3) {
        document.getElementById('feed-text').innerText = "Almost done... so sweet right?";
    } else if (currentBite >= totalBites) {
        showAlert("All gone! You're such a good boy. Time for some love!");
        nextStep(5);
    }
}

function spawnHearts() {
    const canvas = document.getElementById('game-canvas');
    if (score >= 5) {
        setTimeout(() => nextStep(6), 1000);
        return;
    }

    const heart = document.createElement('div');
    heart.className = 'falling-heart';
    heart.innerText = '❤️';
    heart.style.left = Math.random() * 80 + 10 + '%';
    heart.style.top = '-30px';
    canvas.appendChild(heart);

    let pos = -30;
    const fall = setInterval(() => {
        pos += 2;
        heart.style.top = pos + 'px';
        if (pos > 150) {
            clearInterval(fall);
            heart.remove();
            if (score < 5) spawnHearts();
        }
    }, 30);

    heart.onclick = () => {
        clearInterval(fall);
        heart.remove();
        showAlert(affirmations[score]);
        score++;
        document.getElementById('score-text').innerText = `Caught: ${score}/5`;
        spawnHearts();
    };
}
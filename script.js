// script.js

// NO button movement logic
const noButton = document.getElementById('no-button');

noButton.addEventListener('mouseover', () => {
    const x = Math.random() * (window.innerWidth - noButton.offsetWidth);
    const y = Math.random() * (window.innerHeight - noButton.offsetHeight);
    noButton.style.transform = `translate(${x}px, ${y}px)`;
});

// YES button click handler
const yesButton = document.getElementById('yes-button');
yesButton.addEventListener('click', () => {
    alert('You clicked YES!');
});

// Falling hearts animation
function createHeart() {
    const heart = document.createElement('div');
    heart.className = 'heart';
    document.body.appendChild(heart);
    heart.style.left = `${Math.random() * 100}vw`;
    heart.style.animationDuration = `${Math.random() * 2 + 3}s`;

    setTimeout(() => {
        heart.remove();
    }, 5000);
}

setInterval(createHeart, 500);

// Display celebration message
function celebrate() {
    const message = document.createElement('div');
    message.textContent = 'Happy Valentine’s Day! 🎉';
    message.className = 'celebration-message';
    document.body.appendChild(message);
    setTimeout(() => {
        message.remove();
    }, 3000);
}

yesButton.addEventListener('click', celebrate);
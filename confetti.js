document.addEventListener('DOMContentLoaded', () => {
    const confettiContainer = document.querySelector('.confetti-container');
    const colors = ['#f44336', '#e91e63', '#9c27b0', '#673ab7', '#3f51b5', '#2196f3', '#00bcd4', '#009688', '#4caf50', '#8bc34a', '#ffeb3b', '#ffc107', '#ff9800', '#ff5722'];
    const numConfetti = 50; 

    for (let i = 0; i < numConfetti; i++) {
        const confetti = document.createElement('div');
        confetti.style.width = `${Math.random() * 10 + 5}px`;
        confetti.style.height = `${Math.random() * 15 + 5}px`;
        confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.position = 'absolute';
        confetti.style.left = `${Math.random() * 100}vw`;
        confetti.style.animation = `fall ${Math.random() * 5 + 5}s linear infinite`;
        confetti.style.animationDelay = `-${Math.random() * 5}s`; 
        confetti.style.opacity = '0.7';
        confetti.style.borderRadius = '2px';
        
        confettiContainer.appendChild(confetti);
    }
});
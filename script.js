document.addEventListener('DOMContentLoaded', () => {
    // 1. Project Card Flip Animation Logic
    document.querySelectorAll('.flip-card').forEach(card => {
        const front = card.querySelector('.flip-card-front');
        const backButton = card.querySelector('.btn-back');

        // Event listener to flip the card (by clicking the front)
        front.addEventListener('click', () => {
            card.classList.add('flipped');
        });

        // Event listener to flip the card back (by clicking the button)
        backButton.addEventListener('click', (event) => {
            event.stopPropagation(); // Prevents the 'click' event from bubbling up to the card container
            card.classList.remove('flipped');
        });
    });

    // 2. Smooth Scrolling for Hero buttons
    document.querySelector('.btn-primary').addEventListener('click', () => {
        // Scrolls to the projects section
        document.getElementById('projects').scrollIntoView({ behavior: 'smooth' });
    });

    document.querySelector('.btn-secondary').addEventListener('click', () => {
        // Scrolls to the contact section
        document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
    });

    document.querySelector('.btn-certifications').addEventListener('click', () => {
        // Scrolls to the projects section
        document.getElementById('projects').scrollIntoView({ behavior: 'smooth' });
    });

});
// Smooth scroll to About section
const aboutBtn = document.querySelector('.btn');

aboutBtn.addEventListener('click', function (e) {
    e.preventDefault();
    document.querySelector('#about').scrollIntoView({
        behavior: 'smooth'
    });
});

// Welcome message in console
window.addEventListener('load', function () {
    console.log("Welcome to Enoch Adediran's personal website!");
});

// Skill hover animation
const skills = document.querySelectorAll('.skills span');

skills.forEach(skill => {
    skill.addEventListener('mouseenter', () => {
        skill.style.transform = 'scale(1.1)';
        skill.style.transition = '0.3s';
    });

    skill.addEventListener('mouseleave', () => {
        skill.style.transform = 'scale(1)';
    });
});

// Automatically update footer year
const footerText = document.querySelector('footer p');
const currentYear = new Date().getFullYear();
footerText.textContent = `© ${currentYear} Enoch Adediran. All Rights Reserved.`;
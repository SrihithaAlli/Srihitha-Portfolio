

// ===== Light / Dark mode toggle =====
(function () {
    const root = document.documentElement;
    const btn = document.getElementById('theme-toggle');

    function applyTheme(theme) {
        if (theme === 'dark') {
            root.setAttribute('data-theme', 'dark');
        } else {
            root.removeAttribute('data-theme');
        }
        if (btn) {
            btn.innerHTML = theme === 'dark'
                ? '<i class="bi bi-sun-fill"></i>'
                : '<i class="bi bi-moon-fill"></i>';
        }
    }

    let saved = null;
    try { saved = localStorage.getItem('theme'); } catch (e) {}
    applyTheme(saved === 'dark' ? 'dark' : 'light');

    if (btn) {
        btn.addEventListener('click', function () {
            const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
            applyTheme(next);
            try { localStorage.setItem('theme', next); } catch (e) {}
        });
    }
})();

// ===== Magnetic buttons + cursor trail =====
(function () {
    const touch = window.matchMedia('(hover: none)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (touch || reduced) {
        console.log('Cursor effects are off (touch screen or reduced motion).');
        return;
    }

    // ---- Magnetic buttons ----
    const strength = 0.3;
    const buttons = document.querySelectorAll('.primary-btn, .secondary-btn, .resume-btn');

    buttons.forEach(function (btn) {
        btn.addEventListener('mousemove', function (e) {
            const rect = btn.getBoundingClientRect();
            const x = (e.clientX - (rect.left + rect.width / 2)) * strength;
            const y = (e.clientY - (rect.top + rect.height / 2)) * strength;
            btn.style.transform = 'translate(' + x + 'px, ' + (y - 3) + 'px)';
        });

        btn.addEventListener('mouseleave', function () {
            btn.style.transform = '';
        });
    });

    // ---- Soft trail ----
    let lastTime = 0;

    document.addEventListener('mousemove', function (e) {
        const now = Date.now();
        if (now - lastTime < 35) return;
        lastTime = now;

        const dot = document.createElement('div');
        dot.className = 'trail-dot';
        dot.style.transform = 'translate(' + e.clientX + 'px, ' + e.clientY + 'px)';
        document.body.appendChild(dot);

        setTimeout(function () {
            dot.remove();
        }, 700);
    });
})();

const roles = [
    "Aspiring Software Developer",
    "AI & ML Enthusiast",
    "Python Developer",
    "Java Developer"
];

let roleIndex = 0;
let characterIndex = 0;
let deleting = false;

function typeEffect() {

    const typingElement = document.getElementById("typing-text");

    if (!typingElement) return;

    const currentRole = roles[roleIndex];

    if (deleting) {
        characterIndex--;
    } else {
        characterIndex++;
    }

    typingElement.textContent =
        currentRole.substring(0, characterIndex);

    let speed = deleting ? 45 : 90;

    if (!deleting && characterIndex === currentRole.length) {
        deleting = true;
        speed = 1400;
    }

    if (deleting && characterIndex === 0) {
        deleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        speed = 400;
    }

    setTimeout(typeEffect, speed);
}

document.addEventListener("DOMContentLoaded", typeEffect);


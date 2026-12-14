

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

// ===== Soft color trail =====
(function () {
    if (window.matchMedia('(hover: none)').matches) return;

    let lastTime = 0;
    let toggle = false;

    document.addEventListener('mousemove', function (e) {
        const now = Date.now();
        if (now - lastTime < 30) return;
        lastTime = now;

        const dot = document.createElement('div');
        dot.className = 'trail-dot ' + (toggle ? 'green' : 'gold');
        toggle = !toggle;

        dot.style.left = e.clientX + 'px';
        dot.style.top = e.clientY + 'px';
        dot.style.setProperty('--tx', (Math.random() * 16 - 8) + 'px');
        dot.style.setProperty('--ty', (Math.random() * 16 - 8) + 'px');

        document.body.appendChild(dot);
        setTimeout(function () { dot.remove(); }, 800);
    });
})();

// ===== Back to top =====
(function () {
    const btn = document.getElementById('back-to-top');
    if (!btn) return;

    window.addEventListener('scroll', function () {
        if (window.scrollY > 400) {
            btn.classList.add('show');
        } else {
            btn.classList.remove('show');
        }
    });

    btn.addEventListener('click', function () {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
})();

// ===== Active menu highlight =====
(function () {
    const links = document.querySelectorAll('.navbar-nav .nav-link[href^="#"]');
    const sections = Array.from(links)
        .map(function (l) { return document.querySelector(l.getAttribute('href')); })
        .filter(Boolean);

    if (!sections.length) return;

    function update() {
        const y = window.scrollY + 120;
        let current = sections[0];

        sections.forEach(function (s) {
            if (s.offsetTop <= y) current = s;
        });

        if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 5) {
            current = sections[sections.length - 1];
        }

        links.forEach(function (l) {
            l.classList.toggle('active', l.getAttribute('href') === '#' + current.id);
        });
    }

    window.addEventListener('scroll', update);
    window.addEventListener('load', update);
    update();
})();

// ===== Magnetic buttons =====
(function () {
    if (window.matchMedia('(hover: none)').matches) return;

    const strength = 0.3;
    const buttons = document.querySelectorAll('.primary-btn, .secondary-btn, .resume-btn');

    buttons.forEach(function (btn) {
        btn.addEventListener('mouseenter', function () {
            btn.classList.add('magnet-active');
        });

        btn.addEventListener('mousemove', function (e) {
            const rect = btn.getBoundingClientRect();
            const x = (e.clientX - (rect.left + rect.width / 2)) * strength;
            const y = (e.clientY - (rect.top + rect.height / 2)) * strength;
            btn.style.transform = 'translate(' + x + 'px, ' + (y - 3) + 'px)';
        });

        btn.addEventListener('mouseleave', function () {
            btn.classList.remove('magnet-active');
            btn.style.transform = '';
        });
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


/* =================================
   TWILIGHT ATMOSPHERE INTERACTION
================================= */

document.addEventListener("DOMContentLoaded", function () {

    const twilightBtn = document.getElementById("twilightBtn");
    const twilightIcon = document.getElementById("twilightIcon");
    const twilightLabel = document.getElementById("twilightLabel");

    if (!twilightBtn) return;

    function applyTwilight(isDark) {

        document.body.classList.toggle("twilight-mode", isDark);

        twilightBtn.classList.toggle("is-active", isDark);

        twilightBtn.setAttribute("aria-pressed", isDark);

        if (isDark) {

            twilightIcon.className = "bi bi-moon-stars-fill";
            twilightLabel.textContent = "Midnight Mode";

        } else {

            twilightIcon.className = "bi bi-stars";
            twilightLabel.textContent = "Atmosphere";

        }

        localStorage.setItem("portfolio-theme", isDark ? "dark" : "light");
    }

    // Restore previously selected theme

    const savedTheme = localStorage.getItem("portfolio-theme");

    applyTwilight(savedTheme === "dark");

    // Activate or deactivate twilight

    twilightBtn.addEventListener("click", function () {

        const isDark = !document.body.classList.contains("twilight-mode");

        applyTwilight(isDark);

    });

});

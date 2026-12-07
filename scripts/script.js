const body = document.body;
const hamburger = document.getElementById('hamburger');

// Responsive Menu
hamburger.addEventListener('click', toggleMenu);

function toggleMenu() {
    body.classList.toggle('show');

    const isOpen = body.classList.contains('show');
    hamburger.setAttribute('aria-expanded', isOpen);
}

// Close the menu with the Escape key and return focus to the button
document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && body.classList.contains('show')) {
        body.classList.remove('show');
        hamburger.setAttribute('aria-expanded', 'false');
        hamburger.focus();
    }
});

// Shared navigation and newsletter
(function () {
    const menu = document.getElementById('site-nav');
    const button = document.getElementById('hamburger');
    const desktopMenu = window.matchMedia('(min-width: 48em)');

    function closeMenu() {
        document.body.classList.remove('show');
        button.setAttribute('aria-expanded', 'false');
    }

    if (menu && button) {
        menu.addEventListener('click', function (event) {
            if (event.target.closest('a')) {
                closeMenu();
            }
        });
        desktopMenu.addEventListener('change', closeMenu);
    }

    const form = document.querySelector('.newsletter-form');
    const status = document.querySelector('.newsletter-status');

    if (form && status) {
        form.addEventListener('submit', function (event) {
            event.preventDefault();
            status.textContent = 'Newsletter registration is not available yet.';
        });
    }
})();

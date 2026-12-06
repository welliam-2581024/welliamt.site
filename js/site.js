const menuBtn = document.getElementById('menu-btn');
const menu = document.getElementById('menu');

menuBtn.addEventListener('click', () => {
    const open = menuBtn.getAttribute('aria-expanded') === 'true';
    menuBtn.setAttribute('aria-expanded', String(!open));
    menu.classList.toggle('hidden');
});

menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    if (window.innerWidth < 768) {
        menu.classList.add('hidden');
        menuBtn.setAttribute('aria-expanded', 'false');
    }
}));
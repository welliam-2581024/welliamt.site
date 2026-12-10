const menuBtn = document.getElementById('menu-btn');
const menu = document.getElementById('menu');

const kampusBtn = document.getElementById('kampus-btn');
const kampusItem = kampusBtn ? kampusBtn.closest('li') : null;

function setKampus(open) {
    if (!kampusItem) return;
    kampusItem.dataset.open = String(open);
    kampusBtn.setAttribute('aria-expanded', String(open));
}

if (kampusBtn) {
    kampusBtn.addEventListener('click', () => setKampus(kampusItem.dataset.open !== 'true'));

    document.addEventListener('click', e => {
        if (!kampusItem.contains(e.target)) setKampus(false);
    });

    document.addEventListener('keydown', e => {
        if (e.key === 'Escape' && kampusItem.dataset.open === 'true') {
            setKampus(false);
            kampusBtn.focus();
        }
    });
}

menuBtn.addEventListener('click', () => {
    const open = menuBtn.getAttribute('aria-expanded') === 'true';
    menuBtn.setAttribute('aria-expanded', String(!open));
    menu.classList.toggle('hidden');
    if (open) setKampus(false); // saat menu HP ditutup, dropdown Kampus ikut tertutup
});

menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    if (window.innerWidth < 768) {
        menu.classList.add('hidden');
        menuBtn.setAttribute('aria-expanded', 'false');
        setKampus(false);
    }
}));
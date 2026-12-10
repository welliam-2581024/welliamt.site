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
    if (open) setKampus(false);
});

menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    if (window.innerWidth < 768) {
        menu.classList.add('hidden');
        menuBtn.setAttribute('aria-expanded', 'false');
        setKampus(false);
    }
}));

(function () {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion || !('IntersectionObserver' in window)) return;

    const style = document.createElement('style');
    style.textContent = `
        html .reveal {
            opacity: 0;
            transform: translateY(28px);
            transition: opacity .7s ease, transform .7s ease;
            transition-delay: var(--reveal-delay, 0ms);
        }
        html .reveal.is-visible,
        html .is-visible > .reveal {
            opacity: 1;
            transform: none;
        }`;
    document.head.appendChild(style);

    const skip = el =>
        el.classList.contains('hidden') ||
        el.matches('[role="status"], [role="alert"], [aria-live], script, template');

    const isGroup = el =>
        el.children.length >= 2 &&
        (el.matches('ul, ol') || [...el.classList].some(c => c === 'grid' || c === 'flex' || c.startsWith('space-y')));

    const finish = (el, delay) => setTimeout(() => {
        el.classList.remove('reveal', 'is-visible');
        el.style.removeProperty('--reveal-delay');
    }, delay + 800);

    const observer = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            const el = entry.target;
            el.classList.add('is-visible');
            obs.unobserve(el);

            if (el.dataset.revealGroup) {
                [...el.children].forEach((child, i) => finish(child, Math.min(i, 6) * 100));
            } else {
                finish(el, 0);
            }
        });
    }, { threshold: 0, rootMargin: '0px 0px -10% 0px' });

    document.querySelectorAll('main section').forEach(section => {
        [...section.children].forEach(child => {
            if (skip(child)) return;

            if (isGroup(child)) {
                [...child.children].forEach((item, i) => {
                    if (skip(item)) return;
                    item.classList.add('reveal');
                    item.style.setProperty('--reveal-delay', `${Math.min(i, 6) * 100}ms`);
                });
                child.dataset.revealGroup = 'true';
                observer.observe(child);
            } else {
                child.classList.add('reveal');
                observer.observe(child);
            }
        });
    });
})();
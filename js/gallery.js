// Galeri: satu foto tampil sekaligus, bisa digeser atau dipindah dengan tombol
const track = document.getElementById('gallery-track');
const slides = [...track.children];
const dots = document.getElementById('gallery-dots');
let index = 0;

const goTo = i => track.scrollTo({ left: i * track.clientWidth, behavior: 'smooth' });

// Titik indikator (klik untuk pindah ke foto tertentu)
slides.forEach((_, i) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.setAttribute('aria-label', `Tampilkan foto ${i + 1}`);
    b.className = 'h-2.5 rounded-full transition-all focus-visible:ring-2 focus-visible:ring-[#002EB4] focus-visible:ring-offset-2 focus-visible:outline-none';
    b.onclick = () => goTo(i);
    dots.appendChild(b);
});

// Perbarui titik sesuai foto yang sedang terlihat
function update() {
    index = Math.min(slides.length - 1, Math.max(0, Math.round(track.scrollLeft / track.clientWidth)));
    [...dots.children].forEach((b, n) => {
        b.classList.toggle('w-8', n === index);
        b.classList.toggle('bg-[#0033B8]', n === index);
        b.classList.toggle('w-2.5', n !== index);
        b.classList.toggle('bg-slate-300', n !== index);
    });
}

track.addEventListener('scroll', update, { passive: true });
document.getElementById('gallery-prev').addEventListener('click', () => goTo((index - 1 + slides.length) % slides.length));
document.getElementById('gallery-next').addEventListener('click', () => goTo((index + 1) % slides.length));

// Saat ukuran layar berubah, tetap di foto yang sama
window.addEventListener('resize', () => track.scrollTo({ left: index * track.clientWidth, behavior: 'instant' }));

update();
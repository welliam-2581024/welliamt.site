// Slider video: satu video tampil sekaligus, bisa digeser atau dipindah dengan tombol/titik
const videoTrack = document.getElementById('video-track');
const videoSlides = [...videoTrack.children];
const videoDots = document.getElementById('video-dots');
const videoDescs = [...document.querySelectorAll('[data-video-desc]')];
let videoIndex = 0;

const goToVideo = i => videoTrack.scrollTo({ left: i * videoTrack.clientWidth, behavior: 'smooth' });

// Hentikan video yang tidak sedang tampil (file video sendiri maupun YouTube)
function pauseOthers(active) {
    videoSlides.forEach((slide, n) => {
        if (n === active) return;
        slide.querySelectorAll('video').forEach(v => v.pause());
        slide.querySelectorAll('iframe').forEach(f => {
            f.contentWindow?.postMessage('{"event":"command","func":"pauseVideo","args":""}', '*');
        });
    });
}

// Titik indikator
videoSlides.forEach((_, i) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.setAttribute('aria-label', `Tampilkan video ${i + 1}`);
    b.className = 'h-2.5 rounded-full transition-all focus-visible:ring-2 focus-visible:ring-[#002EB4] focus-visible:ring-offset-2 focus-visible:outline-none';
    b.onclick = () => goToVideo(i);
    videoDots.appendChild(b);
});

function updateVideo() {
    const i = Math.min(videoSlides.length - 1, Math.max(0, Math.round(videoTrack.scrollLeft / videoTrack.clientWidth)));
    if (i !== videoIndex) pauseOthers(i);
    videoIndex = i;

    [...videoDots.children].forEach((b, n) => {
        b.classList.toggle('w-8', n === i);
        b.classList.toggle('bg-[#0033B8]', n === i);
        b.classList.toggle('w-2.5', n !== i);
        b.classList.toggle('bg-slate-300', n !== i);
        b.setAttribute('aria-current', n === i ? 'true' : 'false');
    });

    // Keterangan di kanan ikut berganti
    videoDescs.forEach((d, n) => d.hidden = n !== i);
}

videoTrack.addEventListener('scroll', updateVideo, { passive: true });
document.getElementById('video-prev').addEventListener('click', () => goToVideo((videoIndex - 1 + videoSlides.length) % videoSlides.length));
document.getElementById('video-next').addEventListener('click', () => goToVideo((videoIndex + 1) % videoSlides.length));

// Saat ukuran layar berubah, tetap di video yang sama
window.addEventListener('resize', () => videoTrack.scrollTo({ left: videoIndex * videoTrack.clientWidth, behavior: 'instant' }));

updateVideo();
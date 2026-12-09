const form = document.getElementById('reg-form');
const summary = document.getElementById('form-summary');
const status = document.getElementById('form-status');

const val = id => document.getElementById(id).value.trim();

const rules = {
    nama: () => val('nama') ? '' : 'Nama lengkap wajib diisi.',
    nim: () => val('nim') ? '' : 'NIM wajib diisi.',
    email: () => {
        const v = val('email');
        if (!v) return 'Alamat email wajib diisi.';
        return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) ? '' : 'Format email tidak valid. Contoh: nama@email.com';
    },
    fakultas: () => val('fakultas') ? '' : 'Pilih fakultas/jurusan.',
    lahir: () => {
        const v = val('lahir');
        if (!v) return 'Tanggal lahir wajib diisi.';
        return new Date(v) > new Date() ? 'Tanggal lahir tidak boleh di masa depan.' : '';
    },
    gender: () => form.querySelector('input[name="gender"]:checked') ? '' : 'Pilih jenis kelamin.',
    alamat: () => val('alamat') ? '' : 'Alamat wajib diisi.',
    telepon: () => {
        const v = val('telepon');
        if (!v) return 'Nomor telepon wajib diisi.';
        if (!/^\d+$/.test(v)) return 'Nomor telepon hanya boleh berisi angka (tanpa spasi, tanda + atau -).';
        if (v.length < 10) return 'Nomor telepon minimal 10 digit.';
        if (v.length > 15) return 'Nomor telepon maksimal 15 digit.';
        return '';
    }
};

function showError(id, message) {
    const err = document.getElementById(`err-${id}`);
    err.textContent = message;
    err.classList.toggle('hidden', !message);
    if (id !== 'gender') document.getElementById(id).setAttribute('aria-invalid', message ? 'true' : 'false');
}

function clearAll() {
    Object.keys(rules).forEach(id => showError(id, ''));
    summary.classList.add('hidden');
}

form.addEventListener('submit', e => {
    e.preventDefault();
    status.classList.add('hidden');

    const problems = [];
    Object.entries(rules).forEach(([id, check]) => {
        const message = check();
        showError(id, message);
        if (message) problems.push(id);
    });

    if (problems.length) {
        summary.textContent = `Formulir belum bisa dikirim: ada ${problems.length} kolom yang perlu diperbaiki. Lihat pesan merah di bawah tiap kolom.`;
        summary.classList.remove('hidden');
        const first = problems[0];
        (first === 'gender' ? form.querySelector('input[name="gender"]') : document.getElementById(first)).focus();
        return;
    }

    summary.classList.add('hidden');
    status.textContent = 'Validasi berhasil. Ini adalah formulir demonstrasi, jadi tidak ada data yang dikirim atau disimpan.';
    status.classList.remove('hidden');
    form.reset();
    status.focus();
});

['input', 'change'].forEach(type => form.addEventListener(type, e => {
    const id = e.target.name === 'gender' ? 'gender' : e.target.id;
    if (rules[id] && !document.getElementById(`err-${id}`).classList.contains('hidden')) {
        showError(id, rules[id]());
    }
}));

form.addEventListener('reset', clearAll);
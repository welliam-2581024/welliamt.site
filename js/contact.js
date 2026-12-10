const form = document.getElementById('reg-form');
const summary = document.getElementById('form-summary');
const status = document.getElementById('form-status');

const val = id => document.getElementById(id).value.trim();

const rules = {
    nama: () => val('nama') ? '' : 'Full name is required.',
    nim: () => val('nim') ? '' : 'Student ID (NIM) is required.',
    email: () => {
        const v = val('email');
        if (!v) return 'Email address is required.';
        return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) ? '' : 'Invalid email format. Example: name@email.com';
    },
    fakultas: () => val('fakultas') ? '' : 'Please select a major.',
    lahir: () => {
        const v = val('lahir');
        if (!v) return 'Date of birth is required.';
        return new Date(v) > new Date() ? 'Date of birth cannot be in the future.' : '';
    },
    gender: () => form.querySelector('input[name="gender"]:checked') ? '' : 'Please select a gender.',
    alamat: () => val('alamat') ? '' : 'Address is required.',
    telepon: () => {
        const v = val('telepon');
        if (!v) return 'Phone number is required.';
        if (!/^\d+$/.test(v)) return 'Phone number may only contain digits (no spaces, + or -).';
        if (v.length < 10) return 'Phone number must be at least 10 digits.';
        if (v.length > 15) return 'Phone number must be at most 15 digits.';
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
        summary.textContent = `The form cannot be submitted yet: ${problems.length} field${problems.length > 1 ? 's need' : ' needs'} fixing. See the red message below each field.`;
        summary.classList.remove('hidden');
        const first = problems[0];
        (first === 'gender' ? form.querySelector('input[name="gender"]') : document.getElementById(first)).focus();
        return;
    }

    summary.classList.add('hidden');
    status.textContent = 'Validation successful. This is a demo form, so no data was sent or stored.';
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
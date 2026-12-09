const NIM = '2581024';
const lastTwo = parseInt(NIM.slice(-2), 10);
const postId = lastTwo === 0 ? 100 : lastTwo;
const url = `https://jsonplaceholder.typicode.com/posts/${postId}`;

const stateBox = document.getElementById('post-state');
const card = document.getElementById('post-card');

function showLoading() {
    card.classList.add('hidden');
    stateBox.innerHTML = `
        <div class="flex items-center gap-3 rounded-xl bg-blue-50 px-5 py-4 text-[#0033B8]">
            <span aria-hidden="true" class="h-5 w-5 animate-spin rounded-full border-2 border-[#0033B8] border-t-transparent motion-reduce:animate-none"></span>
            <span>Memuat data post nomor ${postId}...</span>
        </div>`;
}

function showError(message) {
    card.classList.add('hidden');
    stateBox.innerHTML = `
        <div role="alert" class="rounded-xl border border-red-200 bg-red-50 px-5 py-4 text-red-700">
            <p class="font-semibold">Data tidak dapat ditampilkan.</p>
            <p class="mt-1 text-sm"></p>
            <button type="button" id="retry" class="mt-4 rounded-md bg-[#0033B8] px-4 py-2 text-sm font-semibold text-white transition duration-300 hover:bg-[#002590] focus-visible:ring-2 focus-visible:ring-[#0033B8] focus-visible:ring-offset-2 focus-visible:outline-none">Coba lagi</button>
        </div>`;
    stateBox.querySelector('p.text-sm').textContent = message;
    document.getElementById('retry').addEventListener('click', loadPost);
}

function showPost(post) {
    stateBox.innerHTML = '';
    document.getElementById('post-id').textContent = post.id;
    document.getElementById('post-title').textContent = post.title;
    document.getElementById('post-body').textContent = post.body;
    document.getElementById('post-user').textContent = post.userId;
    const link = document.getElementById('post-url');
    link.textContent = url;
    link.href = url;
    card.classList.remove('hidden');
}

async function loadPost() {
    showLoading();
    try {
        const res = await fetch(url);
        if (!res.ok) throw new Error(`Server membalas dengan status ${res.status}.`);
        const post = await res.json();
        if (!post || !post.id) throw new Error('Tidak ada post yang dikembalikan untuk nomor ini.');
        showPost(post);
    } catch (err) {
        showError(err instanceof TypeError
            ? 'Tidak dapat terhubung ke server. Periksa koneksi internet Anda.'
            : err.message);
    }
}

loadPost();
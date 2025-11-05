
// Referensi DOM
const menuForm = document.getElementById('menuForm');
const menuList = document.getElementById('menuList');

// Jika elemen tidak ditemukan, hentikan dan beri pesan ke console
if (!menuForm || !menuList) {
  console.error('Elemen #menuForm atau #menuList tidak ditemukan di DOM. Pastikan id di index.html sesuai.');
}

// State sederhana
let menus = [];

// Event submit form
if (menuForm) {
  menuForm.addEventListener('submit', e => {
    e.preventDefault();

    // Ambil nilai dengan aman (cek elemen ada)
    const nameEl = document.getElementById('name');
    const priceEl = document.getElementById('price');
    const descEl = document.getElementById('desc');
    const imageEl = document.getElementById('image');

    const name = nameEl ? nameEl.value.trim() : '';
    const price = priceEl ? priceEl.value.trim() : '';
    const desc = descEl ? descEl.value.trim() : '';
    const image = imageEl ? imageEl.value.trim() : '';

    if (!name || !price) return alert('Nama dan harga wajib diisi!');

    const menu = {
      id: Date.now(),
      name,
      price,
      desc,
      image: image || 'https://images.unsplash.com/photo-1600891964599-f61ba0e24092?w=800'
    };

    menus.push(menu);
    renderMenus();
    menuForm.reset();
  });
}

// Render fungsi: pastikan menggunakan join('') setelah map untuk menghasilkan string
function renderMenus() {
  if (!menuList) return;

  if (menus.length === 0) {
    menuList.innerHTML = '<p class="empty">Tambahkan menu dulu 😊</p>';
    return;
  }

  // buat HTML dari array menus — penting: .join('') untuk menggabungkan array menjadi string
  menuList.innerHTML = menus.map(m => `
    <div class="card" data-id="${m.id}">
      <img src="${escapeHtml(m.image)}" alt="${escapeHtml(m.name)}">
      <div class="card-content">
        <h3>${escapeHtml(m.name)}</h3>
        <p class="price">Rp ${Number(m.price).toLocaleString()}</p>
        <p>${escapeHtml(m.desc || 'Menu spesial restoran kami 🍽️')}</p>
      </div>
    </div>
  `).join(''); // <<-- penting

  // (opsional) bisa tambahkan listener click untuk tombol edit/hapus bila ada
}

// Utility sederhana untuk mencegah injeksi HTML (minimal)
function escapeHtml(str) {
  return String(str || '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

// Render awal (jika mau menampilkan starter items, bisa push dulu)
renderMenus();

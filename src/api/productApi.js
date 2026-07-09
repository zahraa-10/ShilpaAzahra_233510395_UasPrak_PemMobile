// Ketentuan Wajib #7 (API)
// supaya status loading/berhasil/gagal bisa ditangani dengan jelas di UI (lihat StatusView.js).

const BASE_URL = 'https://dummyjson.com';

export async function fetchProducts(limit = 100) {
  const res = await fetch(`${BASE_URL}/products?limit=${limit}`);
  if (!res.ok) {
    throw new Error('Gagal mengambil data produk dari server.');
  }
  const data = await res.json();
  return data.products;
}

// Simulasi login menggunakan endpoint auth resmi DummyJSON.
export async function loginUser(username, password) {
  const res = await fetch(`${BASE_URL}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, password, expiresInMins: 30 }),
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.message || 'Username atau password salah.');
  }

  return res.json();
}

// Simulasi pendaftaran akun (DummyJSON tidak menyimpan data secara permanen)
export async function registerUser(userData) {
  const res = await fetch(`${BASE_URL}/users/add`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(userData),
  });

  if (!res.ok) {
    throw new Error('Gagal mendaftar akun, coba lagi.');
  }

  return res.json();
}

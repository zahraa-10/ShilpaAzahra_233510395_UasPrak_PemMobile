# KampusMarket

MVP aplikasi marketplace jual-beli barang bekas mahasiswa, dibuat untuk UAS Praktikum
Pemrograman Mobile (React Native & Expo). Data produk & simulasi login memakai API
publik [DummyJSON](https://dummyjson.com).

## 1. Persiapan (sekali saja)

Pastikan sudah terinstall di komputer:
- Node.js LTS (18/20)
- Expo Go (di HP Android/iOS) — untuk uji coba langsung tanpa emulator

Project ini sudah disesuaikan untuk **Expo SDK 54** (React Native 0.81, React 19.1).

## 2. Cara menjalankan project

```bash
# 1. masuk ke folder project
cd KampusMarket

# 2. install semua dependency
npm install

# 3. pastikan versi semua paket Expo cocok dengan SDK yang terpasang
npx expo install --fix

# 4. jalankan project
npx expo start
```

Jika kamu memakai versi SDK lain (bukan 54), langkah `npx expo install --fix` di atas
akan otomatis menyesuaikan versi setiap paket tanpa perlu edit `package.json` manual.

Setelah `expo start` jalan, scan QR code yang muncul di terminal menggunakan
aplikasi **Expo Go** di HP kamu (Android/iOS harus terhubung ke WiFi yang sama
dengan laptop). Bisa juga tekan `w` di terminal untuk membuka versi web.

## 3. Login (simulasi)

Aplikasi memakai endpoint resmi `POST https://dummyjson.com/auth/login`.
Gunakan akun demo, contoh:

- Username: `emilys`
- Password: `emilyspass`

Daftar akun demo lain bisa dicek di https://dummyjson.com/users (field
`username` dan `password`).

Halaman **Daftar Akun** melakukan validasi penuh (nama, format email, panjang
password) lalu mengirim data ke `POST https://dummyjson.com/users/add` sebagai
simulasi pendaftaran (DummyJSON tidak menyimpan data secara permanen).

## 4. Struktur folder

```
KampusMarket/
├── App.js                     # entry point, membungkus AuthProvider & CartProvider
├── src/
│   ├── api/productApi.js      # semua request ke DummyJSON (produk, login, register)
│   ├── context/
│   │   ├── AuthContext.js     # state login global
│   │   └── CartContext.js     # state keranjang/wishlist global
│   ├── components/            # komponen reusable
│   │   ├── CustomButton.js
│   │   ├── InputField.js
│   │   ├── ProductCard.js
│   │   ├── CategoryChip.js
│   │   └── StatusView.js
│   ├── screens/
│   │   ├── LoginScreen.js
│   │   ├── RegisterScreen.js
│   │   ├── HomeScreen.js          # Katalog Produk
│   │   ├── ProductDetailScreen.js
│   │   ├── CartScreen.js          # Keranjang/Wishlist
│   │   └── ProfileScreen.js
│   ├── navigation/
│   │   ├── AppNavigator.js    # root: Auth vs Main berdasarkan status login
│   │   ├── AuthStack.js       # Login -> Register
│   │   ├── HomeStack.js       # Home -> Detail Produk
│   │   └── MainTabs.js        # Bottom tab: Home, Keranjang, Profil
│   └── utils/validators.js    # validasi form
```

## 5. Pemetaan ke Ketentuan Wajib Soal UAS

| # | Ketentuan | Implementasi |
|---|-----------|---------------|
| 1 | Layout (Flexbox) | 3 halaman utama: `LoginScreen`, `HomeScreen` (Katalog), `ProductDetailScreen`. Semua style pakai Flexbox (`StyleSheet`), dan `ProductCard` memakai `useWindowDimensions` agar lebar kartu otomatis menyesuaikan ukuran layar HP. |
| 2 | Komponen | Minimal 3 komponen reusable: `CustomButton`, `InputField`, `ProductCard` (plus `CategoryChip` & `StatusView` sebagai pendukung), dipakai berulang di banyak halaman. |
| 3 | Lists | `FlatList` di `HomeScreen` (daftar produk, 2 kolom) dan `CartScreen` (daftar keranjang). |
| 4 | State & Hooks | `search` & `selectedCategory` (useState) di `HomeScreen`, difilter dengan `useMemo` supaya tidak lag saat mengetik. |
| 5 | Form | `LoginScreen` (validasi field wajib) & `RegisterScreen` (validasi nama, format email regex, panjang password ≥ 6) di `utils/validators.js`. |
| 6 | Navigasi | `AppNavigator` menentukan `AuthStack` (Login/Register) atau `MainTabs` (Home, Keranjang, Profil) berdasarkan `isLoggedIn`. Dari tab Home bisa masuk ke Detail Produk lewat `HomeStack`. |
| 7 | API | `src/api/productApi.js` fetch ke `dummyjson.com/products`; status `loading` / `success` / `error` ditangani jelas lewat `StatusView` sehingga tidak crash saat gagal fetch. |

## 6. Catatan pengumpulan

Sesuai soal, yang perlu disiapkan untuk submit:
1. Push seluruh folder ini ke repository GitHub.
2. Rekam video demo aplikasi berjalan (login → katalog → search/filter →
   detail produk → tambah ke keranjang → cek tab Profil → logout), upload ke
   YouTube/Google Drive.
3. Kumpulkan link repo + link video sebelum tenggat.

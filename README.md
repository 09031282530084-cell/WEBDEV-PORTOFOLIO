# Portofolio Olivia Dwi Lestari Jeniferiska

Website portofolio berbasis HTML5 semantik, CSS modular, dan JavaScript murni (ES Modules) tanpa dependensi eksternal.

## Cara Menjalankan
Karena memakai ES Modules (`<script type="module">`), jalankan melalui server lokal.
1. **VS Code** - Klik kanan `index.html`, lalu pilih **Open with Live Server**.
2. **Terminal** - Jalankan `python -m http.server 8000` di dalam folder ini, lalu buka `http://localhost:8000`.

Untuk publikasi, unggah seluruh isi folder `portofolio/` ke GitHub Pages atau Netlify.
Jangan lupa menyalin file foto profil (`foto.png`) ke folder `img/foto.png` (dan tangkapan layar proyek rasio 16 banding 9 ukuran di bawah 300 KB jika ingin ditambahkan).

## Struktur Folder
- `index.html` - Struktur utama halaman semantik.
- `css/` - `style.css`, `base.css`, `tema.css`, `layout.css`, `komponen.css`, `animasi.css`.
- `js/` - `main.js`, `tema-awal.js`, `data/` (`data-profil.js`, `data-proyek.js`, `data-pengalaman.js`), `modules/` (`dom.js`, `tema.js`, `navigasi.js`, `profil.js`, `proyek.js`, `pengalaman.js`, `kontak.js`, `foto.js`, `efek.js`).
- `img/` - Aset gambar (`foto.png` dan tangkapan layar proyek).

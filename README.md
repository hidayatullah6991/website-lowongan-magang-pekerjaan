# KarierKu — Website Informasi Lowongan Magang dan Pekerjaan

## Identitas Mahasiswa
- Nama: Hidayatullah
- NIM: 240191700221
- Kelas: 05SISE002
- Nomor absensi: 7 (Tujuh)
- Tema: Website Informasi Lowongan Magang dan Pekerjaan

## Deskripsi
KarierKu adalah website informasi lowongan magang dan pekerjaan. Pengunjung dapat melihat daftar posisi, nama perusahaan, jenis pekerjaan, lokasi, persyaratan, deskripsi, tautan pendaftaran, dan tenggat pendaftaran. Website juga menyediakan formulir untuk menambahkan informasi lowongan.

## Fitur
1. Halaman utama dan navigasi ke bagian lowongan, tentang, formulir, dan kontak.
2. Daftar lowongan dibaca dari file JSON menggunakan AJAX jQuery.
3. Pencarian berdasarkan posisi atau nama perusahaan.
4. Filter berdasarkan jenis pekerjaan dan lokasi.
5. Filter kategori melalui tombol tab dan pengurutan tenggat.
6. Detail lowongan dalam modal.
7. Formulir tambah lowongan dengan validasi kolom wajib, tanggal, dan URL.
8. Hapus lowongan dari daftar.
9. Notifikasi berhasil/gagal.
10. Efek tampilan menggunakan jQuery (`fadeIn`, `fadeOut`, `animate`, `toggleClass`).
11. Desain responsif untuk desktop dan smartphone.

## Teknologi
- HTML5
- CSS3 (responsive design dan media query)
- JavaScript (array, function, filter, event handling)
- DOM manipulation
- jQuery 3.7.1
- AJAX (`$.ajax`) untuk mengambil `data/lowongan.json`

## Struktur Folder
```text
karierku/
├── index.html
├── README.md
├── css/
│   └── style.css
├── js/
│   └── script.js
├── data/
│   └── lowongan.json
└── assets/
```

## Cara Menjalankan
**Disarankan menggunakan Visual Studio Code + ekstensi Live Server.**
1. Ekstrak folder `karierku`.
2. Buka folder tersebut di Visual Studio Code.
3. Pastikan komputer terhubung ke internet karena jQuery dan Google Fonts dimuat melalui CDN.
4. Klik kanan `index.html`, pilih **Open with Live Server**.
5. Website terbuka di browser. AJAX membaca file `data/lowongan.json` melalui server lokal.


## Catatan Penyimpanan Data
Data awal berasal dari `data/lowongan.json`. Penambahan dan penghapusan data pada contoh project ini hanya mengubah array JavaScript selama halaman dibuka; perubahan tidak disimpan permanen ke JSON/server. Untuk penyimpanan permanen diperlukan backend dan database, misalnya PHP + MySQL.

## Screenshot
Simpan screenshot tampilan website ke folder `screenshots/`, lalu tambahkan gambar di sini, contoh:
```md
![Tampilan halaman utama](assets/halaman utama.jpg)
![Tampilan daftar lowongan](assets/daftar lowongan kerja.jpg)
![Tampilan formulir](assets/formulir pendaftaran.jpg)
```

## Video Tutorial
- Tautan video: https://drive.google.com/file/d/1XubUGCreQCtU0HWKah135VjhZpF8oMBY/view?usp=sharing

## Rencana Penjelasan Video (±30 menit)
1. Perkenalan, identitas, dan tujuan website (2 menit).
2. Demo navigasi dan halaman utama (3 menit).
3. Demo pencarian, filter, urutan, dan detail lowongan (5 menit).
4. Demo formulir tambah lowongan dan validasi (4 menit).
5. Demo hapus data dan notifikasi (3 menit).
6. Penjelasan struktur HTML dan elemen DOM (4 menit).
7. Penjelasan CSS responsif (3 menit).
8. Penjelasan JavaScript, event handling, jQuery, dan AJAX JSON (5 menit).
9. Kesimpulan (1 menit).

## Pengumpulan
Unggah seluruh folder project ke repository GitHub. Lengkapi identitas, screenshot, dan tautan video di README ini. Kumpulkan satu tautan repository GitHub sesuai instruksi dosen.

# Hamzah Fauzi & Partners — versi referensi

Situs statis dengan HTML, CSS, dan JavaScript. Beranda dan halaman daftar berita mengikuti tampilan referensi [advokathfp.com](https://advokathfp.com/). Pengerjaan ini tidak mengubah situs asli.

## Cara membuka

Buka `index.html` langsung di browser. Tidak perlu instalasi atau build. Font dan aset tampilan disimpan dalam folder proyek. Tautan ke WhatsApp, media sosial, dan artikel lengkap memerlukan internet.

- `index.html` — beranda, bidang keahlian, tim, dan formulir konsultasi.
- `berita.html` — daftar berita; setiap kartu menautkan ke artikel lengkap di situs sumber.
- `assets/style.css` — tata letak responsif, warna, tipografi, dan efek animasi.
- `assets/nav.js` — membuka dan menutup menu navigasi di layar sempit.
- `assets/motion.js` — menampilkan kartu dan judul secara bertahap saat digulir; menghormati pengaturan pengurangan gerakan perangkat.
- `assets/steps.js` — navigasi langkah "Cara Kami Bekerja".
- `assets/depth.js` — efek 3D: lambang di beranda dan kartu yang miring mengikuti kursor.
- `assets/booking.js` — validasi formulir dan pembuatan draf di WhatsApp. Formulir tidak menyimpan data di server dan tidak mengirim pesan secara otomatis.

## Sebelum dipublikasikan

Pastikan Anda memiliki izin menggunakan logo, foto, dan materi situs sumber. Periksa ulang nama kantor, anggota tim, ulasan, alamat, dan nomor kontak. Untuk mengganti nomor WhatsApp, perbarui `whatsappNumber` di `assets/booking.js` serta tautan `wa.me` dan `tel:` di kedua halaman. Lisensi font ada di `assets/fonts`.

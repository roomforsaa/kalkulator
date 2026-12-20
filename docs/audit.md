# Audit dan Refactoring: Kalkulator Gauss-Jordan

## Inventaris sebelum

- `index.html`: halaman selamat datang.
- `kalkulator.html`: antarmuka pemilihan ukuran matriks dan input.
- `script.js`: 482 baris, satu file global.
- `style.css`: 6.426 byte.
- Tidak ada `package.json`, uji, dokumentasi developer, atau repositori Git
  lokal. Repository GitHub `roomforsaa/kalkulator` baru dibuat.

## Keputusan pengelompokan

SATU proyek: kalkulator Gauss-Jordan, dengan halaman beranda dan halaman
kalkulator.

## Refactoring

- Membuat `js/core/gauss-jordan.js` untuk logika RREF dan format angka.
- Membuat `js/pages/calculator.js` untuk DOM, input, dan tampilan langkah.
- Memindahkan CSS ke `css/style.css`.
- Mengganti `onclick` dengan tombol ber-`id` dan listener DOM.
- Mempertahankan `legacy/script.original.js` dan `legacy/README.md`.
- Menambahkan `package.json`, `tests/`, README, dan LICENSE.

Perbaikan bug:

1. `tabelHasil` sebelumnya ditambahkan ke container dua kali; kini hanya satu
   kali melalui `innerHTML` pada bagian hasil.
2. `gaussJordan` sebelumnya hanya eliminasi maju dan tidak membersihkan entri
   di atas pivot. Kini ditambahkan eliminasi mundur sehingga hasil benar-benar
   RREF.

## Verifikasi

- `npm test`: 5 passed, 0 failed.
- Uji mencakup 2×2/3×3 solusi tunggal, sistem tidak konsisten, variabel bebas,
  immutabilitas input, dan format angka.
- Smoke test browser: sistem 3×3 dengan solusi `(1, 2, 3)` menampilkan
  `x1 = 1`, `x2 = 2`, `x3 = 3` dan jenis solusi tunggal.
- Bukti perhitungan: `CALC-010` untuk sistem 3×3 dengan solusi (1,2,3).
- Server lokal `http://localhost:8080/` dipakai untuk smoke test.

## Keterbatasan

- Hanya matriks bujur sangkar 2×2–5×5 dengan kolom konstanta.
- Input desimal/integer; pecahan ditulis sebagai desimal.
- Tidak ada riwayat penyelesaian atau server.

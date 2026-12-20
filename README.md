# Kalkulator Gauss-Jordan

Kalkulator statis untuk menyelesaikan sistem linear persamaan dengan eliminasi
Gauss-Jordan. Pengguna memilih ukuran matriks (2×2 sampai 5×5), mengisi matriks
augmentasi `[A | b]`, lalu melihat langkah reduksi dan jenis solusinya: tunggal,
tak hingga, atau tidak konsisten.

## Cara menjalankan

Aplikasi ini statis, tidak perlu build.

```bash
cd kalkulator
python3 -m http.server 8080
```

Buka `http://localhost:8080/` untuk halaman awal, lalu
`http://localhost:8080/kalkulator.html` untuk kalkulator. Buka langsung
`kalkulator.html` juga dapat, tetapi server lokal lebih aman untuk modul ES.

## Struktur

```text
kalkulator/
├── index.html                  Halaman selamat datang
├── kalkulator.html             Halaman kalkulator
├── css/style.css               Gaya
├── js/core/gauss-jordan.js     Logika RREF dan format angka
├── js/pages/calculator.js      DOM, input, dan tampilan langkah
├── docs/audit.md                  Audit dan refactoring
├── tests/gauss-jordan.test.js  Uji unit Node test runner
├── legacy/script.original.js   Salinan asli sebelum refactoring
└── package.json
```

## Uji

```bash
npm test
```

Uji mencakup sistem 2×2 dan 3×3 dengan solusi tunggal, sistem tidak konsisten,
sistem dengan variabel bebas, serta pembuktian bahwa matriks input tidak diubah.
`npm test` meloloskan 5 tes. Bukti perhitungan: `CALC-010` untuk sistem 3×3.
`gaussJordan` kini mengeksekusi eliminasi maju dan mundur, sehingga hasilnya
benar-benar RREF, bukan sekadar bentuk baris tangga.

## Perubahan refactoring

- `script.js` dipecah menjadi `js/core/gauss-jordan.js` dan
  `js/pages/calculator.js`.
- Event handler `onclick` diganti listener DOM dengan `id`.
- Gaya dipindah ke `css/style.css`.
- Kesalahan penambahan tabel hasil dua kali diperbaiki.
- Eliminasi mundur ditambahkan agar matriks benar-benar RREF.
- Kode asli dipertahankan di `legacy/script.original.js`.

## Keterbatasan

- Hanya matriks bujur sangkar dengan kolom konstanta tambahan.
- Input berupa angka desimal/integer; pecahan ditulis sebagai desimal.
- Tidak ada penyimpanan riwayat atau server.
- Penyelesaian parametrik memakai parameter `t`, `s`, `u`, `v`, `w` untuk
  maksimal lima variabel bebas.

## Lisensi

MIT. Lihat `LICENSE`.

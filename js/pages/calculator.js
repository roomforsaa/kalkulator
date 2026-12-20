// Halaman kalkulator Gauss-Jordan: membuat input dan menampilkan langkah.

import { gaussJordan, formatAngka } from "../core/gauss-jordan.js";

function buatMatriks() {
    const ukuran = Number(document.getElementById("ukuran").value);
    const container = document.getElementById("matriks-container");
    container.innerHTML = "";

    const matriks = document.createElement("div");
    matriks.className = "matriks";
    matriks.style.gridTemplateColumns = `repeat(${ukuran + 1}, 65px)`;

    for (let i = 0; i < ukuran; i++) {
        for (let j = 0; j <= ukuran; j++) {
            const input = document.createElement("input");
            input.type = "number";
            input.step = "any";
            input.placeholder = j === ukuran ? "b" : "0";
            input.id = `a-${i}-${j}`;
            matriks.appendChild(input);
        }
    }

    container.appendChild(matriks);
}

function escapeHtml(value) {
    return String(value)
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;");
}

function matrixTable(matrix, ukuran, className) {
    return `<table class="tabel-matriks ${className}">
        ${matrix.map((row) => `<tr>${row.map((nilai, kolom) =>
            `<td class="${kolom === ukuran ? "kolom-konstanta" : ""}">${formatAngka(nilai)}</td>`
        ).join("")}</tr>`).join("")}
    </table>`;
}

function hitungMatriks() {
    const ukuran = Number(document.getElementById("ukuran").value);
    const matrix = [];

    for (let i = 0; i < ukuran; i++) {
        const row = [];
        for (let j = 0; j <= ukuran; j++) {
            const input = document.getElementById(`a-${i}-${j}`);
            if (!input || input.value === "") {
                alert("Semua elemen matriks harus diisi!");
                return;
            }
            const nilai = Number(input.value);
            if (!Number.isFinite(nilai)) {
                alert("Masukkan angka yang valid!");
                return;
            }
            row.push(nilai);
        }
        matrix.push(row);
    }

    const proses = gaussJordan(matrix);
    const hasil = proses.hasil;
    const langkah = proses.langkah;

    let adaKontradiksi = false;
    let jumlahPivot = 0;
    const kolomPivot = [];

    for (let i = 0; i < ukuran; i++) {
        let semuaNol = true;
        for (let j = 0; j < ukuran; j++) {
            if (Math.abs(hasil[i][j]) > 1e-10) {
                semuaNol = false;
                break;
            }
        }

        if (semuaNol && Math.abs(hasil[i][ukuran]) > 1e-10) {
            adaKontradiksi = true;
        }

        if (!semuaNol) {
            jumlahPivot++;
            for (let j = 0; j < ukuran; j++) {
                if (Math.abs(hasil[i][j]) > 1e-10) {
                    kolomPivot.push(j);
                    break;
                }
            }
        }
    }

    const variabelBebas = [];
    for (let j = 0; j < ukuran; j++) {
        if (!kolomPivot.includes(j)) variabelBebas.push(j);
    }

    let jenisSolusi = "";
    if (adaKontradiksi) {
        jenisSolusi = "Sistem tidak memiliki solusi.";
    } else if (jumlahPivot === ukuran) {
        jenisSolusi = "Sistem memiliki solusi tunggal.";
    } else {
        jenisSolusi = "Sistem memiliki tak hingga banyak solusi.";
    }

    const container = document.getElementById("hasil-container");
    container.innerHTML = "";

    const bagianLangkah = document.createElement("div");
    bagianLangkah.className = "bagian-langkah";
    bagianLangkah.innerHTML = `<h3>Langkah-langkah Gauss-Jordan</h3>
        ${langkah.map((item, index) => `
            <div class="kartu-langkah">
                <h4>Langkah ${index}: ${escapeHtml(item.keterangan)}</h4>
                ${matrixTable(item.matriks, ukuran, "")}
            </div>`).join("")}
    `;

    const bagianHasil = document.createElement("div");
    bagianHasil.className = "bagian-hasil";
    bagianHasil.innerHTML = `<h3>Hasil Akhir</h3>${matrixTable(hasil, ukuran, "tabel-hasil")}`;

    const bagianKesimpulan = document.createElement("div");
    bagianKesimpulan.className = "bagian-kesimpulan";
    bagianKesimpulan.innerHTML = `<h3>Kesimpulan Solusi</h3><p>${jenisSolusi}</p>`;

    if (!adaKontradiksi && jumlahPivot === ukuran) {
        for (let i = 0; i < ukuran; i++) {
            const teks = document.createElement("p");
            teks.innerHTML = `x<sub>${i + 1}</sub> = ${formatAngka(hasil[i][ukuran])}`;
            bagianKesimpulan.appendChild(teks);
        }
    }

    if (!adaKontradiksi && jumlahPivot < ukuran) {
        const parameter = ["t", "s", "u", "v", "w"];
        const namaParameter = {};
        variabelBebas.forEach((kolom, index) => {
            namaParameter[kolom] = parameter[index] || `t${index + 1}`;
        });

        variabelBebas.forEach((kolom) => {
            const teks = document.createElement("p");
            teks.innerHTML = `x<sub>${kolom + 1}</sub> = ${namaParameter[kolom]}`;
            bagianKesimpulan.appendChild(teks);
        });

        for (let i = 0; i < kolomPivot.length; i++) {
            const kolom = kolomPivot[i];
            let persamaan = formatAngka(hasil[i][ukuran]);

            for (const j of variabelBebas) {
                const koefisien = -hasil[i][j];
                if (Math.abs(koefisien) <= 1e-10) continue;

                const tanda = koefisien > 0 ? " + " : " - ";
                const nilaiKoefisien = Math.abs(koefisien);
                const teksKoefisien = nilaiKoefisien === 1
                    ? ""
                    : formatAngka(nilaiKoefisien);

                persamaan += tanda + teksKoefisien + namaParameter[j];
            }

            const teks = document.createElement("p");
            teks.innerHTML = `x<sub>${kolom + 1}</sub> = ${persamaan}`;
            bagianKesimpulan.appendChild(teks);
        }
    }

    container.appendChild(bagianLangkah);
    container.appendChild(bagianHasil);
    container.appendChild(bagianKesimpulan);
}

document.getElementById("buat-matriks").addEventListener("click", buatMatriks);
document.getElementById("hitung-matriks").addEventListener("click", hitungMatriks);

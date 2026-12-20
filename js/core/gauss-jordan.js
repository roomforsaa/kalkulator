// Kalkulator Gauss-Jordan: logika matriks dan format angka.

export const formatAngka = (nilai) => Number(nilai.toFixed(4)).toString();

/**
 * Mengurangi matriks augmented [A | b] menjadi bentuk rumah tangga
 * terkurangi (RREF) dengan eliminasi Gauss-Jordan.
 *
 * @param {number[][]} matrix Matriks augmented; kolom terakhir adalah b.
 * @returns {{hasil: number[][], langkah: Array<{keterangan: string, matriks: number[][]}>}}
 */
export function gaussJordan(matrix) {
    // Salinan matriks agar data asli tidak berubah.
    const A = matrix.map((row) => [...row]);
    const rows = A.length;
    const cols = A[0].length;
    let pivotRow = 0;
    const pivotColumns = [];
    const pivotRows = [];
    const langkah = [];

    const simpanLangkah = (keterangan) => {
        langkah.push({
            keterangan,
            matriks: A.map((row) => [...row]),
        });
    };

    simpanLangkah("Matriks awal");

    // Proses setiap kolom koefisien, bukan kolom konstanta.
    for (let col = 0; col < cols - 1; col++) {
        if (pivotRow >= rows) break;

        let selectedRow = pivotRow;
        while (
            selectedRow < rows &&
            Math.abs(A[selectedRow][col]) < 1e-10
        ) {
            selectedRow++;
        }

        if (selectedRow === rows) continue;

        if (selectedRow !== pivotRow) {
            [A[pivotRow], A[selectedRow]] = [
                A[selectedRow],
                A[pivotRow],
            ];
            simpanLangkah(
                `Tukar baris B${pivotRow + 1} dengan B${selectedRow + 1}`,
            );
        }

        const pivot = A[pivotRow][col];
        if (Math.abs(pivot - 1) > 1e-10) {
            for (let j = 0; j < cols; j++) {
                A[pivotRow][j] /= pivot;
            }
            simpanLangkah(
                `B${pivotRow + 1} dibagi ${formatAngka(pivot)}`,
            );
        }

        for (let i = 0; i < rows; i++) {
            if (i === pivotRow) continue;

            const factor = A[i][col];
            if (Math.abs(factor) > 1e-10) {
                for (let j = 0; j < cols; j++) {
                    A[i][j] -= factor * A[pivotRow][j];
                }
                simpanLangkah(
                    `B${i + 1} dikurangi ${formatAngka(factor)} × B${pivotRow + 1}`,
                );
            }
        }

        pivotRows.push(pivotRow);
        pivotColumns.push(col);
        pivotRow++;
    }

    // Eliminasi maju agar benar-benar RREF: bersihkan di atas pivot.
    for (let p = pivotColumns.length - 1; p >= 0; p--) {
        const col = pivotColumns[p];
        const row = pivotRows[p];

        for (let i = 0; i < rows; i++) {
            if (i === row) continue;

            const factor = A[i][col];
            if (Math.abs(factor) <= 1e-10) continue;

            for (let j = 0; j < cols; j++) {
                A[i][j] -= factor * A[row][j];
            }

            simpanLangkah(
                `B${i + 1} dikurangi ${formatAngka(factor)} × B${row + 1} (eliminasi maju)`,
            );
        }
    }

    return { hasil: A, langkah: langkah };
}

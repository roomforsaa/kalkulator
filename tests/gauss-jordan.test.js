import test from "node:test";
import assert from "node:assert/strict";

import { formatAngka, gaussJordan } from "../js/core/gauss-jordan.js";

const closeMatrix = (actual, expected, tolerance = 1e-9) => {
    assert.equal(actual.length, expected.length);
    actual.forEach((row, i) => {
        assert.equal(row.length, expected[i].length);
        row.forEach((value, j) => {
            assert.ok(
                Math.abs(value - expected[i][j]) <= tolerance,
                `Elemen [${i}][${j}] = ${value}, harapan ${expected[i][j]}`,
            );
        });
    });
};

test("formatAngka membulatkan empat digit dan menghapus nol teral", () => {
    assert.equal(formatAngka(1.234567), "1.2346");
    assert.equal(formatAngka(2), "2");
    assert.equal(formatAngka(-0.00001), "0");
});

test("sistem 2x2 dengan solusi tunggal", () => {
    const input = [
        [2, 1, 5],
        [1, -1, 1],
    ];
    const salinan = input.map((row) => [...row]);
    const { hasil } = gaussJordan(input);

    closeMatrix(hasil, [
        [1, 0, 2],
        [0, 1, 1],
    ]);
    assert.deepEqual(input, salinan, "matriks input tidak boleh berubah");
});

test("sistem 3x3 dengan solusi tunggal", () => {
    const { hasil } = gaussJordan([
        [1, 1, 1, 6],
        [0, 2, 5, 19],
        [2, 2, 1, 9],
    ]);

    closeMatrix(hasil, [
        [1, 0, 0, 1],
        [0, 1, 0, 2],
        [0, 0, 1, 3],
    ]);
});

test("sistem tidak konsisten menghasilkan baris 0 = 1", () => {
    const { hasil } = gaussJordan([
        [1, 1, 2],
        [1, 1, 3],
    ]);

    assert.ok(Math.abs(hasil[0][0] - 1) < 1e-10);
    assert.ok(Math.abs(hasil[0][1] - 1) < 1e-10);
    assert.ok(Math.abs(hasil[0][2] - 2) < 1e-10);
    assert.ok(Math.abs(hasil[1][0]) < 1e-10);
    assert.ok(Math.abs(hasil[1][1]) < 1e-10);
    assert.ok(Math.abs(hasil[1][2] - 1) < 1e-10);
});

test("sistem dengan variabel bebas menghasilkan baris nol", () => {
    const { hasil } = gaussJordan([
        [1, 1, 2],
        [2, 2, 4],
    ]);

    closeMatrix(hasil, [
        [1, 1, 2],
        [0, 0, 0],
    ]);
});

const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// Fungsi konversi nilai angka ke huruf
function konversiNilai(nilai) {
  if (nilai >= 85 && nilai <= 100) {
    return 'A';
  } else if (nilai >= 70 && nilai < 85) {
    return 'B';
  } else if (nilai >= 55 && nilai < 70) {
    return 'C';
  } else if (nilai >= 40 && nilai < 55) {
    return 'D';
  } else if (nilai >= 0 && nilai < 40) {
    return 'E';
  } else {
    return 'Nilai tidak valid (harus antara 0–100)';
  }
}

rl.question("Masukkan nilai (0–100): ", (input) => {
  const nilaiAngka = parseInt(input);

  if (!isNaN(nilaiAngka)) {
    const nilaiHuruf = konversiNilai(nilaiAngka);
    console.log(`Nilai huruf: ${nilaiHuruf}`);
  } else {
    console.log("Input bukan angka yang valid.");
  }

  rl.close();
});

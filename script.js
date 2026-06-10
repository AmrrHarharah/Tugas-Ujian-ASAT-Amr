let inputnilai = document.getElementById("inputnilai");
let cekbutton = document.getElementById("cekbutton");
let hasil = document.getElementById("hasil");

function cekNilai(nilai, callback) {
  if (nilai >= 75) {
    callback("Selamat Anda Lulus  🎉");
  } else {
    callback("Maaf Anda Tidak Lulus 😢");
  }
}

function tampilkanHasil(pesan) {
  hasil.textContent = pesan;
}

cekbutton.addEventListener("click", () => {
  let nilai = Number(inputnilai.value);

  cekNilai(nilai, tampilkanHasil);
});

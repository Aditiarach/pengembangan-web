function beliCemilan(uang, harga, nama, waktu, callback) {
  console.log(`Kamu ingin membeli ${nama}...`);
  setTimeout(() => {
    if (uang >= harga) {
      uang -= harga;
      console.log(`Kamu jajan ${nama} dengan harga Rp. ${harga}`);
      console.log(`Sisa uang kamu Rp. ${uang}\n`);
      callback(uang);
    } else {
      console.log(`Maaf uang kamu belum cukup untuk membeli ${nama}`);
      console.log(`Sisa uang kamu sebesar Rp. ${uang}\n`);
      callback(uang);
    }
  }, waktu * 1000);
}

// Program utama
let uangAwal = 10000;

beliCemilan(uangAwal, 5000, "boba", 5, (sisaUang) => {
  beliCemilan(sisaUang, 8000, "seblak", 9, () => {
    console.log("Selesai jajan");
  });
});
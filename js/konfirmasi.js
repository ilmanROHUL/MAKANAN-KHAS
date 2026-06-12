document.addEventListener("DOMContentLoaded", function () {

  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  if (cart.length === 0) return;

  let total = 0;
  let totalItem = 0;

  cart.forEach(item => {
    total += item.harga * item.qty;
    totalItem += item.qty;
  });

  const kode = "TRX-" + Date.now();

  document.getElementById("kodeTransaksi").value = kode;
  document.getElementById("nominalTransfer").value = total;
  document.getElementById("ringkasanPesanan").innerText =
    `${totalItem} item dari ${cart.length} produk`;
  document.getElementById("totalBayar").innerText =
    total.toLocaleString("id-ID");
});


// ===============================
// SIMPAN RIWAYAT
// ===============================
function simpanKeRiwayatPembelian() {

  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  if (cart.length === 0) return;

  let total = 0;
  let jumlahItem = 0;

  cart.forEach(item => {
    total += item.harga * item.qty;
    jumlahItem += item.qty;
  });

  let riwayat = JSON.parse(localStorage.getItem("riwayatPembelian")) || [];

  const transaksiBaru = {
    kode: document.getElementById("kodeTransaksi").value,
    tanggal: new Date().toLocaleString("id-ID"),
    jumlahItem,
    total,
    status: "Menunggu",
    metode: document.getElementById("metodePembayaran").value,
    produk: cart
  };

  riwayat.push(transaksiBaru);
  localStorage.setItem("riwayatPembelian", JSON.stringify(riwayat));
}


// ===============================
// CEK METODE
// ===============================
function cekMetode() {
  const metode = document.getElementById("metodePembayaran").value;
  const infoDana = document.getElementById("infoDana");

  infoDana.style.display = metode === "dana" ? "block" : "none";
}


// ===============================
// KIRIM KE WA
// ===============================
function kirimKeWA() {

  simpanKeRiwayatPembelian();

  const kode = document.getElementById("kodeTransaksi").value;
  const metode = document.getElementById("metodePembayaran").value;
  const nominal = document.getElementById("nominalTransfer").value;
  const tanggal = document.getElementById("tanggalBayar").value;

  if (!kode || !metode || !tanggal) {
    alert("Lengkapi data terlebih dahulu");
    return;
  }

  let pesan = `
Halo Admin, saya ingin konfirmasi pesanan.

Kode Transaksi: ${kode}
Metode Pembayaran: ${metode.toUpperCase()}
Total Bayar: Rp ${Number(nominal).toLocaleString("id-ID")}
Tanggal: ${tanggal}
`;

  if (metode === "dana") {
    pesan += `
Pembayaran via DANA
Nomor DANA: 082387188492
a.n Thrift Fashion Berkualitas
`;
  } else {
    pesan += `
Metode COD (Bayar di Tempat)
`;
  }

  pesan += `\nTerima kasih.`;

  const nomorAdmin = "6285365516422";
  const url = `https://wa.me/${nomorAdmin}?text=${encodeURIComponent(pesan)}`;

  window.open(url, "_blank");
  localStorage.removeItem("cart");

  alert("Pesanan berhasil dikirim!");
}

document.addEventListener("DOMContentLoaded", function () {
  console.log("KERANJANG JS JALAN");

  const cartItemsContainer = document.getElementById("cart-items");
  const cartTitle = document.querySelector(".cart-title");
  const cartDesc = document.querySelector(".cart-desc");
  const cartLink = document.querySelector(".cart-link");
  const cartActions = document.querySelector(".cart-actions");

  // 🔎 AMBIL DATA DARI SEMUA KEMUNGKINAN KEY
  let cart =
    JSON.parse(localStorage.getItem("cart")) ||
    JSON.parse(localStorage.getItem("keranjang")) ||
    JSON.parse(localStorage.getItem("cartItems")) ||
    [];

  console.log("ISI CART:", cart);

  if (!cart || cart.length === 0) {
    return;
  }

  // SEMBUNYIKAN TEKS KOSONG
  cartTitle.style.display = "none";
  cartDesc.style.display = "none";
  cartLink.style.display = "none";
  cartActions.style.display = "none";

  cartItemsContainer.innerHTML = "";

  cart.forEach((item, index) => {
    cartItemsContainer.innerHTML += `
      <div class="cart-item">
        <img src="${item.gambar || item.image}" class="cart-img">
        <div class="cart-info">
          <h3>${item.nama || item.name}</h3>
          <p>Harga: Rp ${Number(item.harga || item.price).toLocaleString("id-ID")}</p>
          <p>Jumlah: ${item.qty || 1}</p>
        </div>
        <button onclick="removeItem(${index})">❌</button>
      </div>
    `;
  });
});

function removeItem(index) {
  let cart =
    JSON.parse(localStorage.getItem("cart")) ||
    JSON.parse(localStorage.getItem("keranjang")) ||
    [];

  cart.splice(index, 1);
  localStorage.setItem("cart", JSON.stringify(cart));
  localStorage.setItem("keranjang", JSON.stringify(cart));
  location.reload();
}

document.addEventListener("DOMContentLoaded", tampilkanKeranjang);

function tampilkanKeranjang() {
  const container = document.getElementById("cart-items");

  let cart =
    JSON.parse(localStorage.getItem("cart")) ||
    JSON.parse(localStorage.getItem("keranjang")) ||
    [];

  if (cart.length === 0) {
    container.innerHTML = "<p>Keranjang kosong</p>";
    return;
  }

  let totalSemua = 0;
  container.innerHTML = "";

  cart.forEach((item, index) => {
    const totalItem = item.harga * item.qty;
    totalSemua += totalItem;

    container.innerHTML += `
      <div class="cart-item">
        <img src="${item.gambar}" class="cart-img">

        <div class="cart-info">
          <h3>${item.nama}</h3>
          <p>Harga: Rp ${item.harga.toLocaleString("id-ID")}</p>

          <div class="qty-control">
            <button onclick="ubahQty(${index}, -1)">−</button>
            <span>${item.qty}</span>
            <button onclick="ubahQty(${index}, 1)">+</button>
          </div>

          <p><strong>Total: Rp ${totalItem.toLocaleString("id-ID")}</strong></p>
        </div>

        <button class="cart-remove" onclick="hapusItem(${index})">✖</button>
      </div>
    `;
  });

  container.innerHTML += `
    <div class="cart-total">
      <h3>Total Belanja: Rp ${totalSemua.toLocaleString("id-ID")}</h3>
      <button class="btn-checkout" onclick="checkout()">
        Lanjut ke Konfirmasi Pembayaran
      </button>
    </div>
  `;
}

// ➕ ➖ TANPA RELOAD
function ubahQty(index, perubahan) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  cart[index].qty += perubahan;

  if (cart[index].qty <= 0) {
    cart.splice(index, 1);
  }

  localStorage.setItem("cart", JSON.stringify(cart));
  tampilkanKeranjang(); // render ulang TANPA reload
}

// ❌ HAPUS
function hapusItem(index) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  cart.splice(index, 1);
  localStorage.setItem("cart", JSON.stringify(cart));
  tampilkanKeranjang();
}

// CHECKOUT
function checkout() {
  window.location.href = "konfirmasi_pembayaran.html";
}

// === STEP 1: SIMPAN RIWAYAT PEMBELIAN ===

// ambil riwayat lama (jika ada)
let riwayat = JSON.parse(localStorage.getItem("riwayatPembelian")) || [];

// ambil cart
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// hitung jumlah item
let jumlahItem = 0;
cart.forEach(item => {
  jumlahItem += item.qty;
});

// buat data transaksi
const dataTransaksi = {
  kode: kode,                 // kode transaksi
  tanggal: new Date().toLocaleString("id-ID"),
  total: total,               // total bayar
  jumlahItem: jumlahItem,     // total item
  status: "Menunggu",         // status awal
  produk: cart.map(item => ({
    nama: item.nama,
    qty: item.qty,
    harga: item.harga
  }))
};

// simpan ke riwayat
riwayat.push(dataTransaksi);
localStorage.setItem("riwayatPembelian", JSON.stringify(riwayat));

function simpanKeRiwayatPembelian() {

  // ambil cart dari keranjang (kode kamu SUDAH ADA)
  const cart =
    JSON.parse(localStorage.getItem("cart")) ||
    JSON.parse(localStorage.getItem("keranjang")) ||
    [];

  if (cart.length === 0) {
    console.log("Cart kosong, tidak disimpan");
    return;
  }

  // hitung total & jumlah item
  let total = 0;
  let jumlahItem = 0;

  cart.forEach(item => {
    total += item.harga * item.qty;
    jumlahItem += item.qty;
  });

  // ambil riwayat lama
  let riwayat = JSON.parse(localStorage.getItem("riwayatPembelian")) || [];

  // buat data transaksi (FORMAT SESUAI ADMIN)
  const dataTransaksi = {
    kode: "TRX" + Date.now(),
    tanggal: new Date().toLocaleString("id-ID"),
    jumlahItem: jumlahItem,
    total: total,
    status: "Menunggu",
    produk: cart
  };

  // simpan
  riwayat.push(dataTransaksi);
  localStorage.setItem("riwayatPembelian", JSON.stringify(riwayat));

  console.log("Pesanan disimpan ke admin:", dataTransaksi);
}

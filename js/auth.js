function daftar() {
  const nama = document.getElementById("nama").value;
  const username = document.getElementById("username").value;
  const password = document.getElementById("password").value;

  if (!nama || !username || !password) {
    alert("Lengkapi semua data!");
    return;
  }

  const user = { nama, username, password };
  localStorage.setItem("user", JSON.stringify(user));

  alert("Daftar berhasil, silakan login");
  window.location.href = "login.html";
}

function login() {
  const username = document.getElementById("login-username").value;
  const password = document.getElementById("login-password").value;

  const user = JSON.parse(localStorage.getItem("user"));

  if (!user || user.username !== username || user.password !== password) {
    alert("Username atau password salah");
    return;
  }

  localStorage.setItem("login", JSON.stringify(user));
  window.location.href = "index.html";
}

/* ============================= */
/* AUTH + KERANJANG (WAJIB LOGIN) */
/* ============================= */

// EVENT DELEGATION: aman untuk index.html
document.addEventListener("click", function (e) {
  let target = e.target;

  // cari parent button.cart
  while (target && target !== document) {
    if (target.classList && target.classList.contains("cart")) {
      break;
    }
    target = target.parentNode;
  }

  if (!target || target === document) return;

  e.preventDefault();

  // 🔐 CEK LOGIN
  const user = JSON.parse(localStorage.getItem("login"));
  if (!user) {
    alert("Silakan login terlebih dahulu untuk membeli");
    window.location.href = "login.html";
    return;
  }

  // 📦 AMBIL DATA PRODUK (WAJIB ADA DI HTML)
  const nama = target.getAttribute("data-nama");
  const harga = parseInt(target.getAttribute("data-harga"));
  const gambar = target.getAttribute("data-gambar");

  if (!nama || !harga || !gambar) {
    alert("Data produk tidak lengkap");
    return;
  }

  // 🛒 AMBIL KERANJANG
  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  // cek produk sudah ada
  const existing = cart.find(item => item.nama === nama);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({
      nama: nama,
      harga: harga,
      gambar: gambar,
      qty: 1
    });
  }

  // 💾 SIMPAN
  localStorage.setItem("cart", JSON.stringify(cart));

  alert("Produk berhasil ditambahkan ke keranjang 🛒");
  window.location.href = "keranjang.html";
});


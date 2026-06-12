document.addEventListener("DOMContentLoaded", function () {
  const cartItemsContainer = document.getElementById("cart-items");
  const cartTitle = document.querySelector(".cart-title");
  const cartDesc = document.querySelector(".cart-desc");
  const cartLink = document.querySelector(".cart-link");
  const cartActions = document.querySelector(".cart-actions");

  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  // JIKA KERANJANG KOSONG
  if (cart.length === 0) {
    cartItemsContainer.innerHTML = "";
    return;
  }

  // JIKA ADA ISI → SEMBUNYIKAN TEKS "KOSONG"
  cartTitle.style.display = "none";
  cartDesc.style.display = "none";
  cartLink.style.display = "none";
  cartActions.style.display = "none";

  // TAMPILKAN ITEM
  cartItemsContainer.innerHTML = "";

  cart.forEach((item, index) => {
    cartItemsContainer.innerHTML += `
      <div class="cart-item">
        <img src="${item.gambar}" alt="${item.nama}" class="cart-img">

        <div class="cart-info">
          <h3>${item.nama}</h3>
          <p>Harga: Rp ${item.harga.toLocaleString("id-ID")}</p>
          <p>Jumlah: ${item.qty}</p>
          <p><strong>Total: Rp ${(item.harga * item.qty).toLocaleString("id-ID")}</strong></p>
        </div>

        <button class="cart-remove" onclick="removeItem(${index})">❌</button>
      </div>
    `;
  });
});

// HAPUS ITEM
function removeItem(index) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  cart.splice(index, 1);
  localStorage.setItem("cart", JSON.stringify(cart));
  location.reload();
}

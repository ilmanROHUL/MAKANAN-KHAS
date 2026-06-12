document.addEventListener("DOMContentLoaded", () => {
  const header = document.getElementById("header");
  if (!header) return;

  fetch("header.html")
    .then(res => res.text())
    .then(html => {
      header.innerHTML = html;
      handleUser();
        tandaiMenuAktif();
        function tandaiMenuAktif() {
  let halamanSekarang = window.location.pathname.split("/").pop();

  if (!halamanSekarang) {
    halamanSekarang = "index.html";
  }

  const menuLinks = document.querySelectorAll(".header-nav a");

  if (menuLinks.length === 0) return;

  menuLinks.forEach(link => {
    const href = link.getAttribute("href");

    if (halamanSekarang === href) {
      link.classList.add("active");
    }
  });
}

/* 🔥 PENGAMAN: JALANKAN ULANG SETELAH DOM BENAR-BENAR SIAP */
setTimeout(() => {
  tandaiMenuAktif();
}, 0);

    });
});


function handleUser() {
  const user = JSON.parse(localStorage.getItem("login"));
  const userArea = document.getElementById("userArea");
  const loginLink = document.getElementById("loginLink");

  if (user && userArea) {
    userArea.innerHTML = `
      <span>👤 Halo, ${user.nama}</span>
      <a href="#" onclick="logout()">Logout</a>
    `;
    if (loginLink) loginLink.style.display = "none";
  }
}

function logout() {
  localStorage.removeItem("login");
  location.reload();
}

function aksesAdmin() {
  const pin = prompt("Masukkan sandi admin:");
  if (pin === "1234") {
    window.location.href = "dashboard_admin.html";
  } else if (pin !== null) {
    alert("Sandi salah!");
  }
}


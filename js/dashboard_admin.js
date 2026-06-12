document.addEventListener("DOMContentLoaded", function () {

  const tabel = document.getElementById("tabelRiwayat");

  let riwayat = JSON.parse(localStorage.getItem("riwayatPembelian")) || [];

  if (riwayat.length === 0) {
    tabel.innerHTML = `
      <tr>
        <td colspan="6">Belum ada transaksi</td>
      </tr>
    `;
    return;
  }

  tabel.innerHTML = "";

  riwayat.forEach((trx, index) => {

    // Tentukan class status
    let statusClass = "";
    if (trx.status === "Menunggu") statusClass = "status-menunggu";
    if (trx.status === "Dikemas") statusClass = "status-dikemas";
    if (trx.status === "Dikirim") statusClass = "status-dikirim";
    if (trx.status === "Selesai") statusClass = "status-selesai";

    tabel.innerHTML += `
      <tr>
        <td>${trx.kode}</td>
        <td>${trx.tanggal}</td>
        <td>${trx.jumlahItem}</td>
        <td>Rp ${trx.total.toLocaleString("id-ID")}</td>

        <td>
          <span class="status ${statusClass}">
            ${trx.status}
          </span>
        </td>

        <td>
          <button class="btn-status dikemas"
            onclick="ubahStatus(${index}, 'Dikemas')">📦</button>

          <button class="btn-status dikirim"
            onclick="ubahStatus(${index}, 'Dikirim')">🚚</button>

          <button class="btn-status selesai"
            onclick="ubahStatus(${index}, 'Selesai')">✅</button>

          <button class="btn btn-cetak"
            onclick="cetakStruk(${index})">🧾</button>

            <button class="btn-hapus" onclick="hapusTransaksi(${index})">🗑️</button>

        </td>
      </tr>
    `;
  });
});

// 🔄 UBAH STATUS (BUTTON)
function ubahStatus(index, statusBaru) {
  let riwayat = JSON.parse(localStorage.getItem("riwayatPembelian")) || [];
  riwayat[index].status = statusBaru;
  localStorage.setItem("riwayatPembelian", JSON.stringify(riwayat));

  // refresh tampilan
  location.reload();
}

// 🧾 CETAK STRUK
function cetakStruk(index) {
  localStorage.setItem("indexCetak", index);
  window.open("struk_admin.html", "_blank");
}

function hapusTransaksi(index) {
  const yakin = confirm("Yakin ingin menghapus transaksi ini?");

  if (!yakin) return;

  let riwayat = JSON.parse(localStorage.getItem("riwayatPembelian")) || [];

  riwayat.splice(index, 1); // hapus 1 data

  localStorage.setItem("riwayatPembelian", JSON.stringify(riwayat));

  location.reload(); // refresh dashboard
}

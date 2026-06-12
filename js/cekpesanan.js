function cekPesanan() {
  const input = document.getElementById("noPesanan");
  const hasil = document.getElementById("hasilPesanan");
  const noPesanan = input.value.trim().toUpperCase();

  // DATA SIMULASI PESANAN
  const dataPesanan = {
    "ORD001": {
      status: "dikemas",
      barang: [
        { nama: "Rendang Daging", qty: 2, harga: 50000 },
        { nama: "Lemang", qty: 1, harga: 25000 }
      ]
    },
    "ORD002": {
      status: "dikirim",
      barang: [
        { nama: "Gulai Ikan", qty: 3, harga: 30000 }
      ]
    },
    "ORD003": {
      status: "selesai",
      barang: [
        { nama: "Dodol Rokan", qty: 2, harga: 20000 }
      ]
    }
  };

  // JIKA TIDAK DITEMUKAN
  if (!dataPesanan[noPesanan]) {
    hasil.innerHTML = `
      <p style="color:red; margin-top:20px;">
        ❌ Nomor pesanan tidak ditemukan
      </p>
    `;
    return;
  }

  const pesanan = dataPesanan[noPesanan];

  // HITUNG TOTAL
  let total = 0;
  let barangHTML = "";

  pesanan.barang.forEach(item => {
    const subtotal = item.qty * item.harga;
    total += subtotal;

    barangHTML += `
      <div class="barang-item">
        <span>${item.nama} (x${item.qty})</span>
        <span>Rp ${subtotal.toLocaleString("id-ID")}</span>
      </div>
    `;
  });

  // STATUS TEXT
  let statusText = "";
  if (pesanan.status === "dikemas") statusText = "Sedang Dikemas";
  if (pesanan.status === "dikirim") statusText = "Sedang Dikirim";
  if (pesanan.status === "selesai") statusText = "Pesanan Selesai";

  // TAMPILKAN HASIL
  hasil.innerHTML = `
    <div class="status-box ${pesanan.status}">
      Status Pesanan: ${statusText}
    </div>

    <div class="timeline">
      <div class="step active">
        <span>📦</span>
        Dikemas
      </div>

      <div class="step ${
        pesanan.status === "dikirim" || pesanan.status === "selesai"
          ? "active"
          : ""
      }">
        <span>🚚</span>
        Dikirim
      </div>

      <div class="step ${
        pesanan.status === "selesai" ? "active" : ""
      }">
        <span>✅</span>
        Selesai
      </div>
    </div>

    <div class="barang">
      <h3>Barang yang Dipesan</h3>

      ${barangHTML}

      <div class="total">
        Total: Rp ${total.toLocaleString("id-ID")}
      </div>
    </div>
  `;
}

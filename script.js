// Ganti nomor di bawah dengan nomor WhatsApp admin, format 62 tanpa tanda + atau angka 0 di depan.
const WHATSAPP_ADMIN = "085691375321";

const menuButton = document.getElementById("menuButton");
const mainNav = document.getElementById("mainNav");
menuButton.addEventListener("click", () => mainNav.classList.toggle("open"));
mainNav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => mainNav.classList.remove("open")));

document.getElementById("orderForm").addEventListener("submit", event => {
  event.preventDefault();
  const name = document.getElementById("customerName").value.trim();
  const phone = document.getElementById("customerPhone").value.trim();
  const quantity = Number(document.getElementById("quantity").value);
  const notes = document.getElementById("notes").value.trim();
  const error = document.getElementById("formError");

  if (!name || !phone || !Number.isInteger(quantity) || quantity < 1) {
    error.textContent = "Mohon lengkapi data pemesanan dengan benar.";
    return;
  }
  if (WHATSAPP_ADMIN.includes("x")) {
    error.textContent = "Nomor WhatsApp admin belum diatur di file script.js.";
    return;
  }
  error.textContent = "";
  const message = `Halo Admin T-MatPro, saya ingin memesan.%0A%0ANama: ${encodeURIComponent(name)}%0ANomor WhatsApp: ${encodeURIComponent(phone)}%0AJumlah: ${quantity} produk%0ACatatan: ${encodeURIComponent(notes || "-")}%0A%0AMohon informasi harga, ketersediaan, dan ongkos kirim. Terima kasih.`;
  window.open(`https://wa.me/${WHATSAPP_ADMIN}?text=${message}`, "_blank", "noopener,noreferrer");
});
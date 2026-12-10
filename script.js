document.addEventListener("DOMContentLoaded", function () {
    const bookingForm = document.getElementById("bookingForm");
    const dateInput = document.getElementById("date");

    // 1. Mencegah user memilih tanggal yang sudah lewat (hari kemarin)
    const today = new Date().toISOString().split("T")[0];
    dateInput.setAttribute("min", today);

    // 2. Event saat form di-submit
    bookingForm.addEventListener("submit", function (e) {
        e.preventDefault(); // Mencegah halaman reload

        // Ambil nilai dari input form
        const name = document.getElementById("name").value.trim();
        const phone = document.getElementById("phone").value.trim();
        const service = document.getElementById("service").value;
        const date = document.getElementById("date").value;
        const time = document.getElementById("time").value;

        // Validasi sederhana
        if (!name || !phone || !service || !date || !time) {
            alert("Harap lengkapi semua data booking terlebih dahulu!");
            return;
        }

        // Format tanggal agar lebih mudah dibaca (Contoh: 2026-12-15 -> 15 Desember 2026)
        const formattedDate = new Date(date).toLocaleDateString("id-ID", {
            weekday: "long",
            year: "numeric",
            month: "long",
            day: "numeric",
        });

        // GANTI NOMOR DI BAWAH INI DENGAN NOMOR WHATSAPP ADMIN BARBERSHOP (gunakan format 62)
        const adminWhatsApp = "085215937509";

        // Susun pesan otomatis untuk WhatsApp
        const message = 
            `Halo *ALFABARBER Barbershop*, saya ingin melakukan reservasi:%0A%0A` +
            `👤 *Nama:* ${name}%0A` +
            `📱 *No. WA:* ${phone}%0A` +
            `✂️ *Layanan:* ${service}%0A` +
            `📅 *Tanggal:* ${formattedDate}%0A` +
            `⏰ *Jam:* ${time} WITA%0A%0A` +
            `Mohon konfirmasi ketersediaan jadwalnya. Terima kasih!`;

        // Buat URL WhatsApp
        const whatsappURL = `https://wa.me/${adminWhatsApp}?text=${message}`;

        // Buka WhatsApp di tab baru
        window.open(whatsappURL, "_blank");

        // Reset form setelah berhasil dikirim
        bookingForm.reset();
    });
});
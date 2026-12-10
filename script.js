document.addEventListener("DOMContentLoaded", function () {
    const bookingForm = document.getElementById("bookingForm");
    const dateInput = document.getElementById("date");
    const barberSelect = document.getElementById("barber");
    const serviceSelect = document.getElementById("service");

    // 1. Data Layanan & Harga Berbeda untuk Masing-Masing Pekerja
    const menuHarga = {
        "Senior Barber (Andi)": [
            "Regular Haircut - Rp45.000",
            "Low / Mid / High Fade - Rp60.000",
            "Premium Haircut + Hair Wash + Styling - Rp75.000",
            "Beard Trim & Hot Towel - Rp40.000"
        ],
        "Junior Barber (Rizky)": [
            "Regular Haircut - Rp30.000",
            "Low Fade - Rp40.000",
            "Mid Fade - Rp45.000",
            "High Fade - Rp50.000",
            "Hair Styling - Rp25.000",
            "Beard Trim - Rp30.000"
        ]
    };

    // 2. Event saat user memilih Kapster / Pekerja
    if (barberSelect && serviceSelect) {
        barberSelect.addEventListener("change", function () {
            const selectedBarber = this.value;
            const services = menuHarga[selectedBarber] || [];

            serviceSelect.disabled = false;
            serviceSelect.innerHTML = '<option value="" selected disabled>-- Pilih Layanan --</option>';

            services.forEach(function (item) {
                const option = document.createElement("option");
                option.value = item;
                option.textContent = item;
                serviceSelect.appendChild(option);
            });
        });
    }

    // 3. Mencegah user memilih tanggal yang sudah lewat (hari kemarin)
    if (dateInput) {
        const today = new Date().toISOString().split("T")[0];
        dateInput.setAttribute("min", today);
    }

    // 4. Event saat form di-submit
    bookingForm.addEventListener("submit", function (e) {
        e.preventDefault(); // Mencegah halaman reload

        // Ambil nilai dari input form
        const name = document.getElementById("name").value.trim();
        const phone = document.getElementById("phone").value.trim();
        const barber = barberSelect ? barberSelect.value : "";
        const service = serviceSelect.value;
        const date = dateInput.value;
        const time = document.getElementById("time").value;

        // Validasi sederhana
        if (!name || !phone || !barber || !service || !date || !time) {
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

        // Format nomor WhatsApp admin ke standar internasional (62...)
        let adminWhatsApp = "085215937509".replace(/\D/g, "");
        if (adminWhatsApp.startsWith("0")) {
            adminWhatsApp = "62" + adminWhatsApp.slice(1);
        }

        // Susun pesan otomatis untuk WhatsApp
        const message =
            `Halo *ALFABARBER Barbershop*, saya ingin melakukan reservasi:%0A%0A` +
            `👤 *Nama:* ${name}%0A` +
            `📱 *No. WA:* ${phone}%0A` +
            `💈 *Kapster:* ${barber}%0A` +
            `✂️ *Layanan:* ${service}%0A` +
            `📅 *Tanggal:* ${formattedDate}%0A` +
            `⏰ *Jam:* ${time} WITA%0A%0A` +
            `Mohon konfirmasi ketersediaan jadwalnya. Terima kasih!`;

        // Buat URL WhatsApp
        const whatsappURL = `https://wa.me/${adminWhatsApp}?text=${message}`;

        // Buka WhatsApp di tab baru
        window.open(whatsappURL, "_blank");

        // Reset form & kunci kembali dropdown layanan
        bookingForm.reset();
        if (serviceSelect) {
            serviceSelect.disabled = true;
            serviceSelect.innerHTML = '<option value="" selected disabled>-- Pilih Kapster Terlebih Dahulu --</option>';
        }
    });
});

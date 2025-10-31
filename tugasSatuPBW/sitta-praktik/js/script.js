/* =======================================================
   SCRIPT UTAMA APLIKASI
   Membungkus semua logika dalam DOMContentLoaded
   agar skrip baru berjalan setelah HTML siap.
   ======================================================= */
document.addEventListener("DOMContentLoaded", function() {

    /* =======================================================
       1. LOGIKA GLOBAL: SIDEBAR COLLAPSIBLE
       (Berjalan di dashboard, tracking, & stock)
       ======================================================= */
    
    const sidebar = document.getElementById("sidebar");
    const sidebarToggle = document.getElementById("sidebarToggle");
    const mainContent = document.getElementById("mainContent");

    // Cek apakah elemen sidebar ada
    if (sidebar && sidebarToggle && mainContent) {

        // 1. Cek status tersimpan saat halaman dimuat
        // (Agar pilihan sidebar diingat saat pindah halaman)
        const sidebarState = localStorage.getItem("sidebarState");
        if (sidebarState === "collapsed") {
            sidebar.classList.add("collapsed");
            mainContent.classList.add("collapsed");
        }

        // 2. Buat listener untuk tombol toggle
        sidebarToggle.addEventListener("click", function() {
            // Toggle kelas 'collapsed' di sidebar DAN di konten utama
            sidebar.classList.toggle("collapsed");
            mainContent.classList.toggle("collapsed"); // (Kita perlu CSS untuk ini)

            // 3. Simpan status ke localStorage
            if (sidebar.classList.contains("collapsed")) {
                localStorage.setItem("sidebarState", "collapsed");
            } else {
                localStorage.setItem("sidebarState", "expanded");
            }
        });
    }


    /* =======================================================
       2. LOGIKA HALAMAN LOGIN (index.html)
       ======================================================= */
    
    const loginForm = document.getElementById("loginForm");
    
    // Cek apakah kita di halaman login
    if (loginForm) {
        
        // --- A. Logika Validasi Login ---
        loginForm.addEventListener("submit", function(event) {
            event.preventDefault(); // Mencegah form refresh
            
            const email = document.getElementById("email").value;
            const password = document.getElementById("password").value;
            
            // Cari user di 'dataPengguna' (dari data.js)
            const userValid = dataPengguna.find(user => {
                return user.email === email && user.password === password;
            });
            
            if (userValid) {
                // Jika berhasil:
                alert("Login Berhasil! Selamat datang, " + userValid.nama);
                
                // Simpan nama user di localStorage agar bisa dipakai di dashboard
                localStorage.setItem("namaUser", userValid.nama);
                
                // Arahkan ke dashboard
                window.location.href = "dashboard.html"; 
            } else {
                // Jika gagal:
                alert("email/password yang anda masukkan salah");
            }
        });

        // --- B. Logika Ikon Mata (Toggle Password) ---
        const togglePassword = document.getElementById("togglePassword");
        const passwordInput = document.getElementById("password");

        togglePassword.addEventListener("click", function() {
            // Ganti tipe input
            const type = passwordInput.getAttribute("type") === "password" ? "text" : "password";
            passwordInput.setAttribute("type", type);
            
            // Ganti ikon mata
            this.classList.toggle("fa-eye");
            this.classList.toggle("fa-eye-slash");
        });

        // --- C. Logika Modal (Pop-up) ---
        const forgotModal = document.getElementById("forgotPasswordModal");
        const registerModal = document.getElementById("registerModal");
        const forgotLink = document.getElementById("forgotPasswordLink");
        const registerLink = document.getElementById("registerLink");
        const closeForgot = document.getElementById("closeForgotModal");
        const closeRegister = document.getElementById("closeRegisterModal");

        function openModal(modal) { modal.style.display = "flex"; }
        function closeModal(modal) { modal.style.display = "none"; }

        if(forgotLink) forgotLink.onclick = (e) => { e.preventDefault(); openModal(forgotModal); };
        if(registerLink) registerLink.onclick = (e) => { e.preventDefault(); openModal(registerModal); };
        if(closeForgot) closeForgot.onclick = () => closeModal(forgotModal);
        if(closeRegister) closeRegister.onclick = () => closeModal(registerModal);

        // Tutup modal jika klik di luar
        window.onclick = function(event) {
            if (event.target == forgotModal) closeModal(forgotModal);
            if (event.target == registerModal) closeModal(registerModal);
        }
        
        // Logika form di dalam modal (simulasi)
        document.getElementById("forgotForm").addEventListener("submit", function(e) {
            e.preventDefault();
            alert("Instruksi reset (simulasi) dikirim.");
            closeModal(forgotModal);
        });
        document.getElementById("registerForm").addEventListener("submit", function(e) {
            e.preventDefault();
            alert("Pendaftaran (simulasi) berhasil.");
            closeModal(registerModal);
        });
    }


    /* =======================================================
       3. LOGIKA HALAMAN DASHBOARD (dashboard.html)
       ======================================================= */
    
    const greetingElement = document.getElementById("greeting");
    
    // Cek apakah kita di halaman dashboard
    if (greetingElement) {
        // Ambil nama user dari localStorage
        const namaUser = localStorage.getItem("namaUser");
        
        // Tentukan sapaan berdasarkan waktu
        const jam = new Date().getHours();
        let sapaan = "";
        
        if (jam >= 4 && jam < 11) {
            sapaan = "Selamat Pagi";
        } else if (jam >= 11 && jam < 15) {
            sapaan = "Selamat Siang";
        } else if (jam >= 15 && jam < 19) {
            sapaan = "Selamat Sore";
        } else {
            sapaan = "Selamat Malam";
        }
        
        if (namaUser) {
            greetingElement.innerText = sapaan + ", " + namaUser + "!";
        } else {
            greetingElement.innerText = sapaan + ", Pengguna!";
        }
    }


    /* =======================================================
       4. LOGIKA HALAMAN TRACKING (tracking.html)
       ======================================================= */
    
    const trackingForm = document.getElementById("trackingForm");

    // Cek apakah kita di halaman tracking
    if (trackingForm) {
        const nomorDoInput = document.getElementById("nomorDoInput");
        const trackingResult = document.getElementById("trackingResult");
        const trackingNotFound = document.getElementById("trackingNotFound");

        trackingForm.addEventListener("submit", function(event) {
            event.preventDefault(); 
            
            const nomorDO = nomorDoInput.value.trim();
            
            // Cari data di 'dataTracking' (dari data.js)
            const data = dataTracking[nomorDO];

            if (data) {
                // --- Data DITEMUKAN ---
                
                // Isi data detail
                document.getElementById("resultNama").innerText = data.nama;
                document.getElementById("resultEkspedisi").innerText = data.ekspedisi;
                document.getElementById("resultTglKirim").innerText = data.tanggalKirim;
                document.getElementById("resultPaket").innerText = data.paket;
                document.getElementById("resultTotal").innerText = data.total;

                // Status & Progress Bar
                const statusBar = document.getElementById("progressBar");
                const statusText = document.getElementById("resultStatus");
                
                statusText.innerText = data.status;
                statusBar.className = 'progress-bar-fill'; // Reset

                if (data.status === "Dikirim" || data.status.includes("Selesai")) {
                    statusBar.style.width = "100%";
                    statusBar.classList.add("selesai");
                } else if (data.status.includes("Perjalanan")) {
                    statusBar.style.width = "60%";
                } else { // "Diproses"
                    statusBar.style.width = "20%";
                }

                // Isi Riwayat Perjalanan (dinamis)
                const historyList = document.getElementById("resultHistory");
                historyList.innerHTML = ""; // Kosongkan list

                data.perjalanan.forEach(item => {
                    const li = document.createElement("li");
                    li.innerHTML = `
                        <span class="time">${item.waktu}</span>
                        <span class="detail">${item.keterangan}</span>
                    `;
                    historyList.appendChild(li);
                });

                // Tampilkan hasil
                trackingResult.style.display = "block";
                trackingNotFound.style.display = "none";

            } else {
                // --- Data TIDAK DITEMUKAN ---
                trackingResult.style.display = "none";
                trackingNotFound.style.display = "block";
            }
        });
    }


    /* =======================================================
       5. LOGIKA HALAMAN STOK (stock.html)
       ======================================================= */

    const stockCardContainer = document.getElementById("stockCardContainer");
    const addStockForm = document.getElementById("addStockForm");

    // --- Fungsi Helper untuk membuat 1 Kartu Stok ---
    function tambahKartuStok(item) {
        const card = document.createElement("div");
        card.className = "stock-card";

        // Fallback untuk gambar (jika tidak ada di data.js)
        const imgSrc = item.cover ? item.cover : "img/placeholder-book.jpg";
        
        // Logika Tampilan Stok
        let stokStatus = "";
        let stokStatusClass = "";
        if (item.stok === 0 || item.stok === "0") {
            stokStatus = "Stok Habis";
            stokStatusClass = "stok-habis";
        } else {
            stokStatus = `Stok: ${item.stok}`;
            stokStatusClass = "stok-aman";
        }

        // Buat HTML untuk kartu
        card.innerHTML = `
            <img src="${imgSrc}" alt="Cover ${item.namaBarang}" class="stock-card-image">
            <div class="stock-card-body">
                <h5>${item.namaBarang}</h5>
                <div class="stock-card-details">
                    <span><strong>Kode:</strong> ${item.kodeBarang}</span>
                    <span><strong>Lokasi:</strong> ${item.kodeLokasi}</span>
                    <span><strong>Edisi:</strong> ${item.edisi} | <strong>Jenis:</strong> ${item.jenisBarang}</span>
                </div>
                <div class="stock-card-footer ${stokStatusClass}">
                    ${stokStatus}
                </div>
            </div>
        `;
        
        // Masukkan kartu ke grid
        stockCardContainer.appendChild(card);
    }
    // --- Akhir Fungsi Helper ---


    // Cek apakah kita ada di halaman stok
    if (stockCardContainer) {
        
        // 1. Tampilkan semua data awal dari data.js
        dataBahanAjar.forEach(item => {
            tambahKartuStok(item);
        });

        // 2. Logika untuk form 'Tambah Stok'
        addStockForm.addEventListener("submit", function(event) {
            event.preventDefault();

            // Ambil semua nilai dari form
            const dataBaru = {
                kodeLokasi: document.getElementById("newKodeLokasi").value,
                kodeBarang: document.getElementById("newKodeBarang").value,
                namaBarang: document.getElementById("newNamaBarang").value,
                jenisBarang: document.getElementById("newJenis").value,
                edisi: document.getElementById("newEdisi").value,
                stok: parseInt(document.getElementById("newStok").value) || 0,
                cover: document.getElementById("newGambar").value // Ambil URL gambar
            };

            // Panggil fungsi helper untuk menambahkan kartu baru ini
            tambahKartuStok(dataBaru);
            
            // Simulasikan penambahan ke data (agar terlihat di console)
            dataBahanAjar.push(dataBaru);
            console.log("Data baru ditambahkan (simulasi):", dataBaru);

            // Bersihkan form
            addStockForm.reset();
        });
    }

}); // --- AKHIR DARI DOMContentLoaded ---
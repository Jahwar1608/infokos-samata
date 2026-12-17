document.addEventListener("DOMContentLoaded", () => {
    // 1. Proteksi Halaman: Wajib login sebagai admin
    const userSession = JSON.parse(localStorage.getItem("userSession"));
    if (!userSession || userSession.role !== "admin") {
        alert("Akses ditolak! Silakan login sebagai Admin terlebih dahulu.");
        window.location.href = "login.html";
        return;
    }

    // 2. Logout Button
    const logoutBtn = document.querySelector(".btn-logout");
    if (logoutBtn) {
        logoutBtn.addEventListener("click", (e) => {
            e.preventDefault();
            localStorage.removeItem("userSession");
            window.location.href = "login.html";
        });
    }

    // 3. Seed data awal jika localStorage masih kosong (biar tabel tidak kosong pas demo)
    const defaultSurvei = [
        { id: 101, nama: "Nurul Aisyah", nim: "60200123018", namaKos: "Kos Andalan Samata", tanggal: "2026-11-18", wa: "0812 3456 7810", status: "Menunggu" },
        { id: 102, nama: "Muhammad Fadil", nim: "60200123042", namaKos: "Kos Green House", tanggal: "2026-11-18", wa: "0852 4132 0967", status: "Menunggu" },
        { id: 103, nama: "Siti Rahmawati", nim: "60200123028", namaKos: "Kos Pondok Samata", tanggal: "2026-11-19", wa: "0821 9045 1236", status: "Disetujui" },
        { id: 104, nama: "Andi Rizky Pratama", nim: "60200123057", namaKos: "Kos Andalan Samata", tanggal: "2026-11-19", wa: "0813 5567 8902", status: "Menunggu" },
        { id: 105, nama: "Fitria Ramadhani", nim: "60200123031", namaKos: "Kos Griya Mahasiswa", tanggal: "2026-11-20", wa: "0853 9980 2461", status: "Disetujui" },
        { id: 106, nama: "Muhammad Ilham", nim: "60200123064", namaKos: "Kos Pelangi Samata", tanggal: "2026-11-20", wa: "0822 7416 8035", status: "Ditolak" }
    ];

    if (!localStorage.getItem("pengajuanSurvei")) {
        localStorage.setItem("pengajuanSurvei", JSON.stringify(defaultSurvei));
    }

    let currentFilter = "Semua";
    const tbody = document.getElementById("tabel-survei");
    const searchInput = document.querySelector(".table-search input");
    const tabs = document.querySelectorAll(".filter-tabs .tab");

    function getSurveiData() {
        return JSON.parse(localStorage.getItem("pengajuanSurvei")) || [];
    }

    function saveSurveiData(data) {
        localStorage.setItem("pengajuanSurvei", JSON.stringify(data));
    }

    function updateKPIs(data) {
        const total = data.length;
        const menunggu = data.filter(d => d.status === "Menunggu").length;
        const disetujui = data.filter(d => d.status === "Disetujui").length;
        const ditolak = data.filter(d => d.status === "Ditolak").length;

        const kpiValues = document.querySelectorAll(".kpi-value");
        if (kpiValues[0] && typeof DATA_KOS !== "undefined") kpiValues[0].textContent = DATA_KOS.length;
        if (kpiValues[2]) kpiValues[2].textContent = total;

        const warningDesc = document.querySelector(".color-warning");
        if (warningDesc) warningDesc.textContent = `${menunggu} pengajuan menunggu`;

        // Update angka di tab filter
        if (tabs.length >= 4) {
            tabs[0].querySelector("span").textContent = total;
            tabs[1].querySelector("span").textContent = menunggu;
            tabs[2].querySelector("span").textContent = disetujui;
            tabs[3].querySelector("span").textContent = ditolak;
        }
    }

    function renderTable() {
        const allData = getSurveiData();
        updateKPIs(allData);

        const keyword = searchInput.value.trim().toLowerCase();
        const filtered = allData.filter(item => {
            const matchTab = currentFilter === "Semua" || item.status === currentFilter;
            const matchSearch = !keyword ||
                item.nama.toLowerCase().includes(keyword) ||
                item.nim.toLowerCase().includes(keyword) ||
                item.namaKos.toLowerCase().includes(keyword);
            return matchTab && matchSearch;
        });

        tbody.innerHTML = "";
        if (filtered.length === 0) {
            tbody.innerHTML = `<tr><td colspan="7" style="text-align:center; padding: 24px;">Tidak ada data pengajuan.</td></tr>`;
        } else {
            filtered.forEach(item => {
                const badgeClass = item.status === "Disetujui" ? "status-disetujui" :
                                   item.status === "Ditolak" ? "status-ditolak" : "status-menunggu";
                const isDisabled = item.status !== "Menunggu";

                const tr = document.createElement("tr");
                tr.innerHTML = `
                    <td><strong>${item.nama}</strong></td>
                    <td>${item.nim}</td>
                    <td>${item.namaKos}</td>
                    <td>${item.tanggal}</td>
                    <td>${item.wa}</td>
                    <td><span class="status-badge ${badgeClass}">${item.status}</span></td>
                    <td>
                        <div class="action-buttons">
                            <button class="btn-action ${isDisabled ? "btn-disabled" : "btn-approve"}" data-id="${item.id}" ${isDisabled ? "disabled" : ""}>Approve</button>
                            <button class="btn-action btn-delete" data-id="${item.id}">Delete</button>
                        </div>
                    </td>
                `;
                tbody.appendChild(tr);
            });
        }

        const tableInfo = document.querySelector(".table-info");
        if (tableInfo) tableInfo.textContent = `Menampilkan ${filtered.length} dari ${allData.length} pengajuan`;
    }

    // Event Delegation untuk tombol Approve & Delete
    tbody.addEventListener("click", (e) => {
        const id = Number(e.target.dataset.id);
        if (!id) return;

        let data = getSurveiData();
        if (e.target.classList.contains("btn-approve")) {
            data = data.map(item => item.id === id ? { ...item, status: "Disetujui" } : item);
            saveSurveiData(data);
            renderTable();
        } else if (e.target.classList.contains("btn-delete")) {
            if (confirm("Yakin ingin menghapus pengajuan survei ini?")) {
                data = data.filter(item => item.id !== id);
                saveSurveiData(data);
                renderTable();
            }
        }
    });

    // Event Tab Filter
    tabs.forEach(tab => {
        tab.addEventListener("click", () => {
            tabs.forEach(t => t.classList.remove("active"));
            tab.classList.add("active");
            currentFilter = tab.childNodes[0].textContent.trim();
            renderTable();
        });
    });

    // Event Search
    searchInput.addEventListener("input", renderTable);

    // Render awal
    renderTable();
});
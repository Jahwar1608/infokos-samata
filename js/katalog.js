document.addEventListener("DOMContentLoaded", () => {
    const grid = document.querySelector(".catalog-grid");
    if (!grid || typeof DATA_KOS === "undefined") return;

    const searchForm = document.querySelector(".catalog-search");
    const searchInput = searchForm.querySelector('input[type="text"]');
    const locationSelect = searchForm.querySelector("select");
    const sortSelect = document.querySelector(".sort-select");
    const applyBtn = document.querySelector(".btn-apply");
    const resetBtn = document.querySelector(".btn-reset");
    const countHeading = document.querySelector(".catalog-content-header h2");
    const footerCount = document.querySelector(".catalog-list-footer p:first-child");

    // Baca parameter URL dari form pencarian di index.html (jika ada)
    const params = new URLSearchParams(window.location.search);
    if (params.get("lokasi")) {
        locationSelect.value = params.get("lokasi");
    }

    function renderKos(list) {
        grid.innerHTML = "";
        countHeading.textContent = `${list.length} kos ditemukan`;
        if (footerCount) footerCount.textContent = `Menampilkan ${list.length} dari ${DATA_KOS.length} kos`;

        if (list.length === 0) {
            grid.innerHTML = `<p style="grid-column: 1 / -1; text-align: center; padding: 40px; color: #64748B;">Tidak ada kos yang sesuai dengan filter pencarianmu.</p>`;
            return;
        }

        list.forEach((kos) => {
            const colorClass = kos.kategori === "Putri" ? "color-putri" : kos.kategori === "Putra" ? "color-putra" : "color-campur";
            const card = document.createElement("div");
            card.className = "kos-card";
            card.innerHTML = `
                <div class="card-image">
                    <span class="badge badge-tersedia">&bull; ${kos.status}</span>
                    <img src="${kos.gambar[0]}" alt="${kos.nama}">
                </div>
                <div class="card-content">
                    <span class="card-area ${colorClass}">${kos.kategori}</span>
                    <h3 class="kos-name">${kos.nama}</h3>
                    <p class="kos-distance">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
                        ${kos.area} &bull; ${kos.jarak}
                    </p>
                    <p class="kos-facilities">${kos.fasilitas.join(" &bull; ")}</p>
                </div>
                <div class="card-footer">
                    <div class="price-box">
                        <strong>${formatRupiah(kos.harga)}</strong>
                        <span>/bulan</span>
                    </div>
                    <a href="detail.html?id=${kos.id}" class="btn btn-outline">Lihat Detail &gt;</a>
                </div>
            `;
            grid.appendChild(card);
        });
    }

    function filterAndSort() {
        const keyword = searchInput.value.trim().toLowerCase();
        const lokasi = locationSelect.value.toLowerCase();

        // Ambil kategori yang dicentang
        const kategoriLabels = document.querySelectorAll(".filter-group:nth-of-type(1) input[type='checkbox']:checked");
        const selectedKategori = Array.from(kategoriLabels).map(cb => {
            const text = cb.parentElement.textContent.toLowerCase();
            if (text.includes("putra")) return "putra";
            if (text.includes("putri")) return "putri";
            return "campur";
        });

        // Ambil rentang harga (radio)
        const checkedRadio = document.querySelector(".filter-group:nth-of-type(2) input[type='radio']:checked");
        const hargaText = checkedRadio ? checkedRadio.parentElement.textContent.toLowerCase() : "semua";

        // Ambil fasilitas yang dicentang
        const fasilitasLabels = document.querySelectorAll(".filter-group:nth-of-type(3) input[type='checkbox']:checked");
        const selectedFasilitas = Array.from(fasilitasLabels).map(cb => cb.parentElement.textContent.trim().toLowerCase());

        let filtered = DATA_KOS.filter(kos => {
            const matchKeyword = !keyword || kos.nama.toLowerCase().includes(keyword) || kos.area.toLowerCase().includes(keyword);
            const matchLokasi = lokasi === "semua" || kos.area.toLowerCase().replace(" ", "-") === lokasi;
            const matchKategori = selectedKategori.length === 0 || selectedKategori.includes(kos.kategori.toLowerCase());

            let matchHarga = true;
            if (hargaText.includes("di bawah")) matchHarga = kos.harga < 500000;
            else if (hargaText.includes("500.000 -")) matchHarga = kos.harga >= 500000 && kos.harga <= 1000000;
            else if (hargaText.includes("di atas")) matchHarga = kos.harga > 1000000;

            const kosFasilitasLower = kos.fasilitas.map(f => f.toLowerCase());
            const matchFasilitas = selectedFasilitas.every(f => kosFasilitasLower.includes(f));

            return matchKeyword && matchLokasi && matchKategori && matchHarga && matchFasilitas;
        });

        // Urutkan
        const sortVal = sortSelect.value.toLowerCase();
        if (sortVal.includes("terendah")) filtered.sort((a, b) => a.harga - b.harga);
        else if (sortVal.includes("tertinggi")) filtered.sort((a, b) => b.harga - a.harga);

        renderKos(filtered);
    }

    searchForm.addEventListener("submit", (e) => {
        e.preventDefault();
        filterAndSort();
    });
    applyBtn.addEventListener("click", filterAndSort);
    sortSelect.addEventListener("change", filterAndSort);

    resetBtn.addEventListener("click", () => {
        searchInput.value = "";
        locationSelect.value = "semua";
        document.querySelectorAll(".filter-sidebar input[type='checkbox']").forEach(cb => cb.checked = false);
        const firstRadio = document.querySelector(".filter-sidebar input[type='radio']");
        if (firstRadio) firstRadio.checked = true;
        sortSelect.selectedIndex = 0;
        filterAndSort();
    });
    // Fitur buka-tutup (accordion) untuk 3 grup filter
    const filterHeaders = document.querySelectorAll(".filter-group-header");
    filterHeaders.forEach(header => {
        header.addEventListener("click", () => {
            const group = header.parentElement;
            group.classList.toggle("collapsed");
        });
    });

    // Render awal
    filterAndSort();
});
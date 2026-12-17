document.addEventListener("DOMContentLoaded", () => {
    if (typeof DATA_KOS === "undefined") return;

    const params = new URLSearchParams(window.location.search);
    const idKos = parseInt(params.get("id")) || 6;
    const kos = DATA_KOS.find(item => item.id === idKos) || DATA_KOS[0];

    // 1. Isi konten halaman detail sesuai data kos
    document.title = `${kos.nama} - InfoKos Samata`;
    const breadcrumbCurrent = document.querySelector(".breadcrumbs .current");
    if (breadcrumbCurrent) breadcrumbCurrent.textContent = kos.nama;

    const mainImg = document.querySelector(".gallery-main img");
    const sideImgs = document.querySelectorAll(".gallery-side img");
    if (mainImg && kos.gambar[0]) mainImg.src = kos.gambar[0];
    if (sideImgs[0] && kos.gambar[1]) sideImgs[0].src = kos.gambar[1];
    if (sideImgs[1] && kos.gambar[2]) sideImgs[1].src = kos.gambar[2];

    const badgeKategori = document.querySelector(".badge-group .badge:first-child");
    if (badgeKategori) badgeKategori.textContent = `Kos ${kos.kategori}`;

    const titleEl = document.querySelector(".kos-title");
    if (titleEl) titleEl.textContent = kos.nama;

    const addressEl = document.querySelector(".kos-address");
    if (addressEl) {
        addressEl.innerHTML = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg> ${kos.alamat}`;
    }

    const distEl = document.querySelector(".kos-distance-badge");
    if (distEl) {
        distEl.innerHTML = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg> ${kos.jarak}`;
    }

    const priceEl = document.querySelector(".price-amount strong");
    if (priceEl) priceEl.textContent = formatRupiah(kos.harga);

    const descEl = document.querySelector(".description-text");
    if (descEl) descEl.textContent = kos.deskripsi;

    const facilityGrid = document.querySelector(".facility-grid");
    if (facilityGrid) {
        facilityGrid.innerHTML = kos.fasilitas.map(f => `
            <div class="facility-item">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#059669" stroke-width="2"><polyline points="20 6 9 17 4 12"></polyline></svg>
                ${f}
            </div>
        `).join("");
    }

    const rulesList = document.querySelector(".rules-list");
    if (rulesList) {
        rulesList.innerHTML = kos.peraturan.map(r => `
            <li>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#059669" stroke-width="2"><polyline points="20 6 9 17 4 12"></polyline></svg>
                ${r}
            </li>
        `).join("");
    }

    // 2. Validasi Form & Submit Pengajuan Survei ke localStorage
    const surveyForm = document.querySelector(".survey-form");
    if (surveyForm) {
        surveyForm.setAttribute("novalidate", true);

        const feedbackBox = document.createElement("div");
        feedbackBox.className = "form-feedback";
        surveyForm.prepend(feedbackBox);

        const namaInput = surveyForm.querySelector('input[type="text"]');
        const nimInput = surveyForm.querySelector('input[type="number"]');
        const waInput = surveyForm.querySelector('input[type="tel"]');
        const tglInput = surveyForm.querySelector('input[type="date"]');
        const catatanInput = surveyForm.querySelector("textarea");

        const fields = [namaInput, nimInput, waInput, tglInput];
        const errEls = fields.map(inp => {
            const small = document.createElement("small");
            small.className = "error-msg";
            inp.parentElement.appendChild(small);
            return small;
        });

        surveyForm.addEventListener("submit", (e) => {
            e.preventDefault();
            let valid = true;

            fields.forEach((inp, idx) => {
                inp.classList.remove("input-error");
                errEls[idx].textContent = "";
            });
            feedbackBox.className = "form-feedback";
            feedbackBox.textContent = "";

            const nama = namaInput.value.trim();
            const nim = nimInput.value.trim();
            const wa = waInput.value.trim();
            const tanggal = tglInput.value;
            const catatan = catatanInput.value.trim();

            if (nama.length < 3) {
                errEls[0].textContent = "Nama lengkap minimal 3 karakter.";
                namaInput.classList.add("input-error");
                valid = false;
            }
            if (!/^[0-9]{8,12}$/.test(nim)) {
                errEls[1].textContent = "NIM harus berupa 8–12 digit angka.";
                nimInput.classList.add("input-error");
                valid = false;
            }
            if (!/^[0-9]{10,14}$/.test(wa.replace(/\s+/g, ""))) {
                errEls[2].textContent = "Nomor WhatsApp harus 10–14 digit angka.";
                waInput.classList.add("input-error");
                valid = false;
            }
            if (!tanggal) {
                errEls[3].textContent = "Silakan pilih tanggal survei.";
                tglInput.classList.add("input-error");
                valid = false;
            }

            if (!valid) {
                feedbackBox.textContent = "Periksa kembali data yang ditandai merah.";
                feedbackBox.classList.add("show-error");
                return;
            }

            const dataBaru = {
                id: Date.now(),
                nama: nama,
                nim: nim,
                namaKos: kos.nama,
                tanggal: tanggal,
                wa: wa,
                catatan: catatan,
                status: "Menunggu"
            };

            const listSurvei = JSON.parse(localStorage.getItem("pengajuanSurvei")) || [];
            listSurvei.unshift(dataBaru);
            localStorage.setItem("pengajuanSurvei", JSON.stringify(listSurvei));

            feedbackBox.textContent = `Pengajuan survei untuk ${kos.nama} berhasil dikirim! Admin akan menghubungi WhatsApp kamu.`;
            feedbackBox.classList.add("show-success");
            surveyForm.reset();
        });
    }
});

const DATA_KOS = [
    {
        id: 1,
        nama: "Kos Pondok Samata",
        kategori: "Putri",
        area: "Samata",
        jarak: "500 m dari UIN Alauddin",
        alamat: "Jl. Poros Samata No. 12, Kel. Samata, Kec. Somba Opu, Kab. Gowa",
        harga: 650000,
        status: "Tersedia",
        fasilitas: ["Wi-Fi", "Kamar mandi dalam"],
        peraturan: [
            "Khusus mahasiswa putri; identitas diri wajib ditunjukkan.",
            "Jam malam gerbang pukul 22.00 WITA.",
            "Tamu pria dilarang masuk ke area kamar.",
            "Menjaga kebersihan area bersama."
        ],
        deskripsi: "Kos putri yang tenang dan aman, hanya 500 meter jalan kaki ke gerbang UIN Alauddin Makassar. Cocok untuk mahasiswi yang cari suasana fokus kuliah.",
        gambar: [
            "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            "https://images.unsplash.com/photo-1598928506311-c55dd1219b16?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
            "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
        ]
    },
    {
        id: 2,
        nama: "Kos Green House",
        kategori: "Putra",
        area: "Romangpolong",
        jarak: "1.2 km dari UIN Alauddin",
        alamat: "Jl. Malino, Romangpolong, Kec. Somba Opu, Kab. Gowa",
        harga: 750000,
        status: "Tersedia",
        fasilitas: ["Wi-Fi", "AC", "Parkir motor"],
        peraturan: [
            "Khusus mahasiswa putra.",
            "Jam tenang pukul 22.00–06.00 WITA.",
            "Parkir motor rapi sesuai area yang disediakan.",
            "Dilarang membawa barang terlarang."
        ],
        deskripsi: "Kamar ber-AC dengan sirkulasi udara baik dan area parkir motor luas. Dekat dengan warung makan dan laundry di kawasan Romangpolong.",
        gambar: [
            "https://images.unsplash.com/photo-1598928506311-c55dd1219b16?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
            "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
        ]
    },
    {
        id: 3,
        nama: "Kos Griya Mahasiswa",
        kategori: "Putri",
        area: "Yasin Limpo",
        jarak: "800 m dari UIN Alauddin",
        alamat: "Jl. H. M. Yasin Limpo Lorong 3, Samata, Kab. Gowa",
        harga: 550000,
        status: "Tersedia",
        fasilitas: ["Wi-Fi", "Dapur bersama"],
        peraturan: [
            "Khusus mahasiswa putri.",
            "Wajib membersihkan alat masak setelah memakai dapur bersama.",
            "Tamu hanya diterima di ruang tamu."
        ],
        deskripsi: "Pilihan hemat dengan fasilitas dapur bersama dan Wi-Fi kencang. Akses mudah ke jalan poros Yasin Limpo.",
        gambar: [
            "https://images.unsplash.com/photo-1505691938895-1758d7feb511?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            "https://images.unsplash.com/photo-1598928506311-c55dd1219b16?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
            "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
        ]
    },
    {
        id: 4,
        nama: "Kos Pelangi Samata",
        kategori: "Putri",
        area: "Samata",
        jarak: "1.5 km dari UIN Alauddin",
        alamat: "Perumahan Samata Indah Blok B, Gowa",
        harga: 450000,
        status: "Tersedia",
        fasilitas: ["Wi-Fi", "Dapur bersama"],
        peraturan: [
            "Khusus mahasiswa putri.",
            "Pembayaran maksimal tanggal 5 setiap bulan.",
            "Menjaga ketenangan lingkungan perumahan."
        ],
        deskripsi: "Kos paling ramah di kantong mahasiswa dengan lingkungan perumahan yang bersih dan nyaman.",
        gambar: [
            "https://images.unsplash.com/photo-1630699144867-37acec97df10?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
            "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
        ]
    },
    {
        id: 5,
        nama: "Kos Harmoni Residence",
        kategori: "Campur",
        area: "Romangpolong",
        jarak: "1.8 km dari UIN Alauddin",
        alamat: "Jl. Tun Abdul Razak, Romangpolong, Kab. Gowa",
        harga: 900000,
        status: "Tersedia",
        fasilitas: ["Wi-Fi", "AC", "Kamar mandi dalam"],
        peraturan: [
            "Tersedia lantai terpisah untuk putra dan putri.",
            "Wajib lapor ke penjaga kos jika membawa tamu.",
            "Dilarang membuat keributan di atas pukul 22.00 WITA."
        ],
        deskripsi: "Hunian modern dengan kamar mandi dalam dan AC. Lokasi strategis dekat minimarket dan akses jalan besar.",
        gambar: [
            "https://images.unsplash.com/photo-1513694203232-719a280e022f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            "https://images.unsplash.com/photo-1598928506311-c55dd1219b16?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
            "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
        ]
    },
    {
        id: 6,
        nama: "Kos Andalan Samata",
        kategori: "Putra",
        area: "Yasin Limpo",
        jarak: "600 m dari UIN Alauddin",
        alamat: "Jl. H. M. Yasin Limpo No. 18, Kel. Samata, Kec. Somba Opu, Kab. Gowa, Sulawesi Selatan 92113",
        harga: 1100000,
        status: "Tersedia",
        fasilitas: ["Wi-Fi", "AC", "Kamar mandi dalam", "Parkir motor"],
        peraturan: [
            "Khusus mahasiswa putra; identitas diri wajib ditunjukkan.",
            "Jam tenang pukul 22.00–06.00 WITA.",
            "Tamu berkunjung di area bersama dan tidak menginap.",
            "Dilarang merokok di dalam kamar; jaga kebersihan bersama."
        ],
        deskripsi: "Kamar ber-AC dengan kamar mandi pribadi dan area parkir motor. Lokasinya dekat akses kampus serta kebutuhan harian mahasiswa di kawasan Samata. Ajukan survei untuk melihat kamar dan memastikan kecocokannya secara langsung.",
        gambar: [
            "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
            "https://images.unsplash.com/photo-1598928506311-c55dd1219b16?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
            "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
        ]
    }
];

function formatRupiah(angka) {
    return "Rp" + angka.toLocaleString("id-ID");
}
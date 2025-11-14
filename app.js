// URL Endpoint API
const API_URL = 'http://localhost:5000/api/properti';

/**
 * Fungsi untuk format angka menjadi mata uang Rupiah.
 * @param {number | string} angka - Nilai harga.
 * @returns {string} - Teks harga dalam format Rupiah.
 */
function formatRupiah(angka) {
    if (angka === null || typeof angka === 'undefined' || angka === 0) return 'Harga Tidak Tersedia';
    
    // Konversi ke string dan hapus karakter non-digit/non-koma
    const numberString = String(angka).replace(/[^,\d]/g, '');
    const num = parseFloat(numberString.replace(',', '.')); // Ganti koma dengan titik untuk parsing
    
    if (isNaN(num)) return 'Harga Tidak Tersedia';

    // Menggunakan Intl.NumberFormat untuk format Rupiah
    const formatter = new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: 'IDR',
        minimumFractionDigits: 0
    });
    return formatter.format(num);
}

/**
 * Fungsi untuk merender properti ke dalam format kartu (card).
 * @param {Object} properti - Objek data properti.
 * @returns {string} - HTML string dari kartu properti.
 */
function renderProperti(properti) {
    // Memberikan nilai default jika data null dari database
    const jenis = properti.jenis || 'Tidak Diketahui';
    const alamat = properti.alamat || 'Alamat Tidak Tersedia';

    return `
        <div class="card bg-white p-6 rounded-xl shadow-lg border border-gray-200">
            <div class="text-sm font-semibold text-teal-600 mb-1">${jenis}</div>
            <h4 class="text-xl font-bold text-gray-900 mb-2">${properti.judul || 'Properti Baru'}</h4>
            <p class="text-2xl font-extrabold text-red-600 mb-4">${formatRupiah(properti.harga)}</p>
            
            <p class="text-gray-600 line-clamp-3 mb-4">${properti.deskripsi || 'Tidak ada deskripsi.'}</p>
            
            <div class="grid grid-cols-2 gap-2 text-sm text-gray-700">
                <div><span class="font-medium">Kamar:</span> ${properti.jumlah_kamar || '-'}</div>
                <div><span class="font-medium">Mandi:</span> ${properti.jumlah_kamar_mandi || '-'}</div>
                <div><span class="font-medium">LT:</span> ${properti.luas_tanah || '-'} m²</div>
                <div><span class="font-medium">LB:</span> ${properti.luas_bangunan || '-'} m²</div>
            </div>
            
            <p class="mt-4 text-xs text-gray-500">${alamat}, ${properti.kota || '-'}, ${properti.provinsi || '-'}</p>
            <a href="#" class="mt-4 inline-block bg-teal-500 hover:bg-teal-600 text-white font-bold py-2 px-4 rounded-lg transition duration-300 w-full text-center">Lihat Detail</a>
        </div>
    `;
}

/**
 * Fungsi utama untuk mengambil data properti dari API server Express.
 */
async function fetchProperti() {
    // Dapatkan elemen dari DOM
    const propertiContainer = document.getElementById('properti-container');
    const loadingMessage = document.getElementById('loading-message');
    const errorMessage = document.getElementById('error-message'); 

    // Guard Clause: memastikan elemen penting ada
    if (!propertiContainer || !loadingMessage || !errorMessage) {
        console.error("Elemen HTML (properti-container, loading-message, atau error-message) tidak ditemukan di index.html.");
        return;
    }
    
    // Inisialisasi status UI
    loadingMessage.classList.remove('hidden');
    errorMessage.classList.add('hidden');
    propertiContainer.innerHTML = ''; // Bersihkan container

    try {
        console.log('Mencoba mengambil data dari:', API_URL);
        const response = await fetch(API_URL);
        
        // Cek status HTTP
        if (!response.ok) {
            const errorDetails = await response.text();
            // Memberi tahu error dari sisi server
            throw new Error(`Gagal Fetch API! Status HTTP: ${response.status}. Pesan Server: ${errorDetails.substring(0, 100)}`);
        }
        
        const data = await response.json();
        
        // Data berhasil diambil, hapus pesan loading
        loadingMessage.classList.add('hidden');
        
        if (data.length === 0) {
            // Tampilkan pesan jika data kosong
            propertiContainer.innerHTML = '<p class="col-span-full text-center text-xl text-gray-500">Saat ini belum ada properti yang tersedia. Coba tambahkan data di phpMyAdmin.</p>';
        } else {
            // Render semua properti
            data.forEach(properti => {
                propertiContainer.innerHTML += renderProperti(properti);
            });
            console.log(`Berhasil menampilkan ${data.length} properti.`);
        }

    } catch (error) {
        console.error("Error fetching properti:", error);
        
        // Tangani kesalahan jaringan atau server
        loadingMessage.classList.add('hidden');

        // Tampilkan pesan error yang lebih jelas di UI
        errorMessage.classList.remove('hidden');
        errorMessage.innerHTML = `
            Gagal memuat data properti. Pastikan server Express di port 5000 sudah berjalan.<br>
            <span class="font-semibold">Detail Error:</span> ${error.message}
        `;
        // Kosongkan container properti
        propertiContainer.innerHTML = '';
    }
}

// Panggil fungsi ketika DOM sudah dimuat
document.addEventListener('DOMContentLoaded', fetchProperti);
-- 1. PEMBUATAN DATABASE
-- Hapus database jika sudah ada dan buat yang baru.
DROP DATABASE IF EXISTS properti_db;
CREATE DATABASE properti_db;

-- Pilih database yang baru dibuat
USE properti_db;

-- 2. PEMBUATAN TABEL PROPERTI
-- Tabel utama untuk menyimpan semua listing (rumah, tanah, ruko).

CREATE TABLE properti (
    id INT AUTO_INCREMENT PRIMARY KEY,
    judul VARCHAR(255) NOT NULL,
    deskripsi TEXT NOT NULL,
    jenis ENUM('Rumah', 'Tanah', 'Ruko', 'Apartemen') NOT NULL, -- Tipe properti
    harga BIGINT NOT NULL, -- Harga dalam Rupiah
    luas_tanah INT, -- Dalam meter persegi (m2)
    luas_bangunan INT, -- Dalam meter persegi (m2). Null untuk properti jenis Tanah
    jumlah_kamar INT,
    jumlah_kamar_mandi INT,
    alamat VARCHAR(255) NOT NULL,
    kota VARCHAR(100) NOT NULL,
    provinsi VARCHAR(100) NOT NULL,
    latitude DECIMAL(10, 8), -- Untuk koordinat peta
    longitude DECIMAL(11, 8), -- Untuk koordinat peta
    status_jual ENUM('Tersedia', 'Terjual', 'Disewa') DEFAULT 'Tersedia',
    tanggal_posting TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 3. PEMBUATAN TABEL FITUR (Opsional, tapi Direkomendasikan)
-- Tabel untuk menyimpan daftar fitur umum (misalnya: Carport, Kolam Renang, Sertifikat SHM)
CREATE TABLE fitur (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nama_fitur VARCHAR(100) NOT NULL UNIQUE,
    ikon VARCHAR(50) -- Opsional: Untuk menyimpan nama ikon
);

-- 4. PEMBUATAN TABEL PENGHUBUNG (many-to-many)
-- Menghubungkan setiap properti dengan fitur-fiturnya.
CREATE TABLE properti_fitur (
    properti_id INT,
    fitur_id INT,
    PRIMARY KEY (properti_id, fitur_id),
    FOREIGN KEY (properti_id) REFERENCES properti(id) ON DELETE CASCADE,
    FOREIGN KEY (fitur_id) REFERENCES fitur(id) ON DELETE CASCADE
);


-- 5. CONTOH DATA (INSERT DATA)

-- Contoh Data Fitur
INSERT INTO fitur (nama_fitur) VALUES
('Carport'), ('Kolam Renang'), ('Akses Tol'), ('Sertifikat SHM'), ('Listrik 2200W'), ('Air Sumur/PDAM');

-- Contoh Data Properti
INSERT INTO properti (
    judul, deskripsi, jenis, harga, luas_tanah, luas_bangunan, 
    jumlah_kamar, jumlah_kamar_mandi, alamat, kota, provinsi, 
    latitude, longitude, status_jual
) VALUES 
(
    'Rumah Mewah Modern di Jakarta Selatan',
    'Rumah siap huni dengan desain minimalis modern, lokasi strategis dekat pusat bisnis dan sekolah internasional.',
    'Rumah', 
    3500000000, -- 3.5 Miliar
    150, 
    200, 
    4, 
    3, 
    'Jl. Anggrek No. 15', 
    'Jakarta Selatan', 
    'DKI Jakarta',
    -6.2297, -- Contoh Latitude
    106.8295, -- Contoh Longitude
    'Tersedia'
),
(
    'Tanah Siap Bangun di Pusat Kota Bandung',
    'Lahan datar ideal untuk investasi atau pembangunan ruko/perumahan kecil, area komersial yang ramai.',
    'Tanah', 
    1200000, -- 1.2 Juta per m2 (1 Miliar 200 Juta total jika luas 1000m2)
    1000, 
    NULL, -- Luas bangunan kosong
    NULL, 
    NULL, 
    'Jl. Asia Afrika', 
    'Bandung', 
    'Jawa Barat',
    -6.9175, 
    107.6191,
    'Tersedia'
),
(
    'Ruko 3 Lantai Strategis di Surabaya Timur',
    'Cocok untuk kantor, kafe, atau toko retail. Area parkir luas dan akses mudah ke jalan utama.',
    'Ruko', 
    1800000000, -- 1.8 Miliar
    80, 
    240, 
    NULL, 
    3, 
    'Raya Mulyosari No. 8', 
    'Surabaya', 
    'Jawa Timur',
    -7.2575, 
    112.7521,
    'Tersedia'
);
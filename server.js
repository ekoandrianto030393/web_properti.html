const express = require('express');
const mysql = require('mysql');
const cors = require('cors'); 
const path = require('path'); 

const app = express();
const PORT = 5000;

// Konfigurasi Database - (Asumsi password kosong sudah benar)
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root', 
    password: '', // Password kosong
    database: 'properti_db' 
});

// Koneksi ke MySQL
db.connect(err => {
    if (err) {
        console.error('❌ Gagal terkoneksi ke Database MySQL: ' + err.message);
        console.error('⚠️ PERIKSA: Password, User, atau Nama Database di konfigurasi Anda.');
        return; 
    }
    console.log(`✅ Terkoneksi ke Database MySQL (ID: ${db.threadId})`);
});

// Middleware
app.use(cors({
    origin: '*', 
    methods: ['GET', 'POST', 'PUT', 'DELETE']
}));

// Middleware untuk melayani file statis
app.use(express.static(path.join(__dirname, ''))); 

// =========================================================
// 1. ROUTE API: Mendapatkan semua properti
// =========================================================
app.get('/api/properti', (req, res) => {
    if (!db.threadId) {
        return res.status(503).json({ error: 'Database service unavailable.' });
    }
    
    // Query akan mengambil semua kolom, termasuk url_foto_utama dan url_video_tour
    const sql = 'SELECT * FROM properti';
    db.query(sql, (err, results) => {
        if (err) {
            console.error('❌ Error saat menjalankan query SQL (GET ALL): ' + err.message);
            return res.status(500).json({ error: 'Kesalahan server saat mengambil data.' });
        }
        console.log(`[REQUEST] GET /api/properti | [SUCCESS] Mengirim ${results.length} properti.`);
        res.json(results);
    });
});

// =========================================================
// 2. ROUTE API: Mendapatkan properti berdasarkan ID
// =========================================================
app.get('/api/properti/:id', (req, res) => {
    if (!db.threadId) {
        return res.status(503).json({ error: 'Database service unavailable.' });
    }
    
    const propertiId = req.params.id;
    // Query MySQL untuk mendapatkan satu properti
    const sql = 'SELECT * FROM properti WHERE id = ?';
    
    db.query(sql, [propertiId], (err, results) => {
        if (err) {
            console.error(`❌ Error saat menjalankan query SQL (GET ID ${propertiId}): ` + err.message);
            return res.status(500).json({ error: 'Kesalahan server saat mengambil data detail.' });
        }

        if (results.length === 0) {
            console.log(`[REQUEST] GET /api/properti/${propertiId} | [WARNING] Properti tidak ditemukan.`);
            return res.status(404).json({ error: 'Properti tidak ditemukan.' });
        }

        console.log(`[REQUEST] GET /api/properti/${propertiId} | [SUCCESS] Mengirim 1 properti.`);
        // Mengirim objek properti pertama
        res.json(results[0]);
    });
});
// =========================================================


// Route default untuk melayani index.html
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// Jalankan server
app.listen(PORT, () => {
    console.log(`🚀 Server berjalan di http://localhost:${PORT}`);
    console.log(`🌐 Akses frontend di http://localhost:${PORT}/`);
});
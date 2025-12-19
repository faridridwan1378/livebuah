# Fresh Fruit Mart - Server-Side Data Storage

Aplikasi e-commerce buah segar yang telah dimigrasikan dari penyimpanan localStorage ke penyimpanan server menggunakan Node.js, Express, dan MongoDB.

## 🚀 Fitur

- **Penyimpanan Server**: Data produk dan pesanan disimpan di MongoDB database
- **API RESTful**: Endpoint untuk mengelola produk dan pesanan
- **Admin Panel**: Kelola produk, backup/restore, laporan penjualan
- **Responsive Design**: Kompatibel dengan desktop dan mobile
- **WhatsApp Integration**: Otomatis mengirim pesanan ke WhatsApp admin

## 📋 Prasyarat

- Node.js (versi 14 atau lebih baru)
- MongoDB (lokal atau cloud)
- npm atau yarn

## 🛠️ Instalasi

1. **Clone atau download project ini**

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Setup MongoDB:**
   - Install MongoDB di sistem Anda atau gunakan MongoDB Atlas (cloud)
   - Update connection string di file `.env` jika diperlukan

4. **Jalankan server:**
   ```bash
   npm start
   # atau untuk development:
   npm run dev
   ```

5. **Buka aplikasi di browser:**
   ```
   http://localhost:3000
   ```

## 📁 Struktur Project

```
freshfruit-mart/
├── server.js          # Server Express.js utama
├── package.json       # Dependencies dan scripts
├── .env              # Environment variables
├── index.html        # Halaman utama toko
├── admin.html        # Panel admin
├── report.html       # Laporan penjualan
├── data.js           # (tidak digunakan lagi - untuk kompatibilitas)
└── README.md         # Dokumentasi ini
```

## 🔧 API Endpoints

### Produk
- `GET /api/products` - Ambil semua produk
- `POST /api/products` - Tambah/update produk
- `DELETE /api/products/:id` - Hapus produk

### Pesanan
- `GET /api/orders` - Ambil semua pesanan
- `POST /api/orders` - Tambah pesanan baru

## 🔐 Akses Admin

- **Admin Panel**: `http://localhost:3000/admin.html`
  - Password: `farid123`

- **Report Panel**: `http://localhost:3000/report.html`
  - Password: `farid123`

## 📊 Migrasi dari localStorage

Aplikasi ini telah dimigrasikan dari penyimpanan client-side (localStorage) ke server-side (MongoDB):

### Perubahan Utama:
1. **Data Produk**: Sekarang disimpan di database MongoDB
2. **Data Pesanan**: Otomatis tersimpan ke server saat checkout
3. **Sinkronisasi**: Tidak lagi perlu sync manual antara mobile dan web
4. **Backup/Restore**: Tetap tersedia melalui admin panel

### Keuntungan Server-Side Storage:
- ✅ Data persistent dan aman
- ✅ Multi-user support
- ✅ Real-time updates
- ✅ Backup otomatis
- ✅ Scalable untuk pertumbuhan bisnis

## 🚀 Deployment

### Untuk Production:
1. **Environment Variables:**
   ```env
   PORT=3000
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/freshfruitmart
   ```

2. **Build untuk production:**
   ```bash
   npm start
   ```

3. **Deploy ke hosting seperti:**
   - Heroku
   - DigitalOcean
   - AWS
   - Vercel/Netlify (dengan serverless function)

## 🐛 Troubleshooting

### MongoDB Connection Error:
- Pastikan MongoDB service sedang berjalan
- Cek connection string di `.env`
- Untuk MongoDB Atlas, pastikan IP whitelist sudah dikonfigurasi

### Port Already in Use:
- Ganti PORT di `.env` atau stop service lain yang menggunakan port 3000

### Produk Tidak Muncul:
- Cek console browser untuk error
- Pastikan server berjalan dan MongoDB terkoneksi
- Produk default akan otomatis dibuat saat pertama kali server start

## 📞 Support

Jika ada pertanyaan atau masalah, silakan hubungi developer atau buat issue di repository.

---

**Fresh Fruit Mart** - Solusi e-commerce modern untuk bisnis buah segar Anda! 🍎🍌🍊

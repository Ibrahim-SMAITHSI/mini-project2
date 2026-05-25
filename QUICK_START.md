# ⚡ Quick Start Guide

## 🎯 Langsung ke Action (5 menit)

### 1️⃣ Buka Terminal/PowerShell

```powershell
cd c:\tugas-codingan\mini-project-2
```

### 2️⃣ Install Dependencies (30 detik - 2 menit)

```bash
npm install
```

⏳ **Tunggu sampai selesai...**

### 3️⃣ Start Development Server (5 detik)

```bash
npm run dev
```

### 4️⃣ Browser Otomatis Buka

Jika tidak buka, masuk ke: **http://localhost:5173/**

---

## 🎉 Selesai! Aplikasi Sudah Jalan

Sekarang Anda bisa:

- ✅ **Tambah tugas**: Ketik di input → Click "Tambah Tugas"
- ✅ **Hapus tugas**: Click tombol "✕" di tugas
- ✅ **Lihat di localStorage**: DevTools → Application → localStorage

---

## 📖 Untuk Pemula

### File Penting untuk Dibaca

**Urutan pembelajaran:**

1. **README.md** (2 min) - Overview project
2. **src/App.jsx** (1 min) - Root structure
3. **src/pages/Home.jsx** (5 min) - Core logic dengan komentar lengkap
4. **src/components/** (10 min) - Semua components
5. **jurnal-vibecoding/jurnal-vibecoding.md** (20 min) - Deep dive

### Command Penting

```bash
npm run dev      # Jalankan app (tekan CTRL+C untuk stop)
npm run build    # Build untuk production
npm run preview  # Preview build hasil
```

---

## 🎓 Apa yang Bisa Dipelajari

- ✅ React Hooks (useState, useEffect)
- ✅ Component Architecture
- ✅ Spread Operator & Array Methods
- ✅ localStorage API
- ✅ Responsive CSS
- ✅ Modern Web Development

---

## 📱 Test di Mobile

### Opsi 1: Browser Mobile
```
Buka: http://localhost:5173/
di device mobile saat dev server jalan
```

### Opsi 2: Responsive Mode
```
Desktop Browser:
F12 → DevTools → Ctrl+Shift+M (Responsive Mode)
```

---

## 🐛 Troubleshooting

| Problem | Solusi |
|---------|--------|
| `npm: command not found` | Install Node.js dari nodejs.org |
| `Port 5173 in use` | `npm run dev -- --port 3000` |
| `Cannot find module` | `npm install` ulang |
| `localhost not respond` | Wait 10 detik, refresh browser |
| `localStorage cleared` | Normal di private mode, gunakan normal tab |

---

## 📋 Struktur Singkat

```
Project/
├── src/components/    → 6 React components
├── src/pages/         → Home page dengan state
├── src/styles/        → Global CSS
└── jurnal-vibecoding/ → Dokumentasi lengkap
```

---

## ✨ Demo Features

### Tambah Tugas
```
Input: "Belajar React"
Click: "Tambah Tugas"
Result: Tugas muncul di list + tersimpan
```

### Hapus Tugas
```
Click: Tombol ✕
Confirm: "Yakin ingin hapus?"
Result: Tugas hilang dari list
```

### Refresh Page
```
Action: F5 atau Ctrl+R
Result: Tugas masih ada (dari localStorage)
```

---

## 🚀 Production Deployment

```bash
# Build optimized version
npm run build

# Upload folder 'dist/' ke hosting
# (Netlify, Vercel, GitHub Pages, dll)
```

---

## 📚 Dokumentasi Lengkap

- **README.md** - Project overview
- **SETUP.md** - Installation guide
- **STRUCTURE.md** - File structure detail
- **jurnal-vibecoding.md** - Deep technical journal

---

## 💡 Tips Coding

1. **Pahami Home.jsx dulu** - Tempat state & logic
2. **Trace props flow** - Lihat bagaimana props di-pass
3. **Use DevTools** - F12 untuk debugging
4. **Edit CSS** - Hot reload, lihat perubahan langsung
5. **Check localStorage** - DevTools → Application

---

## 🎯 Next Steps

1. ✅ Run & explore app
2. ✅ Baca Home.jsx dan pahami logic
3. ✅ Edit CSS di global.css
4. ✅ Add feature baru (optional)
5. ✅ Deploy ke hosting
6. ✅ Submit untuk SKL

---

**Happy Coding! 🚀**

Pertanyaan? Lihat jurnal-vibecoding.md untuk penjelasan mendalam!

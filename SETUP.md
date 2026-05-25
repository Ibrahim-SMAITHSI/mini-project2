# 🚀 Panduan Setup & Menjalankan Project

## ✅ Checklist Sebelum Mulai

- [ ] Node.js terinstall (v14+)
- [ ] npm terinstall
- [ ] VS Code atau IDE favorit siap
- [ ] Terminal/Command Prompt siap

## 📋 Step-by-Step Setup

### Step 1: Buka Terminal di Project Folder

```bash
# Windows - PowerShell atau CMD
cd c:\tugas-codingan\mini-project-2

# atau jika menggunakan Git Bash
cd /c/tugas-codingan/mini-project-2
```

### Step 2: Install Dependencies

```bash
npm install
```

**Tunggu sampai selesai** (akan membuat folder `node_modules/`)

Output yang benar:
```
added 123 packages, and audited 124 packages
```

### Step 3: Jalankan Development Server

```bash
npm run dev
```

**Output yang akan muncul:**
```
  VITE v5.0.0  ready in 234 ms

  ➜  Local:   http://localhost:5173/
  ➜  press h to show help
```

### Step 4: Buka di Browser

Aplikasi akan otomatis membuka. Jika tidak, buka:
```
http://localhost:5173/
```

## 🎯 Cara Menggunakan Aplikasi

### Menambah Tugas
1. Ketik tugas di input field
2. Klik tombol "Tambah Tugas" atau tekan Enter
3. Tugas akan muncul di daftar

### Menghapus Tugas
1. Klik tombol "✕" di sebelah tugas
2. Konfirmasi penghapusan
3. Tugas dihapus dari daftar

### Penyimpanan Otomatis
- Semua tugas otomatis tersimpan di browser
- Refresh page → tugas masih ada
- Buka di device lain → data tidak tersimpan (berbeda localStorage)

## 🛠️ Available Commands

```bash
# Development server (dengan hot reload)
npm run dev

# Build untuk production
npm run build

# Preview production build
npm run preview
```

## 🐛 Troubleshooting

### Error: "npm: command not found"
```
❌ Problem: Node.js/npm belum terinstall
✅ Solution: Download dari https://nodejs.org
```

### Error: "Port 5173 already in use"
```bash
# Gunakan port lain
npm run dev -- --port 3000
```

### Error: "Module not found"
```bash
# Hapus node_modules dan install ulang
rm -r node_modules
npm install
```

### Browser tidak buka otomatis
```
Buka manual: http://localhost:5173/
```

### localStorage tidak working
```
❌ Private/Incognito mode → localStorage disabled
✅ Gunakan normal browsing mode
```

## 📱 Testing di Device Berbeda

### Desktop
- Buka: http://localhost:5173/
- Test di Chrome, Firefox, Edge

### Mobile / Tablet
- Cari IP address local:
  ```bash
  ipconfig  # Windows
  ```
- Buka di mobile: `http://[IP_ADDRESS]:5173/`
  (contoh: `http://192.168.1.5:5173/`)

## 📦 Build untuk Deployment

```bash
npm run build
```

Hasil di folder `dist/` siap di-upload ke hosting.

## 📚 Struktur Folder Penjelasan

```
mini-project-2/
├── src/                    # Source code
│   ├── components/        # React components
│   ├── pages/            # Page components
│   ├── styles/           # Global CSS
│   ├── App.jsx           # Root component
│   └── main.jsx          # Entry point
├── index.html            # HTML template
├── package.json          # Dependencies & scripts
├── vite.config.js        # Vite configuration
├── README.md             # Project info
└── jurnal-vibecoding/    # Documentation folder
```

## 🔄 Development Workflow

```
1. Edit file (.jsx atau .css)
   ↓
2. Vite auto-compile
   ↓
3. Browser auto-refresh (Hot Reload)
   ↓
4. Lihat perubahan langsung
```

## 💾 Production Build

```bash
npm run build
```

Menghasilkan:
- `dist/index.html`
- `dist/assets/` (CSS & JS optimized)

Upload folder `dist/` ke hosting!

## 🎓 Untuk Guru/Reviewer

### Cara Mengevaluasi
1. Run: `npm install && npm run dev`
2. Test semua fitur (add, delete, localStorage)
3. Check responsive di mobile view
4. Baca kode dan jurnal untuk understanding
5. Review component architecture

### Checklist Evaluasi
- [ ] Aplikasi berjalan tanpa error
- [ ] Fitur tambah/hapus berfungsi
- [ ] Data tersimpan di localStorage
- [ ] Responsive di mobile
- [ ] CSS clean dan modern
- [ ] Component terpisah dengan baik
- [ ] Komentar kode jelas
- [ ] Jurnal lengkap dan realistis

## 📞 Quick Reference

| Command | Fungsi |
|---------|--------|
| `npm install` | Install dependencies |
| `npm run dev` | Start dev server |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build |
| `Ctrl+C` | Stop server |

## ✨ Tips & Tricks

### Hot Reload
- Edit file → otomatis refresh browser
- Perubahan state hilang (normal di dev)

### DevTools
- F12 → DevTools
- Application → localStorage → lihat data disimpan
- Console → lihat error messages

### Disable Cache (Debugging)
- DevTools → Network → Disable cache
- Atau: DevTools → Application → Clear storage

---

**Siap? Happy Coding! 🚀**

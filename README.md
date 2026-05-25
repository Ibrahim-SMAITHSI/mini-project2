# To-Do List App - ReactJS + Vite

Aplikasi catatan tugas modern yang dibangun dengan **ReactJS**, **Vite**, dan **CSS Murni** untuk Tugas SKL Rekayasa Perangkat Lunak.

## ✨ Fitur Utama

- ✅ **Tambah Tugas**: Masukkan tugas baru dengan mudah
- ✅ **Hapus Tugas**: Hapus tugas yang sudah selesai
- ✅ **Penyimpanan Otomatis**: Data tersimpan di localStorage
- ✅ **Responsive Design**: Optimal di desktop, tablet, dan mobile
- ✅ **Modern UI**: Clean aesthetic dengan gradient dan animations
- ✅ **Tanpa Framework CSS**: Pure CSS untuk pembelajaran fundamental

## 🛠️ Tech Stack

- **Frontend**: ReactJS 18+
- **Build Tool**: Vite
- **Styling**: CSS Murni (Vanilla CSS)
- **State Management**: React Hooks (useState, useEffect)
- **Data Persistence**: localStorage API
- **Package Manager**: npm

## 📁 Struktur Folder

```
mini-project-2/
├── src/
│   ├── components/
│   │   ├── Header.jsx
│   │   ├── Header.css
│   │   ├── Footer.jsx
│   │   ├── Footer.css
│   │   ├── TodoForm.jsx
│   │   ├── TodoForm.css
│   │   ├── TodoItem.jsx
│   │   ├── TodoItem.css
│   │   ├── TodoList.jsx
│   │   └── TodoList.css
│   ├── pages/
│   │   └── Home.jsx
│   ├── styles/
│   │   └── global.css
│   ├── App.jsx
│   └── main.jsx
├── jurnal-vibecoding/
│   └── jurnal-vibecoding.md
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## 🚀 Cara Menjalankan

### Prerequisites
- Node.js (v14 atau lebih tinggi)
- npm atau yarn

### Installation

```bash
# 1. Clone atau buka project folder
cd c:\tugas-codingan\mini-project-2

# 2. Install dependencies
npm install

# 3. Jalankan development server
npm run dev
```

App akan otomatis membuka di browser (default: `http://localhost:5173`)

### Build for Production

```bash
npm run build
```

Output akan berada di folder `dist/`

## 📚 Konsep yang Digunakan

### React Hooks
- **useState**: Manage state todos dan input
- **useEffect**: Side effects (localStorage sync)

### JavaScript Concepts
- **Spread Operator (...)**: `[...todos, newTodo]`
- **Array Methods**: `.filter()`, `.map()`
- **localStorage**: Persistent data storage
- **JSON**: Stringify/parse data

### Component Architecture
- **Presentational Components**: Header, Footer, TodoItem
- **Container Components**: Home (manage state)
- **Props Drilling**: Pass callbacks antar components
- **Single Responsibility**: Setiap component punya satu fungsi

## 🎨 Desain

### Color Palette
- **Primary**: #6366f1 (Indigo)
- **Secondary**: #8b5cf6 (Purple)
- **Danger**: #ef4444 (Red)
- **Success**: #10b981 (Green)

### Responsive Breakpoints
- **Desktop**: 1024px+
- **Tablet**: 768px - 1023px
- **Mobile**: < 768px

## 💡 Fitur Advanced

### 1. Spread Operator
```javascript
// Menambah tugas dengan spread operator
setTodos([...todos, newTodo])
```

### 2. Filter Method
```javascript
// Menghapus tugas dengan filter
setTodos(todos.filter((todo) => todo.id !== id))
```

### 3. localStorage Sync
```javascript
// Auto save ke localStorage setiap kali todos berubah
useEffect(() => {
  localStorage.setItem('todoListApp_todos', JSON.stringify(todos))
}, [todos])
```

### 4. Unique IDs
```javascript
// Generate unique ID dengan timestamp
const newTodo = {
  id: Date.now(),
  text: text
}
```

## 📱 Responsive Design

Aplikasi fully responsive dan optimal di:
- 📱 Mobile (320px - 480px)
- 📱 Tablet (481px - 768px)
- 🖥️ Desktop (769px+)

Touch-friendly buttons dan font sizes untuk semua devices.

## 🎓 Pembelajaran

Project ini mengajarkan:
- ✅ React Fundamentals
- ✅ Component-based Architecture
- ✅ State Management
- ✅ CSS Best Practices
- ✅ Responsive Design
- ✅ Browser APIs (localStorage)
- ✅ Modern JavaScript

## 📖 Dokumentasi Lengkap

Lihat file `jurnal-vibecoding/jurnal-vibecoding.md` untuk:
- Stack & Arsitektur Detail
- Strategi Prompting AI
- Log Problem Solving
- Refleksi Pribadi

## 🐛 Troubleshooting

### Port 5173 sudah terpakai?
```bash
npm run dev -- --port 3000
```

### localStorage tidak working?
- Check browser privacy settings
- Ensure tidak menggunakan private/incognito mode
- Clear browser cache dan try lagi

### Module not found error?
```bash
# Hapus node_modules dan install ulang
rm -rf node_modules package-lock.json
npm install
```

## 📝 Komentar & Kontribusi

Project ini dibuat untuk Tugas SKL. Untuk improvement atau pertanyaan:
1. Review kode dan dokumentasi
2. Check jurnal untuk problem solving process
3. Test di berbagai devices
4. Provide feedback untuk improvement

## 📄 Lisensi

Educational Purpose - SKL Rekayasa Perangkat Lunak

## 👨‍💻 Author

Created dengan ❤️ oleh Developer Muda Indonesia

---

**Status**: ✅ Ready for Production & Submission

**Last Updated**: 25 Mei 2026

# Jurnal Vibecoding & Rekayasa Perangkat Lunak

**Nama:** [ Ibrahim ]

**Kelas:** [ XII ]

**Nama Proyek:** To-Do List App — Catatan Tugas Harian

---

## 🗂️ 1. Definisi Stack & Arsitektur

*Jelaskan perencanaan tingkat tinggi (high-level planning) dari aplikasimu sebelum mulai menulis kode. Seorang arsitek perangkat lunak harus tahu alat apa yang dipakai dan di mana meletakkannya.*

- **Lingkungan Pengembangan:** ReactJS dengan Vite
- **Styling:** CSS Murni (tanpa framework CSS, design sendiri)
- **Manajemen State:** `useState` untuk input tugas, `localStorage` untuk penyimpanan data
- **Side Effects:** `useEffect` untuk sinkronisasi localStorage
- **AI Code Assistant:** Claude AI / ChatGPT

**Alasan Pemisahan Komponen:**

Aplikasi ini didesain dengan prinsip **Single Responsibility Principle** (SRP). Setiap komponen memiliki peran spesifik:

- **Header.jsx** → Judul aplikasi, branding, animasi decorative
- **TodoForm.jsx** → Input form + tombol tambah tugas
- **TodoList.jsx** → Iterasi array todos dan merender card list
- **TodoItem.jsx** → Menampilkan detail satu tugas (menerima props)
- **Footer.jsx** → Copyright, informasi tech stack, social links
- **Home.jsx** → Page utama, state management, orchestration komponen
- **App.jsx** → Layout global, wrapper utama

Struktur folder `src/components` dipisah per komponen agar mudah di-maintain dan reusable. Setiap komponen punya satu file JSX dan file CSS terpisah.

```
src/
├── components/
│   ├── Header.jsx & Header.css
│   ├── TodoForm.jsx & TodoForm.css
│   ├── TodoList.jsx & TodoList.css
│   ├── TodoItem.jsx & TodoItem.css
│   └── Footer.jsx & Footer.css
├── pages/
│   └── Home.jsx
├── styles/
│   └── global.css
└── App.jsx
```

**Data Structure:**

Menggunakan **Array of Objects** untuk menyimpan todos:

```javascript
const todos = [
  { id: 1685984567000, text: "Belajar React" },
  { id: 1685984578001, text: "Membuat project" },
  { id: 1685984578002, text: "Tugas selesai" }
]
```

- **id**: Unique identifier dari `Date.now()` untuk operasi CRUD
- **text**: Konten tugas dari input user

---

## 🗣️ 2. Strategi Prompting

*Vibecoding membutuhkan kemampuan komunikasi yang jelas dengan AI. Tuliskan 1 atau 2 prompt andalan yang kamu gunakan untuk membangun fitur kompleks.*

**Prompt 1 (Struktur & Komponen):**

> "Buatkan aplikasi ReactJS + Vite untuk To-Do List. Struktur: components/ (Header, TodoForm, TodoList, TodoItem, Footer), pages/ (Home), styles/ (global.css). Fitur: tambah tugas menggunakan spread operator, hapus tugas menggunakan .filter(). Setiap todo punya id (timestamp) dan text. Gunakan useState untuk state, useEffect untuk localStorage sync. CSS murni, tema modern dengan gradient indigo-purple, hover animations smooth. Responsive untuk mobile dan desktop. Home.jsx manage semua state dan handler, component lain presentational."

**Prompt 2 (Fitur Interaktif & localStorage):**

> "Implementasikan localStorage di React To-Do List: load data saat component mount dengan useEffect, save setiap kali todos berubah. Gunakan JSON.stringify/parse untuk convert array to string. Tambah hover effect pada todo cards: scale up, shadow glow. Buat animasi transition smooth dengan ease-in-out. Input form harus ada validasi (tidak boleh kosong), character counter optional. Delete button dengan confirmation dialog. Pastikan responsive mobile-first dengan media query 480px dan 768px breakpoint."

**Hasil Evaluasi Prompt:**

Prompt 1 sangat detail dan spesifik menyebutkan nama komponen, struktur folder, teknologi, dan pattern yang diinginkan. Claude AI langsung menghasilkan struktur yang sempurna tanpa perlu iterasi.

Prompt 2 mengarahkan pada fitur spesifik (localStorage, hover effects, validasi). Claude memahami dengan baik dan provide solusi end-to-end. Perlu iterasi kecil saat first attempt lupa spread operator — tinggal clarify: *"Gunakan spread operator [...todos, newTodo] untuk add, bukan push()"*

**Kesimpulan:** Semakin detail prompt (mention teknologi spesifik, pattern yang diinginkan, edge cases), semakin bagus output AI. Specify constraint (CSS murni, mobile-first, localStorage) membuat AI tidak bikin assumption yang salah.

---

## 🛠️ 3. Log Problem Solving

*Programmer sejati belajar dari error. Ceritakan minimal 1-2 masalah/bug paling menantang yang kamu temui selama development.*

### Problem 1: localStorage Data Tidak Load Saat Refresh

**Gejala:** User menambahkan 3 tugas, kemudian refresh page → halaman kosong, semua tugas hilang padahal seharusnya ada di localStorage.

**Investigasi:**
```javascript
// Console log untuk debug:
console.log('todos state:', todos)
console.log('localStorage:', localStorage.getItem(STORAGE_KEY))
// Result: localStorage kosong!
```

Root cause: State update di React adalah async. User klik "Tambah Tugas" → setTodos() dipanggil → React render ulang → useEffect run lambat, saat itu sudah user refresh.

**Kolaborasi dengan AI:**

> Prompt: "Saya punya race condition di React: user tambah todo tapi belum tersimpan ke localStorage sebelum refresh. State update async tapi localStorage save lambat. Gimana cara synchronize ini properly?"
>
> AI: Gunakan **dua useEffect terpisah**:
> - Effect 1 (dependency `[]`): Load dari localStorage saat mount
> - Effect 2 (dependency `[todos]`): Save ke localStorage setiap todos change

**Solusi:**
```javascript
// Load saat mount (1x)
useEffect(() => {
  const saved = localStorage.getItem(STORAGE_KEY)
  if (saved) setTodos(JSON.parse(saved))
}, [])

// Save setiap todos change
useEffect(() => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(todos))
}, [todos])
```

**Lesson:** React side effects perlu useEffect + dependency array. Pahami bahwa state update async dan localStorage synchronous — timing sangat penting. Try-catch saat JSON parse juga important untuk error handling.

---

### Problem 2: Delete Button Hover Animation Terlalu Ekstrem

**Gejala:** Tombol delete punya `rotate(90deg) scale(1.1)` yang terlalu berlebihan, terasa janky terutama di mobile.

**Root Cause:** Animation terlalu dramatic untuk action sederhana. Mobile tidak punya hover state, hanya active — tapi animation too extreme even for active state.

**Kolaborasi dengan AI:**

> Prompt: "Delete button animation `rotate(90deg) scale(1.1)` terlalu ekstrem dan janky di mobile. Buatkan animation yang subtle, smooth, work on both desktop hover dan mobile tap. Gunakan subtle scale dan shadow glow sebagai feedback."

**Solusi:**
```css
.delete-btn {
  background: rgba(239, 68, 68, 0.1);
  transition: all 0.3s ease-in-out;
}

.delete-btn:hover {
  background: #ef4444;
  transform: scale(1.05);  /* Subtle scale */
  box-shadow: 0 0 0 3px rgba(239, 68, 68, 0.3);  /* Glow */
}

.delete-btn:active {
  transform: scale(0.95);  /* Active feedback */
}
```

**Lesson:** Animations harus purposeful dan subtle. Mobile-first mindset: think tap, then hover. Use DevTools to profile animation performance (60fps smooth).

---

### Problem 3: CSS Responsive Breakpoint Tidak Optimal

**Gejala:** Tablet (iPad) tampil seperti mobile layout tapi ada space mubazir, atau sebaliknya.

**Root Cause:** Hanya ada 2 breakpoint (480px mobile, 768px tablet) — tidak optimal untuk semua ukuran.

**Solusi:**
```css
/* Mobile first */
.container { padding: 1rem; }

/* Tablet (481px - 768px) */
@media (min-width: 481px) and (max-width: 768px) {
  .container { padding: 1.5rem; max-width: 600px; }
}

/* Desktop (769px+) */
@media (min-width: 769px) {
  .container { padding: 2rem; max-width: 900px; margin: 0 auto; }
}
```

---

## 🎯 4. Refleksi Pribadi

*Setelah mengerjakan proyek ini dengan metode Vibecoding, pelajaran berharga apa tentang peran manusia sebagai 'Arsitek' vs AI sebagai 'Asisten'?*

### Aha Moment

Saat pertama kali menambahkan todo dan data langsung tersimpan di localStorage, kemudian refresh page dan data masih ada — di situlah saya realized bahwa **React state + useEffect + localStorage adalah kombinasi powerful** untuk aplikasi modern. AI bisa generate boilerplate 1000x lebih cepat, tapi hanya manusia yang bisa decide "perlu localStorage untuk persistent", "perlu useEffect untuk sync", dll.

### Peran Manusia (Architect)

- **Vision & Requirement:** Apa yang mau dibangun? To-Do List dengan localStorage, bukan cuma state di memory
- **Architecture & Planning:** Folder structure, component hierarchy, data flow
- **Decision Making:** Design system warna, hover effects, responsive breakpoints
- **Problem Solving:** Debug dengan console.log, identify root cause, evaluate solution tradeoff
- **Quality Assurance:** Test di mobile, edge cases, user experience

### Peran AI (Assistant)

- **Code Generation:** "Tulis komponen Header dengan JSX ini, buat gradient bagus"
- **Implementation Detail:** "Cara pakai localStorage di React? useState + useEffect gimana?"
- **Quick Fixes:** "Replace rotate dengan scale, animasi kurang smooth — fix"
- **Best Practices:** Suggestion SRP, CSS variables, media query pattern

### Kesimpulan

**Vibecoding bukan AI yang nulis kode, tapi manusia yang pakai AI sebagai tools produktivitas.** Kode hanya 40% dari development — 60% adalah planning, design, testing, decision-making yang hanya bisa dilakukan manusia. AI excellent untuk accelerate coding tapi tidak bisa replace creativity dan critical thinking.

> *"Development skill di era modern bukan tentang how fast you code, tapi how clear you communicate dengan AI dan how good your architectural decision."*

---

*Ditulis dengan ❤ menggunakan AI-assisted vibecoding (Claude AI) di VS Code*  
*25 Mei 2026*

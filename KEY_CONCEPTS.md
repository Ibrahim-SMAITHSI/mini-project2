# 📖 Key Concepts Explained

Panduan memahami konsep-konsep penting dalam To-Do List app.

---

## 1. 🎯 Spread Operator (...)

**Lokasi**: `src/pages/Home.jsx` di function `handleAddTodo`

### Apa itu?
Spread Operator `...` adalah syntax untuk "menyebarkan" array atau object.

### Kode:
```javascript
const handleAddTodo = (text) => {
  const newTodo = { id: Date.now(), text }
  
  // ✨ Menggunakan Spread Operator
  setTodos([...todos, newTodo])
  //        ^^^^^^^  ^^^^^^
  //        OLD     NEW
}
```

### Penjelasan Step-by-Step:

**Sebelum** (Awal):
```javascript
todos = [
  { id: 1, text: "Belajar React" },
  { id: 2, text: "Membuat project" }
]
```

**Eksekusi** `[...todos, newTodo]`:
```javascript
// ... membuka semua element dari todos
[
  { id: 1, text: "Belajar React" },     // dari ...todos
  { id: 2, text: "Membuat project" },   // dari ...todos
  { id: 3, text: "Tugas baru" }         // newTodo
]
```

**Sesudah** (Hasil):
```javascript
todos = [
  { id: 1, text: "Belajar React" },
  { id: 2, text: "Membuat project" },
  { id: 3, text: "Tugas baru" }
]
```

### Kenapa Penting?
- ✅ **Immutability**: Tidak mengubah array lama, membuat array baru
- ✅ **React Best Practice**: React suka state yang immutable
- ✅ **Predictable**: Lebih mudah di-debug
- ✅ **Safe**: Tidak merusak data lama

### Tanpa Spread Operator (❌ SALAH):
```javascript
// ❌ JANGAN LAKUKAN INI
todos.push(newTodo)  // Langsung ubah array lama
setTodos(todos)      // React tidak detect perubahan!
```

---

## 2. 🔍 Filter Method

**Lokasi**: `src/pages/Home.jsx` di function `handleDeleteTodo`

### Apa itu?
`.filter()` adalah Array method yang membuat array baru dengan element yang match kondisi.

### Kode:
```javascript
const handleDeleteTodo = (id) => {
  // Filter: hanya include tugas yang id-nya TIDAK sama dengan id yang dihapus
  setTodos(todos.filter((todo) => todo.id !== id))
}
```

### Penjelasan Step-by-Step:

**Sebelum**:
```javascript
todos = [
  { id: 1, text: "Belajar React" },
  { id: 2, text: "Membuat project" },
  { id: 3, text: "Tugas baru" }
]

// User klik hapus untuk tugas dengan id: 2
handleDeleteTodo(2)
```

**Proses** `filter((todo) => todo.id !== id)`:
```javascript
// Cek setiap todo:
// id: 1, !== 2 ? ✅ YES → INCLUDE
// id: 2, !== 2 ? ❌ NO  → EXCLUDE (dihapus!)
// id: 3, !== 2 ? ✅ YES → INCLUDE
```

**Sesudah**:
```javascript
todos = [
  { id: 1, text: "Belajar React" },
  { id: 3, text: "Tugas baru" }
]
// Tugas dengan id 2 hilang!
```

### Analogi:
Bayangkan ada 3 orang di ruangan:
- Alice
- Bob (mau dihapus)
- Charlie

`.filter(person => person.name !== "Bob")` = Semua orang **kecuali Bob**

### Kenapa Penting?
- ✅ **Immutable**: Membuat array baru, bukan memodifikasi yang lama
- ✅ **Clean**: Syntax yang readable dan ekspresif
- ✅ **Functional**: Style programming yang modern
- ✅ **Chainable**: Bisa di-chain dengan method lain

---

## 3. 📦 useState Hook

**Lokasi**: `src/pages/Home.jsx` dan `src/components/TodoForm.jsx`

### Apa itu?
`useState` adalah React Hook untuk manage state dalam functional component.

### Basic Syntax:
```javascript
const [state, setState] = useState(initialValue)
```

### Contoh di Home.jsx:
```javascript
const [todos, setTodos] = useState([])
```

**Breakdown**:
- `todos` = Variable untuk read state
- `setTodos` = Function untuk update state
- `[]` = Initial value (array kosong)

### Kapan Dipanggil:
```javascript
// 1. Saat component pertama kali render
const [todos, setTodos] = useState([])
// todos = []

// 2. Saat user klik "Tambah Tugas"
setTodos([...todos, newTodo])
// React re-render component dengan todos baru
```

### Contoh di TodoForm.jsx:
```javascript
const [inputValue, setInputValue] = useState('')

// User ketik di input
<input value={inputValue} onChange={(e) => setInputValue(e.target.value)} />

// inputValue = "Belajar React"
```

### Penting: Aturan useState
- ✅ Call di top level component (bukan dalam loop/if)
- ✅ Setiap state perlu variable terpisah
- ✅ Always set state dengan setState function (jangan direct modify)

---

## 4. ⏰ useEffect Hook

**Lokasi**: `src/pages/Home.jsx` - 2 useEffect

### Apa itu?
`useEffect` adalah React Hook untuk handle side effects (efek samping dari render).

### Side Effects Contoh:
- 🔄 API calls
- 💾 localStorage access
- 📝 Logging
- 🎯 Subscriptions

### Contoh 1: Load dari localStorage

```javascript
useEffect(() => {
  // Kode ini jalankan ketika component mount
  const savedTodos = localStorage.getItem(STORAGE_KEY)
  if (savedTodos) {
    const parsedTodos = JSON.parse(savedTodos)
    setTodos(parsedTodos)
  }
}, []) // Empty array = run hanya sekali saat mount
```

**Timeline**:
```
1. Component render
2. Return JSX ke screen
3. useEffect run setelah render selesai
4. Get data dari localStorage
5. setState dengan data
6. Component re-render dengan data lama
```

### Contoh 2: Save ke localStorage

```javascript
useEffect(() => {
  // Kode ini jalankan setiap kali todos berubah
  localStorage.setItem(STORAGE_KEY, JSON.stringify(todos))
}, [todos]) // Dependency array = run ketika todos change
```

**Timeline**:
```
1. User klik "Tambah Tugas"
2. handleAddTodo() → setTodos() → render ulang
3. useEffect run setelah render
4. Save todos ke localStorage
```

### Penting: Dependency Array
```javascript
// [] = Run sekali saat mount
useEffect(() => { ... }, [])

// [todos] = Run setiap kali todos berubah
useEffect(() => { ... }, [todos])

// Tanpa array = Run setiap kali render (BAHAYA!)
useEffect(() => { ... })
```

---

## 5. 💾 localStorage API

**Lokasi**: `src/pages/Home.jsx`

### Apa itu?
Browser API untuk simpan data di client-side (persistent).

### 3 Method Utama:

```javascript
// 1. SET - Simpan data
localStorage.setItem('key', 'value')
localStorage.setItem(STORAGE_KEY, JSON.stringify(todos))

// 2. GET - Ambil data
const value = localStorage.getItem('key')
const saved = localStorage.getItem(STORAGE_KEY)

// 3. REMOVE - Hapus data
localStorage.removeItem('key')
localStorage.clear() // Hapus semua
```

### Contoh Realtime:

```javascript
// Simpan array todos
const todos = [
  { id: 1, text: "Belajar" },
  { id: 2, text: "Coding" }
]

// Harus di-stringify untuk disimpan
localStorage.setItem('todos', JSON.stringify(todos))

// Di console browser (DevTools):
// localStorage.todos = '[{"id":1,"text":"Belajar"},{"id":2,"text":"Coding"}]'
```

### Parsing kembali:

```javascript
// Ambil dari localStorage
const dataStr = localStorage.getItem('todos')

// Parse dari string ke object
const todos = JSON.parse(dataStr)
// todos = [{ id: 1, text: "Belajar" }, ...]
```

### Storage Size
- 📦 Limit: ~5-10 MB per domain
- 🕐 Persistent: Data tetap sampai di-delete
- 🔒 Same-origin: Tidak bisa access localStorage domain lain
- 🚫 Private/Incognito: Tidak bekerja

---

## 6. 🎨 CSS Variables (Custom Properties)

**Lokasi**: `src/styles/global.css` - `:root` selector

### Apa itu?
CSS Variables = Custom properties untuk reuse nilai di seluruh CSS.

### Basic Syntax:
```css
:root {
  --primary-color: #6366f1;
  --danger-color: #ef4444;
}

button {
  background-color: var(--primary-color);
}
```

### Keuntungan:
- ✅ **DRY** (Don't Repeat Yourself)
- ✅ **Maintainability**: Ubah sekali, berubah di mana-mana
- ✅ **Consistent**: Color palette terjaga
- ✅ **Easy Theming**: Tinggal ubah variable

### Contoh di Project:

```css
:root {
  --primary-color: #6366f1;
  --text-primary: #1e293b;
  --shadow: 0 4px 6px rgba(0, 0, 0, 0.07);
  --transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.button {
  background-color: var(--primary-color);
  color: white;
  box-shadow: var(--shadow);
  transition: var(--transition);
}
```

### Scope Variable:
```css
/* Global - bisa diakses mana-mana */
:root {
  --global-color: blue;
}

/* Local - hanya di .container */
.container {
  --local-color: red;
}
```

---

## 7. 📱 Media Queries (Responsive)

**Lokasi**: Semua CSS files - `@media`

### Apa itu?
Media Queries = CSS untuk apply style berbeda berdasarkan screen size.

### Basic Syntax:
```css
/* Desktop - default */
.button {
  padding: 1rem;
  font-size: 1rem;
}

/* Tablet - max 768px */
@media (max-width: 768px) {
  .button {
    padding: 0.75rem;
    font-size: 0.9rem;
  }
}

/* Mobile - max 480px */
@media (max-width: 480px) {
  .button {
    padding: 0.5rem;
    font-size: 0.8rem;
  }
}
```

### Mobile-First Approach:
```css
/* Mobile first (default) */
.card {
  width: 100%;
  padding: 1rem;
}

/* Tablet dan keatas */
@media (min-width: 768px) {
  .card {
    width: 50%;
    padding: 1.5rem;
  }
}

/* Desktop dan keatas */
@media (min-width: 1024px) {
  .card {
    width: 33%;
    padding: 2rem;
  }
}
```

### Breakpoints di Project:
- 📱 Mobile: < 480px
- 📱 Tablet: 481px - 768px
- 🖥️ Desktop: 769px+

---

## 8. 🔄 Component Props

**Lokasi**: Semua components

### Apa itu?
Props = Cara pass data dari parent component ke child component.

### Contoh:

**Parent (Home.jsx)**:
```javascript
<TodoItem 
  id={todo.id}
  text={todo.text}
  onDelete={handleDeleteTodo}
/>
```

**Child (TodoItem.jsx)**:
```javascript
export default function TodoItem({ id, text, onDelete }) {
  return (
    <div>
      <span>{text}</span>
      <button onClick={() => onDelete(id)}>Delete</button>
    </div>
  )
}
```

### Props Flow:

```
App
├── Header (no props)
├── Home (manage state)
│   ├── TodoForm (onAddTodo)
│   └── TodoList (todos, onDeleteTodo)
│       └── TodoItem[] (id, text, onDelete)
└── Footer (no props)
```

### Callback Props:
```javascript
// Parent pass function ke child
<TodoForm onAddTodo={handleAddTodo} />

// Child call function dengan data
onAddTodo(inputValue)
```

---

## 9. 🎯 Array Methods

**Lokasi**: Berbagai files

### Map (Display)
```javascript
{todos.map((todo) => (
  <TodoItem key={todo.id} {...todo} />
))}
```

### Filter (Delete)
```javascript
setTodos(todos.filter((todo) => todo.id !== id))
```

### Find (Search)
```javascript
const todo = todos.find((t) => t.id === 2)
```

### Reduce (Aggregate)
```javascript
const count = todos.reduce((sum, todo) => sum + 1, 0)
```

---

## 10. 🏛️ Component Architecture

### Presentational Component (Dumb)
```javascript
// Tidak punya state, hanya display
export default function Header() {
  return <h1>To-Do List</h1>
}
```

### Container Component (Smart)
```javascript
// Punya state dan logic
export default function Home() {
  const [todos, setTodos] = useState([])
  return <TodoList todos={todos} />
}
```

### Best Practice:
- ✅ Keep presentational components simple
- ✅ Centralize state di container
- ✅ Pass data via props
- ✅ Pass callbacks via props

---

## 📚 Hierarchy

```
Concept Level:
Basic              Intermediate       Advanced
├─ HTML            ├─ React Hooks     ├─ Context API
├─ CSS             ├─ Props           ├─ State Management
├─ JavaScript      ├─ Component Arch  ├─ Performance
└─ Variables       └─ useEffect       └─ Testing
```

---

## 🎯 Selanjutnya

Setelah paham konsep-konsep ini:

1. **Read Code**: Baca setiap file di project
2. **Trace Flow**: Ikuti data dari input sampai display
3. **Experiment**: Edit code, lihat apa berubah
4. **Build**: Add fitur baru (e.g., edit, complete status)
5. **Learn**: Study advanced patterns

---

**Happy Learning! 🚀**

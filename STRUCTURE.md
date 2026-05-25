# 📁 Project Structure & File Guide

## Complete Folder Structure

```
mini-project-2/
│
├── 📄 index.html                 # HTML template root
├── 📄 package.json               # npm dependencies & scripts
├── 📄 vite.config.js             # Vite configuration
├── 📄 .gitignore                 # Git ignore patterns
├── 📄 README.md                  # Project documentation
├── 📄 SETUP.md                   # Installation & usage guide
│
├── 📁 src/                       # Source code folder
│   │
│   ├── 📄 App.jsx                # Root component (Header + Home + Footer)
│   ├── 📄 main.jsx               # Entry point (ReactDOM render)
│   │
│   ├── 📁 components/            # Reusable components
│   │   ├── 📄 Header.jsx         # Page header component
│   │   ├── 📄 Header.css         # Header styling
│   │   │
│   │   ├── 📄 Footer.jsx         # Page footer component
│   │   ├── 📄 Footer.css         # Footer styling
│   │   │
│   │   ├── 📄 TodoForm.jsx       # Add todo form component
│   │   ├── 📄 TodoForm.css       # Form styling
│   │   │
│   │   ├── 📄 TodoItem.jsx       # Single todo item component
│   │   ├── 📄 TodoItem.css       # Todo item styling
│   │   │
│   │   ├── 📄 TodoList.jsx       # Todo list container component
│   │   └── 📄 TodoList.css       # List styling + empty state
│   │
│   ├── 📁 pages/                 # Page components
│   │   └── 📄 Home.jsx           # Main home page (state management)
│   │
│   └── 📁 styles/                # Global styles
│       └── 📄 global.css         # Global CSS variables & base styles
│
└── 📁 jurnal-vibecoding/         # Documentation folder
    └── 📄 jurnal-vibecoding.md   # Detailed project journal
```

## 📄 File Descriptions

### Root Files

#### **index.html** (49 lines)
- HTML template untuk aplikasi
- Mengload React dari `main.jsx`
- Div root untuk React mounting

#### **package.json** (20 lines)
- Project metadata
- Dependencies: `react@18.2.0`, `react-dom@18.2.0`
- DevDependencies: Vite, React plugin, TypeScript types
- Scripts: `dev`, `build`, `preview`

#### **vite.config.js** (13 lines)
- Vite build configuration
- React plugin untuk JSX support
- Dev server settings (port 5173)

#### **.gitignore** (27 lines)
- Git ignore patterns
- `node_modules/`, `dist/`, `.vite/`
- IDE files: `.vscode/`, `.idea/`
- OS files: `.DS_Store`, `Thumbs.db`

### Documentation Files

#### **README.md** (200+ lines)
- Project overview & features
- Tech stack & folder structure
- Installation & running instructions
- Concepts & design details
- Troubleshooting guide

#### **SETUP.md** (180+ lines)
- Step-by-step setup guide
- How to use the app
- Available commands
- Troubleshooting checklist
- Testing on different devices
- Tips & tricks

#### **jurnal-vibecoding/jurnal-vibecoding.md** (1000+ lines)
- Definisi Stack & Arsitektur (detailed)
- Strategi Prompting AI dengan examples
- Log Problem Solving (3 realistic bugs)
- Refleksi Pribadi tentang AI-assisted development
- Resources & references

### Component Files

#### **src/components/Header.jsx** (28 lines)
- Displays page header dengan title & subtitle
- Props: None
- State: None
- CSS: Header.css

#### **src/components/Header.css** (80 lines)
- Linear gradient background (indigo to purple)
- Animated icon bounce effect
- Responsive font sizes
- Mobile optimizations

#### **src/components/Footer.jsx** (40 lines)
- Footer dengan info, features, tech stack
- Dynamic year dari `new Date().getFullYear()`
- Props: None
- CSS: Footer.css

#### **src/components/Footer.css** (100 lines)
- Dark gradient background
- Grid layout untuk 3 columns
- Hover effects dengan color changes
- Responsive grid collapse

#### **src/components/TodoForm.jsx** (50 lines)
- Input form untuk tugas baru
- Props: `onAddTodo` (callback)
- State: `inputValue`
- Features: validation, character counter, reset after submit

#### **src/components/TodoForm.css** (70 lines)
- Flexbox layout (responsive)
- Input focus states dengan glow effect
- Button styles dengan hover animations
- Mobile stack layout

#### **src/components/TodoItem.jsx** (35 lines)
- Display satu todo item
- Props: `id`, `text`, `onDelete`
- Features: delete confirmation, smooth transitions
- CSS: TodoItem.css

#### **src/components/TodoItem.css** (90 lines)
- Card-like design dengan border & shadow
- Icon + text + delete button layout
- Hover animations (scale, shadow lift)
- Slide-in animation untuk item baru
- Active state feedback (scale down)

#### **src/components/TodoList.jsx** (40 lines)
- Container untuk list todos
- Props: `todos` (array), `onDeleteTodo` (callback)
- Features: map todos, empty state dengan icon
- Count badge showing total todos

#### **src/components/TodoList.css** (90 lines)
- Header dengan count badge styling
- Empty state dengan floating animation
- List items flex column layout
- Responsive spacing adjustments

### Page & Root Files

#### **src/pages/Home.jsx** (85 lines)
- Main container component with state management
- State: `todos` (array of objects)
- Hooks: `useState`, `useEffect`
- Features:
  - Load todos dari localStorage on mount
  - Save todos ke localStorage on change
  - `handleAddTodo()` - uses spread operator
  - `handleDeleteTodo()` - uses filter method
- Props: None (receives from App)

#### **src/App.jsx** (17 lines)
- Root component
- Structure: Header + Home + Footer
- Imports: All components + global.css
- No state (presentational)

#### **src/main.jsx** (14 lines)
- Entry point untuk React application
- ReactDOM.createRoot() dan render App
- React.StrictMode wrapper

#### **src/styles/global.css** (350+ lines)
- CSS Variables untuk color palette
- Base styles (*, body, html)
- Typography (h1-h6, p)
- Button styles (primary, danger)
- Form styles (input, focus states)
- Container & card styles
- Layout utilities (flex, grid)
- Media queries untuk responsive (768px, 480px)
- Utility classes (text-center, mt-*, mb-*, gap-*)

## 🎯 File Relationships

```
main.jsx
  └→ App.jsx
      ├→ Header.jsx
      │   └→ Header.css
      │
      ├→ Home.jsx (state management)
      │   ├→ TodoForm.jsx
      │   │   └→ TodoForm.css
      │   │
      │   └→ TodoList.jsx
      │       ├→ TodoList.css
      │       └→ TodoItem.jsx[] (mapped)
      │           └→ TodoItem.css
      │
      └→ Footer.jsx
          └→ Footer.css

global.css (imported in App.jsx)
```

## 📊 Statistics

| Category | Count | Lines |
|----------|-------|-------|
| Components | 6 | ~300 |
| CSS Files | 7 | ~800 |
| JSX Files | 8 | ~250 |
| Config Files | 2 | ~30 |
| Documentation | 3 | ~1500 |
| **TOTAL** | **28 files** | **~2900 lines** |

## 🔑 Key Concepts by File

| File | Concepts |
|------|----------|
| Home.jsx | useState, useEffect, Spread Operator, .filter() |
| TodoForm.jsx | Form handling, input state, validation |
| TodoList.jsx | Conditional rendering, .map() |
| global.css | CSS Variables, Media Queries, Flexbox |
| Header.jsx | Component composition, Animations |
| TodoItem.jsx | Props drilling, Event handling |

## 🚀 Data Flow

```
User Input
  ↓
TodoForm.jsx
  ↓
Home.jsx (handleAddTodo)
  ↓
setTodos([...todos, newTodo])
  ↓
useEffect → localStorage.setItem()
  ↓
TodoList.jsx (re-render with new todos)
  ↓
TodoItem.jsx[] (mapped display)
  ↓
UI Update
```

## 📝 Import/Export Map

```javascript
// App.jsx imports
import Header from './components/Header'
import Footer from './components/Footer'
import Home from './pages/Home'
import './styles/global.css'

// Home.jsx imports
import TodoForm from '../components/TodoForm'
import TodoList from '../components/TodoList'

// TodoList.jsx imports
import TodoItem from './TodoItem'

// All .jsx files export default
export default function ComponentName() { ... }
```

## 💾 File Size Reference

- **Smallest**: vite.config.js (~200 bytes)
- **Largest**: global.css (~12 KB) + jurnal-vibecoding.md (~45 KB)
- **Average Component**: 2-3 KB
- **Typical ratio**: 30% JSX, 50% CSS, 20% Docs

---

**Total Project Size**: ~150 KB (before npm_modules)  
**Production Build Size**: ~30 KB (gzipped)

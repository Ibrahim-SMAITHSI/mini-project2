/**
 * Home Page Component
 * Halaman utama yang menampilkan seluruh aplikasi To-Do List
 * Props: (None)
 */

import React, { useState, useEffect } from 'react'
import TodoForm from '../components/TodoForm'
import TodoList from '../components/TodoList'

export default function Home() {
  // State untuk menyimpan daftar tugas
  // Setiap tugas memiliki struktur: { id, text }
  const [todos, setTodos] = useState([])

  // LOCAL STORAGE KEY
  const STORAGE_KEY = 'todoListApp_todos'

  /**
   * useEffect untuk load data dari localStorage saat component mount
   * Dependency array [] berarti effect ini hanya berjalan sekali saat component pertama kali di-render
   */
  useEffect(() => {
    // Ambil data dari localStorage
    const savedTodos = localStorage.getItem(STORAGE_KEY)

    // Jika ada data yang disimpan, parse dan set ke state
    if (savedTodos) {
      try {
        const parsedTodos = JSON.parse(savedTodos)
        setTodos(parsedTodos)
      } catch (error) {
        console.error('Error parsing localStorage:', error)
      }
    }
  }, [])

  /**
   * useEffect untuk menyimpan todos ke localStorage setiap kali todos berubah
   * Dependency array [todos] berarti effect ini berjalan setiap kali todos berubah
   */
  useEffect(() => {
    // Simpan todos ke localStorage dalam format JSON
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos))
  }, [todos])

  /**
   * Handler untuk menambahkan tugas baru
   * Menggunakan Spread Operator (...) untuk membuat array baru
   * 
   * @param {string} text - Teks tugas yang akan ditambahkan
   */
  const handleAddTodo = (text) => {
    // Buat object tugas baru dengan:
    // - id: timestamp unik
    // - text: teks tugas dari input
    const newTodo = {
      id: Date.now(),
      text: text,
    }

    // Gunakan Spread Operator untuk membuat array baru
    // Array lama di-copy dengan ..., kemudian tambahkan tugas baru di akhir
    setTodos([...todos, newTodo])
  }

  /**
   * Handler untuk menghapus tugas
   * Menggunakan .filter() untuk membuat array baru tanpa tugas yang dihapus
   * 
   * @param {number} id - ID tugas yang akan dihapus
   */
  const handleDeleteTodo = (id) => {
    // Gunakan filter() untuk membuat array baru
    // filter() hanya menyertakan tugas yang id-nya tidak sama dengan id yang dihapus
    setTodos(todos.filter((todo) => todo.id !== id))
  }

  return (
    <main className="container">
      {/* Form untuk menambahkan tugas */}
      {/* Pass handleAddTodo sebagai props onAddTodo */}
      <TodoForm onAddTodo={handleAddTodo} />

      {/* Daftar tugas */}
      {/* Pass todos dan handleDeleteTodo sebagai props */}
      <TodoList todos={todos} onDeleteTodo={handleDeleteTodo} />
    </main>
  )
}

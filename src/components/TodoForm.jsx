/**
 * TodoForm Component
 * Form untuk menambahkan tugas baru
 * 
 * Props:
 * - onAddTodo: function - callback untuk menambahkan tugas
 */

import React, { useState } from 'react'
import './TodoForm.css'

export default function TodoForm({ onAddTodo }) {
  // State untuk input tugas
  const [inputValue, setInputValue] = useState('')

  // Handler ketika form disubmit
  const handleSubmit = (e) => {
    e.preventDefault()
    
    // Validasi input - tidak boleh kosong atau hanya whitespace
    if (inputValue.trim() === '') {
      alert('Silakan masukkan tugas terlebih dahulu!')
      return
    }

    // Panggil function dari parent dengan tugas baru
    onAddTodo(inputValue.trim())

    // Reset input field
    setInputValue('')
  }

  // Handler ketika input berubah
  const handleInputChange = (e) => {
    setInputValue(e.target.value)
  }

  return (
    <form className="todo-form" onSubmit={handleSubmit}>
      <div className="form-group">
        {/* Input field untuk tugas */}
        <input
          type="text"
          className="todo-input"
          placeholder="Tambahkan tugas baru... (cth: Belajar React)"
          value={inputValue}
          onChange={handleInputChange}
          maxLength={100}
        />

        {/* Tombol submit */}
        <button type="submit" className="btn btn-primary">
          <span>+</span>
          <span>Tambah Tugas</span>
        </button>
      </div>

      {/* Counter karakter (opsional) */}
      {inputValue && (
        <p className="char-counter">
          {inputValue.length}/100 karakter
        </p>
      )}
    </form>
  )
}

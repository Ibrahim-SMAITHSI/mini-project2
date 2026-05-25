/**
 * TodoItem Component
 * Menampilkan satu item tugas
 * 
 * Props:
 * - id: string/number - ID unik tugas
 * - text: string - Teks tugas
 * - onDelete: function - callback untuk menghapus tugas
 */

import React from 'react'
import './TodoItem.css'

export default function TodoItem({ id, text, onDelete }) {
  // Handler untuk menghapus tugas
  const handleDelete = () => {
    // Konfirmasi sebelum menghapus
    if (window.confirm(`Yakin ingin menghapus tugas: "${text}"?`)) {
      onDelete(id)
    }
  }

  return (
    <div className="todo-item card">
      {/* Checkbox icon */}
      <div className="todo-item-icon">
        <span>✓</span>
      </div>

      {/* Teks tugas */}
      <span className="todo-item-text">{text}</span>

      {/* Tombol hapus */}
      <button
        className="btn btn-danger todo-item-delete"
        onClick={handleDelete}
        title="Hapus tugas"
      >
        ✕
      </button>
    </div>
  )
}

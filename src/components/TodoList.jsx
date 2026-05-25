/**
 * TodoList Component
 * Menampilkan daftar tugas
 * 
 * Props:
 * - todos: array - Array of objects berisi tugas
 * - onDeleteTodo: function - callback untuk menghapus tugas
 */

import React from 'react'
import TodoItem from './TodoItem'
import './TodoList.css'

export default function TodoList({ todos, onDeleteTodo }) {
  // Jika tidak ada tugas
  if (todos.length === 0) {
    return (
      <div className="todo-list-empty">
        <div className="empty-state">
          <span className="empty-icon">📝</span>
          <h3>Tidak ada tugas</h3>
          <p>Tambahkan tugas baru untuk memulai catatan harian Anda!</p>
        </div>
      </div>
    )
  }

  return (
    <div className="todo-list">
      <div className="todo-list-header">
        <h2>Daftar Tugas ({todos.length})</h2>
        <span className="todo-count-badge">{todos.length} tugas</span>
      </div>

      {/* Render setiap tugas menggunakan map() */}
      <div className="todo-list-items">
        {todos.map((todo) => (
          <TodoItem
            key={todo.id}
            id={todo.id}
            text={todo.text}
            onDelete={onDeleteTodo}
          />
        ))}
      </div>
    </div>
  )
}

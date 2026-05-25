/**
 * Header Component
 * Menampilkan judul dan deskripsi aplikasi
 * Props: (None)
 */

import React from 'react'
import './Header.css'

export default function Header() {
  return (
    <header className="header">
      <div className="container">
        <div className="header-content">
          {/* Icon dan Judul */}
          <div className="header-title">
            <span className="header-icon">✓</span>
            <div>
              <h1>To-Do List</h1>
              <p className="header-subtitle">Catatan Tugas Harian Anda</p>
            </div>
          </div>
          
          {/* Tagline */}
          <p className="header-tagline">
            Kelola tugas dengan lebih efisien dan produktif
          </p>
        </div>
      </div>
    </header>
  )
}

/**
 * Footer Component
 * Menampilkan informasi footer aplikasi
 * Props: (None)
 */

import React from 'react'
import './Footer.css'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          {/* Info Footer */}
          <div className="footer-info">
            <h3>To-Do List App</h3>
            <p>
              Aplikasi catatan tugas yang dibuat dengan ReactJS + Vite
            </p>
          </div>

          {/* Features */}
          <div className="footer-features">
            <h4>Fitur Utama</h4>
            <ul>
              <li>✓ Tambah Tugas</li>
              <li>✓ Hapus Tugas</li>
              <li>✓ Penyimpanan Otomatis</li>
              <li>✓ Desain Responsif</li>
            </ul>
          </div>

          {/* Technology Stack */}
          <div className="footer-tech">
            <h4>Tech Stack</h4>
            <ul>
              <li>⚛ ReactJS 18+</li>
              <li>⚡ Vite</li>
              <li>🎨 CSS Murni</li>
              <li>💾 localStorage</li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="footer-bottom">
          <p>
            © {currentYear} To-Do List App. Dibuat untuk Tugas SKL Rekayasa Perangkat Lunak.
          </p>
          <p className="footer-credit">
            Dengan ❤️ oleh Developer Muda Indonesia
          </p>
        </div>
      </div>
    </footer>
  )
}

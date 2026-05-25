/**
 * App Component
 * Root component yang menggabungkan Header, Home page, dan Footer
 */

import React from 'react'
import Header from './components/Header'
import Footer from './components/Footer'
import Home from './pages/Home'
import './styles/global.css'

export default function App() {
  return (
    <>
      {/* Header - Judul dan deskripsi aplikasi */}
      <Header />

      {/* Home Page - Konten utama aplikasi */}
      <Home />

      {/* Footer - Informasi footer */}
      <Footer />
    </>
  )
}

import React from 'react'
import { Routes, Route } from 'react-router-dom'

import ProtectedRoute from './routes/ProtectedRoute'

// PAGES
import Home from './pages/Home'
import Contact from './pages/Contact'
import Login from './pages/Login'
import Register from './pages/Register'
import Articles from './pages/Articles'
import Video from './pages/Videos'
import Book from './pages/Book'
import Resources from './pages/Resources'
import Drug from './pages/Drug'
import Courses from './pages/Courses'
import Admin from './pages/Admin'; // 1. SHU YERDA IMPORT QILING
import Footer from './components/Footer';
import VideoDetail from './pages/VideoDetail'; // Fayl yo'li to'g'riligiga ishonch hosil qiling

const App = () => {
  return (
    <Routes>

      {/* OCHIQ SAHIFALAR */}
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* HIMOYALANGAN SAHIFALAR */}
      <Route
        path="/*"
        element={
          <ProtectedRoute>
            <>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/contacts" element={<Contact />} />
                <Route path="/articles" element={<Articles />} />
                <Route path="/videos" element={<Video />} />
                <Route path="/books" element={<Book />} />
                <Route path="/resources" element={<Resources />} />
                <Route path="/drugs" element={<Drug />} />
                <Route path="/courses" element={<Courses />} />
                <Route path="/admin" element={<Admin />} />
                <Route path="/video/:id" element={<VideoDetail />} />
              </Routes>
              <Footer />
            </>
          </ProtectedRoute>
        }
      />

    </Routes>
  )
}

export default App

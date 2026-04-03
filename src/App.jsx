import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// Import halaman-halaman yang ada di folder pages
import Home from "./pages/home";
import Doni from "./pages/Doni";

// CATATAN: Pastikan nama file untuk Farhan dan Ridho di bawah ini sesuai dengan yang ada di VS Code kamu!
// Di gambar sebelumnya, kamu pakai nama Profil2.jsx dan Profil3.jsx. 
// Kalau kamu sudah ubah jadi Farhan.jsx atau Ridho.jsx, silakan ganti tulisan "./pages/Profil2" di bawah.
import Farhan from "./pages/Profil2"; 
import Ridho from "./pages/Profil3";

function App() {
  return (
    <Router>
      <Routes>
        {/* Rute Utama (Home) */}
        <Route path="/" element={<Home />} />
        
        {/* Rute Anggota Kelompok */}
        <Route path="/doni" element={<Doni />} />
        <Route path="/farhan" element={<Farhan />} />
        <Route path="/ridho" element={<Ridho />} />
      </Routes>
    </Router>
  );
}

export default App;
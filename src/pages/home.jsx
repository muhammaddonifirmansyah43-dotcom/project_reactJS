import React from "react";
import { Link } from "react-router-dom";

// Import gambar background
import bgHome from "../assets/team.jpeg"; 

// Import logo (Pastikan kamu sudah me-rename filenya di folder assets!)
import logoUb from "../assets/logo_ub.png"; 
import logoVokasi from "../assets/logo_vokasi.jpg"; 

function Home() {
  return (
    // Container utama dengan background image full screen
    <div 
      className="min-h-screen bg-cover bg-center bg-no-repeat relative flex flex-col"
      style={{ backgroundImage: `url(${bgHome})` }}
    >
      {/* Overlay gelap agar teks lebih mudah dibaca di atas gambar */}
      <div className="absolute inset-0 bg-black/50 z-0"></div>

      {/* ==== NAVBAR (KIRI LOGO, TENGAH JUDUL+MENU) ==== */}
      <nav className="relative z-10 w-full px-6 py-8 flex items-start justify-between">
        
        {/* Sisi Kiri Atas: Dua Logo UB & Vokasi */}
        <div className="flex items-center gap-4">
          <img 
            src={logoUb} 
            alt="Logo Universitas Brawijaya" 
            className="h-16 w-auto drop-shadow-lg" 
          />
          <img 
            src={logoVokasi} 
            alt="Logo Vokasi UB" 
            className="h-16 w-auto drop-shadow-lg rounded-md" 
          />
        </div>

        {/* Sisi Tengah Atas: Judul Kelompok & Menu */}
        <div className="flex-1 flex flex-col items-center gap-5 pt-2">
          
          {/* Logo / Nama Kelompok */}
          <div className="text-white font-extrabold text-2xl tracking-wide drop-shadow-xl uppercase text-center">
            Kelompok Bismillah
          </div>

          {/* Menu Navigasi */}
          <div className="flex gap-2 md:gap-3 bg-white/10 p-1.5 rounded-2xl backdrop-blur-sm border border-white/10 shadow-lg">
            <Link to="/" className="bg-white/30 text-white px-6 py-2.5 rounded-xl font-bold shadow-md transition hover:bg-white/40">
              Home
            </Link>
            <Link to="/doni" className="text-white/80 hover:text-white hover:bg-white/10 px-6 py-2.5 rounded-xl font-medium transition">
              Doni
            </Link>
            <Link to="/farhan" className="text-white/80 hover:text-white hover:bg-white/10 px-6 py-2.5 rounded-xl font-medium transition">
              Farhan
            </Link>
            <Link to="/ridho" className="text-white/80 hover:text-white hover:bg-white/10 px-6 py-2.5 rounded-xl font-medium transition">
              Ridho
            </Link>
          </div>
        </div>
        
        {/* Sisi Kanan (Kosong, agar yang tengah tetap presisi di tengah layar) */}
        <div className="w-[140px] hidden md:block"></div>
      </nav>
      {/* ========================================= */}

      {/* Konten Utama (Tengah) */}
      <div className="relative z-10 flex-1 flex items-center justify-center px-4 py-8">
        
        {/* Card Glassmorphism */}
        <div className="bg-white/10 backdrop-blur-md border border-white/20 p-8 md:p-14 rounded-3xl shadow-2xl max-w-4xl w-full text-center transform transition duration-500 hover:scale-[1.01]">
          
          <p className="text-sm md:text-base font-bold tracking-[0.2em] text-white/80 mb-4 drop-shadow-md">
            PROJECT IMPLEMENTASI REACT
          </p>
          
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white mb-6 drop-shadow-lg">
            PROFILE KELOMPOK BISMILLAH
          </h1>
          
          <p className="text-gray-100 text-sm md:text-lg leading-relaxed mb-12 max-w-3xl mx-auto drop-shadow-sm font-medium">
            Website ini merupakan hasil dari project implementasi ReactJS yang dirancang untuk menampilkan profil kelompok secara modern dan interaktif. Dalam pengembangannya, kami menggunakan React dan Tailwind CSS untuk menciptakan tampilan yang responsif, menarik, dan mudah digunakan.
          </p>
          
          {/* Footer Card (Tiga Kolom) */}
          <div className="flex flex-wrap justify-center gap-4 md:gap-16 text-sm md:text-base font-semibold text-white/90">
            <span className="bg-black/30 px-5 py-2.5 rounded-full border border-white/10 shadow-sm">Pemrograman Web</span>
            <span className="bg-black/30 px-5 py-2.5 rounded-full border border-white/10 shadow-sm">T2H</span>
            <span className="bg-black/30 px-5 py-2.5 rounded-full border border-white/10 shadow-sm">Teknologi Informasi</span>
          </div>

        </div>

      </div>
    </div>
  );
}

export default Home;
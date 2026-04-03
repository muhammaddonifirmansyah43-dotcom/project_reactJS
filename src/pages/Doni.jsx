import React from "react";
import { Link } from "react-router-dom";
// Pastikan path foto di bawah ini sesuai dengan folder kamu
import foto1 from "../assets/foto1.jpeg"; 

function Doni() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 via-white to-purple-100 py-10 px-4">
      <div className="max-w-4xl mx-auto bg-white rounded-3xl shadow-2xl overflow-hidden pb-8">
        
        {/* Header Gradient */}
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 h-32"></div>

        {/* Bagian Atas: Profil & Social Media */}
        <div className="px-8 flex flex-col md:flex-row justify-between items-start md:items-end -mt-16 mb-8 gap-4">
          
          {/* Kiri: Foto, Nama, Jurusan */}
          <div className="flex flex-col items-start">
            <img 
              src={foto1} 
              alt="Profile" 
              className="w-32 h-32 rounded-full border-4 border-white object-cover shadow-lg mb-4"
            />
            <h1 className="text-2xl font-bold text-gray-800">Muhammad Doni Firmansyah</h1>
            <p className="text-blue-600 font-medium mt-1">Mahasiswa D3 Teknologi Informasi</p>
          </div>

          {/* Kanan: Social Media */}
          <div className="flex gap-3 pb-2">
            <a href="#" className="bg-pink-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 shadow-md hover:bg-pink-700 transition">
              <span>📷 Instagram</span>
            </a>
            <a href="#" className="bg-red-500 text-white px-4 py-2 rounded-lg flex items-center gap-2 shadow-md hover:bg-red-600 transition">
              <span>✉️ Email</span>
            </a>
          </div>

        </div>

        {/* Bagian Tengah & Bawah (Konten) */}
        <div className="px-8 space-y-6">
          
          {/* Layout Grid untuk Biodata, Software & Tentang Diri */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Kolom Kiri: Biodata & Software */}
            <div className="flex flex-col gap-6">
              {/* Biodata */}
              <div className="bg-[#fff0f5] rounded-2xl p-6 shadow-sm">
                <h2 className="text-lg font-bold text-gray-800 mb-4">Biodata</h2>
                <ul className="space-y-3 text-sm text-gray-700">
                  <li><strong>Kelas:</strong> T2H</li>
                  <li><strong>Jurusan/Prodi:</strong> D3 Teknologi Informasi</li>
                  <li><strong>Domisili:</strong> Kabupaten Malang</li>
                </ul>
              </div>

              {/* Software */}
              <div className="bg-[#fff0f5] rounded-2xl p-6 shadow-sm">
                <h2 className="text-lg font-bold text-gray-800 mb-4">Software</h2>
                <ul className="space-y-3 text-sm text-gray-700">
                  <li className="flex items-center gap-2">📄 Microsoft Office</li>
                  <li className="flex items-center gap-2">🎨 Canva</li>
                  <li className="flex items-center gap-2">💻 Visual Studio Code</li>
                </ul>
              </div>
            </div>

            {/* Kolom Kanan: Tentang Diri (Memanjang kebawah) */}
            <div className="bg-[#fff0f5] rounded-2xl p-6 shadow-sm h-full">
              <h2 className="text-lg font-bold text-gray-800 mb-4">Tentang Diri</h2>
              <p className="text-sm text-gray-700 leading-relaxed text-justify">
                Saya adalah individu yang memiliki motivasi tinggi dalam belajar dan mengembangkan diri, terutama di bidang pendidikan dan teknologi. Saya memiliki ketertarikan khusus pada dunia pemrograman, khususnya pengembangan web menggunakan ReactJS dan PHP. Saya mampu bekerja secara individu maupun dalam tim, memiliki rasa tanggung jawab yang baik, serta selalu berusaha meningkatkan kemampuan untuk mencapai hasil yang optimal. Saya memandang setiap tantangan sebagai peluang untuk berkembang menjadi pribadi yang lebih disiplin, profesional, dan siap menghadapi dunia kerja.
              </p>
            </div>

          </div>

          {/* Layout Grid untuk Hard Skill & Soft Skill (Tetap seperti aslinya) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Hard Skill */}
            <div className="bg-[#fff0f5] rounded-2xl p-6 shadow-sm">
              <h2 className="text-lg font-bold text-gray-800 mb-4">Hard Skill</h2>
              <div className="flex flex-wrap gap-3">
                <span className="bg-blue-100 text-blue-600 px-4 py-1.5 rounded-full text-sm font-medium">HTML</span>
                <span className="bg-blue-100 text-blue-600 px-4 py-1.5 rounded-full text-sm font-medium">JavaScript</span>
                <span className="bg-blue-100 text-blue-600 px-4 py-1.5 rounded-full text-sm font-medium">React JS</span>
              </div>
            </div>

            {/* Soft Skill */}
            <div className="bg-[#fff0f5] rounded-2xl p-6 shadow-sm">
              <h2 className="text-lg font-bold text-gray-800 mb-4">Soft Skill</h2>
              <div className="flex flex-wrap gap-3">
                <span className="bg-purple-100 text-purple-600 px-4 py-1.5 rounded-full text-sm font-medium">Teamwork</span>
                <span className="bg-purple-100 text-purple-600 px-4 py-1.5 rounded-full text-sm font-medium">Problem Solving</span>
                <span className="bg-purple-100 text-purple-600 px-4 py-1.5 rounded-full text-sm font-medium">Communication</span>
              </div>
            </div>

          </div>

        </div>

        {/* Tombol Kembali ke Home */}
        <div className="mt-10 flex justify-center">
          <Link to="/" className="bg-purple-600 text-white px-8 py-2.5 rounded-lg font-medium shadow-md hover:bg-purple-700 transition">
            Kembali ke Home
          </Link>
        </div>

      </div>
    </div>
  );
}

export default Doni;
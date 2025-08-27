'use client';

import Footer from "../footer/page";
import NavbarFitur from "../navbarlayanan/page";

export default function Profil() {
  return (
    <div className="bg-[#FFD476] min-h-screen">
      <NavbarFitur />
      <h2 className="text-2xl text-center font-bold mb-4 mt-6">Profil</h2>

      {/* Gambar Header */}
      <img
        src="https://res.cloudinary.com/dvafjsboi/image/upload/v1741589621/profil_eorh8p.png"
        alt="Puskesmas Kabat"
        className="w-full rounded-md shadow-md mb-4"
      />

      {/* Deskripsi Profil */}
      <p className="text-justify px-4 leading-relaxed">
        Puskesmas Kabat adalah pusat layanan kesehatan masyarakat yang berlokasi di
        Jl. Raya Jember No. 8, Kecamatan Kabat, Kabupaten Banyuwangi, Jawa Timur.
        Sebagai puskesmas non-rawat inap, Puskesmas Kabat menyediakan berbagai layanan
        kesehatan dasar, termasuk pemeriksaan kesehatan umum, vaksinasi, layanan gigi,
        pemeriksaan kehamilan, persalinan, pemeriksaan anak, serta laboratorium seperti
        asam urat dan kolesterol. Puskesmas ini juga aktif dalam program-program kesehatan
        masyarakat dan berkomitmen untuk meningkatkan kualitas pelayanan kesehatan bagi
        masyarakat di wilayah kerjanya.
      </p>

      {/* Visi */}
      <div className="flex items-start gap-4 p-8 mt-6">
        <h3 className="text-lg font-bold text-blue-700 min-w-[60px]">VISI :</h3>
        <p className="calibri">
          TERWUJUDNYA MASYARAKAT BANYUWANGI YANG SEMAKIN MAJU, SEJAHTERA, DAN BERKAH
        </p>
      </div>

      {/* Misi */}
      <div className="flex items-start gap-4 px-8 pb-8">
        <h3 className="text-lg font-bold text-blue-700 min-w-[60px]">MISI :</h3>
        <ul className="list-decimal list-inside text-left">
          <li>Meningkatkan Sumber Daya yang Berkualitas.</li>
          <li>Meningkatkan Akses dan Kualitas Pelayanan Kesehatan.</li>
          <li>Pemberdayaan Masyarakat.</li>
        </ul>
      </div>
      <div className="flex items-start gap-4 px-8 pb-8">
        <h3 className="text-lg font-bold text-blue-700 min-w-[60px]">TATA NILAI PUSKESMAS :</h3>
        <ul className=" list-inside text-left">
          <li>"BERSINAR"</li>
          <li>Bersih, Disiplin, Ramah</li>
        </ul>
      </div>

      <Footer />
    </div>
  );
}

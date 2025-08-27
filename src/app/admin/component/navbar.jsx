"use client";

import Signout from "../../component/logout";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function NavbarAdmin() {
  const pathname = usePathname();

  return (
    <nav className="bg-blue-500 sticky top-0 left-0 w-full z-50 p-4 flex items-center justify-between shadow-md">
      
      <div className="flex items-center space-x-2 md:space-x-4">
        <img
          src="https://res.cloudinary.com/dvafjsboi/image/upload/v1741235446/1_pg8ziu.png"
          width={50}
          height={50}
          className="w-10 md:w-14 h-auto rounded-lg"
          alt="Logo Puskesmas"
        />
        <img
          src="https://res.cloudinary.com/dvafjsboi/image/upload/v1741235448/2_iehyoa.png"
          width={40}
          height={50}
          className="w-8 md:w-12 h-auto rounded-lg"
          alt="Logo Puskesmas"
        />
        <h1 className="text-lg md:text-xl text-white font-bold ml-2">Puskesmas Kabat</h1>
      </div>

      
      <div className="flex space-x-3">
        <Link href="/admin/pasien">
          <button
            className={`px-4 py-2 font-bold rounded-md transition duration-300 ${
              pathname === "/admin/pasien" ? "text-black" : "text-white hover:text-black"
            }`}>
            Data Pasien
          </button>
        </Link>
        <Link href="/admin/layanan">
          <button
            className={`px-4 py-2 font-bold rounded-md transition duration-300 ${
              pathname === "/admin/layanan" ? "text-black" : "text-white hover:text-black"
            }`}>
            Antrian Pasien
          </button>
        </Link>
        <Link href="/admin/kegiatan">
          <button
            className={`px-4 py-2 font-bold rounded-md transition duration-300 ${
              pathname === "/admin/kegiatan" ? "text-black" : "text-white hover:text-black"
            }`}>
            Kegiatan
          </button>
        </Link>
        <Link href="/admin/konten">
          <button
            className={`px-4 py-2 font-bold rounded-md transition duration-300 ${
              pathname === "/admin/konten" ? "text-black" : "text-white hover:text-black"
            }`}>
            Konten
          </button>
        </Link>
        <Link href="/admin/dokter">
          <button
            className={`px-4 py-2 font-bold rounded-md transition duration-300 ${
              pathname === "/admin/dokter" ? "text-black" : "text-white hover:text-black"
            }`}>
            Dokter
          </button>
        </Link>
        <Link href="/admin/admprogram">
          <button
            className={`px-4 py-2 font-bold rounded-md transition duration-300 ${
              pathname === "/admin/admprogram" ? "text-black" : "text-white hover:text-black"
            }`}>
            Program
          </button>
        </Link>
        <Link href="/admin/admfasilitas">
          <button
            className={`px-4 py-2 font-bold rounded-md transition duration-300 ${
              pathname === "/admin/admfasilitas" ? "text-black" : "text-white hover:text-black"
            }`}>
            Fasilitas
          </button>
        </Link>
        <Signout />
      </div>
    </nav>
  );
}

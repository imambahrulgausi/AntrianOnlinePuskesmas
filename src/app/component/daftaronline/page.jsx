'use client';

import Link from 'next/link';
import NavbarFitur from '../navbarlayanan/page';
import Footer from '../footer/page';

export default function DaftarOnline() {
  return (
    <div className="bg-[#FFD476] min-h-screen">
      <NavbarFitur />
      <div className="container mx-auto p-6 bg-white shadow-md rounded-lg mt-6 text-center">
        <h2 className="text-2xl font-bold mb-4">Pilih Layanan</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 place-items-center">
          <Link href="poliumum">
            <div className="p-6 w-70 h-70 bg-[#d4a76a] text-black font-semibold rounded-lg shadow-md cursor-pointer hover:bg-[#c2955b] transition flex flex-col items-center justify-center">
              <span className="block text-xl mb-2">A</span>
              <p>Umum</p>
            </div>
          </Link>
          <Link href="lansiaIbu">
            <div className="p-6 w-70 h-70 bg-[#6ba7b6] text-black font-semibold rounded-lg shadow-md cursor-pointer hover:bg-[#5d97a4] transition flex flex-col items-center justify-center">
              <span className="block text-xl mb-2">B</span>
              <p>Lansia & Ibu Hamil</p>
            </div>
          </Link>
        </div>
      </div>
      <Footer />
    </div>
  );
}

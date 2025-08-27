'use client';

import Link from 'next/link';
import Footer from '../../component/footer/page';
import NavbarFitur from '../../component/navbarlayanan/page';

export default function LayananAmbulance() {
  return (
    <div>
      <NavbarFitur/>
      <div className="flex flex-col items-center justify-center w-full min-h-screen bg-[#FFD476] p-4">
      <h2 className="text-center text-xl md:text-2xl font-bold mt-6 text-gray-800">Jam Pelayanan</h2>      
      <div className="flex flex-col items-center mt-6 space-y-3">
        <div className="w-full max-w-md bg-red-300 p-10 rounded-lg shadow-lg">
          <p className="text-black font-bold text-xl">➤ Senin s/d Kamis : 07.30 - 13.00</p>
          <p className="text-black font-bold text-xl">➤ Jumat : 07.00 - 09.30</p>
          <p className="text-black font-bold text-xl">➤ Sabtu : 07.30 - 12.00</p>
        </div>
      </div>
      <div className="flex justify-center mt-6">
        <a
          href="tel:+6285236093339"
          className="bg-red-600 text-white font-bold text-lg py-2 px-6 rounded-lg shadow-lg hover:bg-red-700 transition"
        >
           Hubungi Sekarang
        </a>
       </div>      
      <div className="mt-6">
        <img src="https://res.cloudinary.com/dvafjsboi/image/upload/v1741936270/layanan_darurat_vjmyn0.png" 
            alt="Banner Puskesmas Kabat" 
            className="rounded-lg shadow-lg max-w-full" />
      </div>
      </div>
      <Footer/>
    </div>
  );
}
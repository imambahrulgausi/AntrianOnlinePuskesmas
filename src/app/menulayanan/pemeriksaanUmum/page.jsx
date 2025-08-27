'use client';

import Link from 'next/link';
import Footer from '../../component/footer/page';
import NavbarFitur from '../../component/navbarlayanan/page';

export default function PemeriksaanUmum() {
  return (
    <div>
      {/* Header */}
      <NavbarFitur />
      
      {/* Wrapper Utama */}
      <div className="flex flex-col items-center justify-center w-full min-h-screen bg-[#FFD476] p-4">

        {/* Jam Pelayanan dan Jam Loket berdampingan */}
        <div className="flex flex-col md:flex-row gap-6 mt-6 w-full justify-center items-center">
          {/* Jam Pendaftaran Loket */}
          <div className="bg-[#EED9A3] w-full max-w-md p-6 rounded-lg text-center shadow-lg">
            <h2 className="text-lg font-semibold">Jam Pendaftaran Loket</h2>
            <div className="bg-gray-200 p-4 mt-2 rounded-md shadow-md">
              <p>➡ Senin s/d Kamis : 07.00 - 12.00</p>
              <p>➡ Jumat : 06.30 - 09.30</p>
              <p>➡ Sabtu : 07.00 - 11.00</p>
            </div>
          </div>
          
          {/* Jam Pelayanan */}
          <div className="bg-[#EED9A3] w-full max-w-md p-6 rounded-lg text-center shadow-lg">
            <h2 className="text-lg font-semibold">Jam Pelayanan</h2>
            <div className="bg-gray-200 p-4 mt-2 rounded-md shadow-md">
              <p>➡ Senin s/d Kamis : 07.30 - 14.00</p>
              <p>➡ Jumat : 07.00 - 10.30</p>
              <p>➡ Sabtu : 07.30 - 12.30</p>
            </div>
          </div>

        </div>

        {/* Tombol Daftar & Pembatalan */}
        <div className="flex space-x-4 mt-6">
          <Link href="/component/poliumum">
            <button className="bg-green-500 text-white px-6 py-2 rounded-md flex items-center shadow-md">
              Daftar Online 📋
            </button>
          </Link>
          <Link href="/component/cancelantrian">
            <button className="bg-blue-500 text-white px-6 py-2 rounded-md flex items-center shadow-md">
              Pembatalan Antrian ❌
            </button>
          </Link>
        </div>

        {/* Banner */}
        <div className="mt-6">
          <img
            src="https://res.cloudinary.com/dvafjsboi/image/upload/v1741578786/dokter_nwyl2b.png"
            alt="Banner Puskesmas Kabat"
            className="rounded-lg shadow-lg max-w-full"
          />
        </div>
      </div>

      <Footer />
    </div>
  );
}
"use client"

import { useRouter } from 'next/navigation';

export default function NavbarFitur() {
  const router = useRouter();

  return (
    <div className="flex flex-col">
      <nav className="bg-[#FFC736] sticky top-0 z-10 p-3 md:p-4 flex items-center justify-between">
        {/* Logo */}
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
        
        {/* Tombol Kembali */}
        <button 
          onClick={() => router.back()} 
          className="bg-blue-500 text-white px-4 py-2 rounded-md flex items-center"
        >
          <span className="mr-2">←</span> Kembali
        </button>
      </nav>
    </div>
  );
}

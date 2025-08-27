"use client";

import Link from 'next/link';
import { useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { Menu, X, ChevronRight, ChevronDown } from 'lucide-react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [aboutOpen, setAboutOpen] = useState(false);
  const [clickCount, setClickCount] = useState(0);

  const router = useRouter();
  const pathname = usePathname();

  const handleLogoClick = () => {
    setClickCount(prev => prev + 1);

    setTimeout(() => {
      setClickCount(0);
    }, 1000);

    if (clickCount + 1 === 2) {
      router.push("/loginAdmin");
    }
  };

  const isTentangKamiActive = pathname.includes('/component/profil') || pathname.includes('/program') || pathname.includes('/component/informasi');

  return (
    <div className="flex flex-col">
      <nav className="bg-[#FFC736] sticky top-0 z-10 p-3 md:p-4 flex items-center justify-between">
        <div className="flex items-center space-x-2 md:space-x-4">
          <img
            src="https://res.cloudinary.com/dvafjsboi/image/upload/v1741235446/1_pg8ziu.png"
            width={50}
            height={50}
            className="w-10 md:w-14 h-auto rounded-lg cursor-pointer"
            alt="Logo Puskesmas"
            onClick={handleLogoClick}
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
        <div className="hidden md:flex items-center">
          <ul className="flex text-white space-x-3 font-bold text-sm md:text-base">
            <li>
              <Link href="/" className={`p-2 py-1 rounded-md transition duration-200 ${pathname === '/' ? 'text-black' : 'hover:text-black'}`}>Beranda</Link>
            </li>
            <li>
              <Link href="/component/jadwalLayanan" className={`p-2 py-1 rounded-md transition duration-200 ${pathname === '/component/jadwalLayanan' ? 'text-black' : 'hover:text-black'}`}>Layanan</Link>
            </li>
            <li>
              <Link href="/component/fasilitas" className={`p-2 py-1 rounded-md transition duration-200 ${pathname === '/component/fasilitas' ? 'text-black' : 'hover:text-black'}`}>Fasilitas</Link>
            </li>
            <li className="relative">
              <button
                onClick={() => setAboutOpen(!aboutOpen)}
                className={`p-2 py-1 rounded-md transition duration-200 flex items-center ${isTentangKamiActive ? 'text-black' : 'hover:text-black'}`}
              >
                Tentang Kami {aboutOpen ? <ChevronDown size={18} className="ml-1" /> : <ChevronRight size={18} className="ml-1" />}
              </button>
              {aboutOpen && (
                <div className="absolute top-full left-0 mt-2 bg-[#FFC736] border-2 border-white text-white font-bold p-3 flex flex-col space-y-2 text-sm">
                  <Link href="/component/profil" className={`transition duration-200 ${pathname === '/component/profil' ? 'text-black' : 'hover:text-black'}`}>Profil</Link>
                  <Link href="/program" className={`transition duration-200 ${pathname === '/program' ? 'text-black' : 'hover:text-black'}`}>Kegiatan</Link>
                  <Link href="/component/informasi" className={`transition duration-200 ${pathname === '/component/informasi' ? 'text-black' : 'hover:text-black'}`}>Informasi</Link>
                </div>
              )}
            </li>
          </ul>
        </div>
        <div className="md:hidden">
          <button onClick={() => setIsOpen(!isOpen)} className="text-white">
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </nav>
      {isOpen && (
        <div className="md:hidden bg-[#FFC736] text-white font-bold p-3 flex flex-col space-y-2 text-sm">
          <Link
            href="/"
            className={`transition duration-200 ${pathname === '/' ? 'text-black' : 'hover:text-black'}`}
            onClick={() => setIsOpen(false)}
          >
            Beranda
          </Link>
          <Link
            href="/component/jadwalLayanan"
            className={`transition duration-200 ${pathname === '/component/jadwalLayanan' ? 'text-black' : 'hover:text-black'}`}
            onClick={() => setIsOpen(false)}
          >
            Jadwal Layanan
          </Link>
          <Link
            href="/component/fasilitas"
            className={`transition duration-200 ${pathname === '/component/fasilitas' ? 'text-black' : 'hover:text-black'}`}
            onClick={() => setIsOpen(false)}
          >
            Fasilitas
          </Link>

          <div>
            <button
              onClick={() => setAboutOpen(!aboutOpen)}
              className={`flex items-center justify-between w-full transition duration-200 ${isTentangKamiActive ? 'text-black' : 'hover:text-black'}`}
            >
              Tentang Kami {aboutOpen ? <ChevronDown size={18} /> : <ChevronRight size={18} />}
            </button>
            {aboutOpen && (
              <div className="flex flex-col space-y-2 text-sm mt-2 border-2 border-white p-3 bg-[#FFC736]">
                <Link
                  href="/component/profil"
                  className={`transition duration-200 ${pathname === '/component/profil' ? 'text-black' : 'hover:text-black'}`}
                  onClick={() => setIsOpen(false)}
                >
                  Profil
                </Link>
                <Link
                  href="/program"
                  className={`transition duration-200 ${pathname === '/program' ? 'text-black' : 'hover:text-black'}`}
                  onClick={() => setIsOpen(false)}
                >
                  Program
                </Link>
                <Link
                  href="/component/informasi"
                  className={`transition duration-200 ${pathname === '/component/informasi' ? 'text-black' : 'hover:text-black'}`}
                  onClick={() => setIsOpen(false)}
                >
                  Informasi
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

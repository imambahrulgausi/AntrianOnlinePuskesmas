'use client';

import Link from 'next/link';
import Footer from '../../component/footer/page';
import NavbarFitur from '../../component/navbarlayanan/page';

export default function LayananDarurat() {
  return (
    <div className="bg-[#FFD476] min-h-screen flex flex-col">
      <NavbarFitur />

      {/* Container untuk layanan */}
      <div className="container mx-auto p-6 mt-6 flex flex-col space-y-6 items-center w-full">
        <h2 className="text-2xl font-bold mb-4 text-center">Pilih Layanan</h2>

        <div className="flex flex-col items-center mt-6 space-y-4 w-full px-4 md:px-12 lg:px-20">
          {/* Ambulance */}
          <Link href="/component/layananambulance" className="w-full">
            <div className="flex items-center border-2 border-black p-6 rounded-lg bg-white shadow-md hover:shadow-lg transition w-full">
              {/* Gambar */}
              <div className="w-[100px] h-[100px] flex items-center justify-center">  
                <img
                  src="https://res.cloudinary.com/dvafjsboi/image/upload/v1741935683/ambu_lftnxm.png"
                  width={120}  
                  height={120}
                  alt="Ambulance"
                  className="flex-shrink-0"
                />
              </div>

              {/* Garis Vertikal */}
              <div className="w-[2px] h-[80px] bg-black mx-4"></div>

              {/* Tulisan lebih ke kiri */}
              <span className="text-4xl font-bold w-full pl-4 text-left">Ambulance</span>
            </div>
          </Link>

          {/* MTD */}
          <Link href="/component/layananmtd" className="w-full">
            <div className="flex items-center border-2 border-black p-6 rounded-lg bg-white shadow-md hover:shadow-lg transition w-full">
              {/* Gambar */}
              <div className="w-[100px] h-[100px] flex items-center justify-center">  
                <img
                  src="https://res.cloudinary.com/dvafjsboi/image/upload/v1741930668/mtd_otamew.png"
                  width={100}  
                  height={100}
                  alt="MTD"
                  className="flex-shrink-0"
                />
              </div>

              {/* Garis Vertikal */}
              <div className="w-[2px] h-[80px] bg-black mx-4"></div>

              {/* Tulisan lebih ke kiri */}
              <span className="text-4xl font-bold w-full pl-4 text-left">MTD</span>
            </div>
          </Link>
        </div>
      </div>

      <Footer />
    </div>
  );
}

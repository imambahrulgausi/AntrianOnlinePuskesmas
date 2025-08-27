'use client';
import Link from "next/link";

export default function Tentangkamihome() {
  return (
    <div className="flex justify-center mt-6 px-4">
      <div className="bg-white rounded-[10px] shadow-lg p-6 w-[95%] max-w-6xl flex flex-col items-center gap-8 md:flex md:flex-row">
        {/* Image */}
        <img 
          src="https://res.cloudinary.com/dvafjsboi/image/upload/v1741578156/dokter_aitkql.jpg" 
          alt="Dokter" 
          width={180} 
          height={180} 
          className="rounded-lg" 
        />

        {/* Content */}
        <div className="md:ml-6 flex-1">
          <h2 className="text-3xl font-bold mb-4">
            Daftar Antrian dari Rumah, Lebih Mudah dan Praktis!
          </h2>
          <p className="text-gray-700 text-lg mb-6">
            Puskesmas Kabat kini menghadirkan kemudahan bagi masyarakat dengan layanan pendaftaran pasien yang dapat dilakukan dari rumah.
            Pasien dapat menghemat waktu dan memperoleh pelayanan kesehatan yang lebih cepat, efisien, dan nyaman.
          </p>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row gap-4">
            <Link href="component/informasi">
            <button className="bg-gray-200 text-black px-6 py-2 rounded-lg hover:bg-gray-300 transition">
              Informasi Pendaftaran
            </button>
            </Link>
            <Link href="component/jadwalLayanan">
            <button className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition">
              Daftar Sekarang
            </button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

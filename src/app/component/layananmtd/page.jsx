'use client';

import { useState } from 'react';
import Footer from '../../component/footer/page';
import NavbarFitur from '../../component/navbarlayanan/page';

export default function LayananAmbulance() {
  const [formData, setFormData] = useState({
    domisili: '',
  });

  const whatsappNumbers = {
    'Kabat (bpk.Suhaili)': 'https://wa.me/6282281489565',
    'Pakistaji (bpk.Makin)': 'https://wa.me/6281249408884',
    'Kedayunan (bpk.Rizki)': 'https://wa.me/6281973248810',
    'Dadapan (bpk.Hudori)': 'https://wa.me/6282330938445',
    'Labanesem (bpk.Ipul)': 'https://wa.me/6281217907841',
    'Pondok Nongko (bpk.Ahmad Rofiki)': 'https://wa.me/6289669630493',
    'Gombo Lirang (bpk.Memet)': 'https://wa.me/6285733548770',
    'Bareng (bpk.Ilham Wahyudi)': 'https://wa.me/6287845797982',
    'Bunder (bpk.Timbul)': 'https://wa.me/6282331055367',
    'Benelan Lor (bpk.Imam)': 'https://wa.me/6282339666193',
    'Kalirejo (bpk.Muhammad Fauzi)': 'https://wa.me/6282230956978',
    'Pendarungan (bpk.Selamet)': 'https://wa.me/6281252667165',
    'Macan Putih (bpk.Timbul)': 'https://wa.me/6282142475485',
    'Tambong (bpk.Abdul Chopid)': 'https://wa.me/6282236787283',

  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div>
      <NavbarFitur />
      <div className="flex flex-col items-center justify-center w-full min-h-screen bg-[#FFD476] p-4">
        <h2 className="text-center text-xl md:text-2xl font-bold mt-6 text-gray-800">Jam Pelayanan</h2>
        <div className="flex flex-col items-center mt-6 w-full max-w-sm space-y-3">
          <div className="w-full max-w-sm bg-red-200 p-4 rounded-md shadow-md text-center">
            <p className="text-black font-bold">➤ Setiap Hari : 24 Jam</p>
          </div>
        </div>
        <div className="flex flex-col items-center mt-6 w-full max-w-sm">
          <p className="text-black font-semibold mb-2">Pilih Domisili</p>
          <div className="relative w-full">
            <select
              name="domisili"
              value={formData.domisili}
              onChange={handleChange}
              className="w-full p-3 border border-gray-400 rounded-md shadow-md bg-white text-black"
              required
            >
              <option value="">Masukkan Domisili</option>
              {Object.keys(whatsappNumbers).map((domisili) => (
                <option key={domisili} value={domisili}>
                  {domisili}
                </option>
              ))}
            </select>
          </div>
        </div>

        
        {formData.domisili && (
          <div className="flex justify-center mt-6">
            <a
              href={whatsappNumbers[formData.domisili]}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-red-600 text-white font-bold text-lg py-2 px-6 rounded-lg shadow-lg hover:bg-red-700 transition"
            >
              Hubungi Sekarang
            </a>
          </div>
        )}

        <div className="mt-6">
          <img
            src="https://res.cloudinary.com/dvafjsboi/image/upload/v1741936270/layanan_darurat_vjmyn0.png"
            alt="Banner Puskesmas Kabat"
            className="rounded-lg shadow-lg max-w-full"
          />
        </div>
      </div>

      <Footer />
    </div>
  );
}

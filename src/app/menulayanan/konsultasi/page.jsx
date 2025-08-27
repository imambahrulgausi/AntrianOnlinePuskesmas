'use client';

import { useState } from 'react';
import Footer from '../../component/footer/page';
import NavbarFitur from '../../component/navbarlayanan/page';

export default function Konsultasi() {
  const [formData, setFormData] = useState({
    nama: '',
    nik: '',
    noHp: '',
    jenisKelamin: '',
    alamat: '',
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const { nama, nik, noHp, jenisKelamin, alamat } = formData;

    if (!nama || !nik || !noHp || !jenisKelamin || !alamat ) {
      alert("Harap isi semua data sebelum mendaftar!");
      return;
    }

    const phoneNumber = "6285236093339";

    const message = `Halo, saya ingin berkonsultasi mengenai kesehatan. Berikut data diri saya:
      - Nama: ${nama}
      - NIK: ${nik}
      - No HP: ${noHp}
      - Jenis Kelamin: ${jenisKelamin}
      - Alamat: ${alamat}
      Mohon bantuannya. Terima kasih!`;

    // Encode pesan agar sesuai dengan format URL
    const encodedMessage = encodeURIComponent(message);
    const whatsappURL = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;

    // Redirect ke WhatsApp
    window.location.href = whatsappURL;
  };

  return (
    <div className="bg-[#FFD476] min-h-screen">
      <NavbarFitur/>
      <div className="flex flex-col items-center justify-center w-full min-h-screen bg-[#FFD476] p-4">
        {/* Form Pendaftaran */}
        <div className="bg-white w-full max-w-md mt-6 p-6 rounded-lg shadow-lg">
          <h2 className="text-l font-semibold text-center">Silahkan isi form dibawah untuk mengajukan konsultasi dengan tenaga medis kami</h2>
          <form onSubmit={handleSubmit} className="mt-4 space-y-4">
            <input type="text" name="nama" value={formData.nama} onChange={handleChange} placeholder="Nama Lengkap" className="w-full p-2 border rounded-md" required />
            <input type="text" name="nik" value={formData.nik} onChange={handleChange} placeholder="NIK (Nomor KTP/KIA)" className="w-full p-2 border rounded-md" required />
            <input type="text" name="noHp" value={formData.noHp} onChange={handleChange} placeholder="No. HP" className="w-full p-2 border rounded-md" required />
            <select name="jenisKelamin" value={formData.jenisKelamin} onChange={handleChange} className="w-full p-2 border rounded-md" required>
              <option value="">Jenis Kelamin</option>
              <option value="Laki-Laki">Laki-Laki</option>
              <option value="Perempuan">Perempuan</option>
            </select>
            <input type="text" name="alamat" value={formData.alamat} onChange={handleChange} placeholder="Alamat" className="w-full p-2 border rounded-md" required />
            <button type="submit" className="bg-blue-500 text-white w-full py-2 rounded-md">Konsultasi Sekarang via WhatsApp</button>
          </form>
        </div>
      </div>
      <Footer/>
    </div>
  );
}
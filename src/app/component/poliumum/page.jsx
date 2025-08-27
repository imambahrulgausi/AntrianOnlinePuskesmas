'use client';

import { useState } from 'react';
import Footer from '../footer/page';
import NavbarFitur from '../navbarlayanan/page';
import supabase from "../../utils/supabase";

export default function DaftarPoliUmum() {
  const [formData, setFormData] = useState({
    nama: '',
    nik: '',
    noHp: '',
    jenisKelamin: '',
    tanggalKunjungan: '',
    jenisPemeriksaan: '',
  });

  const [nikError, setNikError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });

    if (name === "nik") {
      if (value.length > 16) {
        setNikError("NIK tidak boleh lebih dari 16 angka");
      } else if (value.length < 16) {
        setNikError("NIK harus terdiri dari 16 angka");
      } else {
        setNikError("");
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const { nama, nik, noHp, jenisKelamin, tanggalKunjungan, jenisPemeriksaan } = formData;

    if (!nama || !nik || !noHp || !jenisKelamin || !tanggalKunjungan || !jenisPemeriksaan) {
      alert("Harap isi semua data sebelum mendaftar!");
      return;
    }

    // ✅ Validasi jam saat ini
    const now = new Date();
    if (now.getHours() >= 12) {
      alert("Pendaftaran hanya dibuka sebelum jam 12 siang.");
      return;
    }

    // ✅ Validasi tanggal kunjungan harus lebih dari hari ini
    const today = new Date();
    const kunjunganDate = new Date(tanggalKunjungan);
    today.setHours(0, 0, 0, 0); // reset jam ke 00:00

    if (kunjunganDate <= today) {
      alert("Tanggal kunjungan harus setelah hari ini.");
      return;
    }

    // ✅ Validasi NIK harus 16 angka
    if (!/^\d{16}$/.test(nik)) {
      alert("NIK harus terdiri dari 16 angka!");
      return;
    }

    try {
      // 1. Cek jumlah antrian untuk tanggal yang dipilih
      const { data: existingAntrian, error: checkError } = await supabase
        .from('layanan')
        .select('id, noAntrian')
        .eq('tanggal', tanggalKunjungan);

      if (checkError) throw checkError;

      const noAntrianMax = existingAntrian.reduce((max, item) => Math.max(max, item.noAntrian), 0);
      const noAntrianBaru = noAntrianMax + 1;

      if (existingAntrian.length >= 200) {
        alert("Pendaftaran untuk tanggal ini sudah penuh. Silakan pilih tanggal lain.");
        return;
      }

      const { data, error } = await supabase.from('layanan').insert([
        {
          nama,
          nik: parseInt(nik),
          nohp: parseInt(noHp),
          jenisKelamin,
          tanggal: tanggalKunjungan,
          pemeriksaan: jenisPemeriksaan,
          noAntrian: noAntrianBaru,
        }
      ]);

      if (error) throw error;

      const phoneNumber = "6281252051628";
      const message = `Halo, saya ingin mendaftar online - umum dengan data berikut:\n\nNama: ${nama}\nNIK: ${nik}\nNo HP: ${noHp}\nJenis Kelamin: ${jenisKelamin}\nTanggal Kunjungan: ${tanggalKunjungan}\nJenis Pemeriksaan: ${jenisPemeriksaan}\n\nMohon konfirmasi. Terima kasih!`;
      const encodedMessage = encodeURIComponent(message);
      const whatsappURL = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;
      window.location.href = whatsappURL;
    } catch (error) {
      console.error("Error menyimpan data ke Supabase", error.message);
      alert("Terjadi kesalahan saat menyimpan data. Silakan coba lagi.");
    }
  };

  // 🔄 Hitung tanggal besok untuk min attribute
  const besok = new Date();
  besok.setDate(besok.getDate() + 1);
  const minTanggal = besok.toISOString().split("T")[0]; // format yyyy-mm-dd

  return (
    <div className="bg-[#FFD476] min-h-screen">
      <NavbarFitur />
      <div className="flex flex-col items-center justify-center w-full min-h-screen bg-[#FFD476] p-4">
        <div className="bg-white w-full max-w-md mt-6 p-6 rounded-lg shadow-lg">
          <h2 className="text-lg font-semibold text-center">Form Pendaftaran Online klaster2</h2>
          <form onSubmit={handleSubmit} className="mt-4 space-y-4">
            <input type="text" name="nama" value={formData.nama} onChange={handleChange} placeholder="Nama Lengkap" className="w-full p-2 border rounded-md" required />
            <div className="flex flex-col">
              <input type="text" name="nik" value={formData.nik} onChange={handleChange} placeholder="NIK (Nomor KTP/KIA)" className="w-full p-2 border rounded-md" required />
              {nikError && <span className="text-red-500 text-sm mt-1">{nikError}</span>}
            </div>
            <input type="text" name="noHp" value={formData.noHp} onChange={handleChange} placeholder="No. HP" className="w-full p-2 border rounded-md" required />
            <select name="jenisKelamin" value={formData.jenisKelamin} onChange={handleChange} className="w-full p-2 border rounded-md" required>
              <option value="">Jenis Kelamin</option>
              <option value="Laki-Laki">Laki-Laki</option>
              <option value="Perempuan">Perempuan</option>
            </select>
            <input
              type="date"
              name="tanggalKunjungan"
              value={formData.tanggalKunjungan}
              onChange={handleChange}
              className="w-full p-2 border rounded-md"
              min={minTanggal}
              required
            />
            <input type="text" name="jenisPemeriksaan" value={formData.jenisPemeriksaan} onChange={handleChange} placeholder="Jenis Pemeriksaan" className="w-full p-2 border rounded-md" required />
            <button type="submit" className="bg-green-500 text-white w-full py-2 rounded-md">Daftar Sekarang via WhatsApp</button>
          </form>
        </div>
      </div>
      <Footer />
    </div>
  );
}

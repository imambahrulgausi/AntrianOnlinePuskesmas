'use client';

import { useState } from "react";
import Footer from "../footer/page";
import NavbarFitur from "../navbarlayanan/page";
import supabase from "../../utils/supabase";

export default function PembatalanAntrian() {
  const [formData, setFormData] = useState({
    nama: '',
    nik: '',
    tanggal: '',
    keterangan: '' // Tambahan keterangan
  });

  const [isLoading, setIsLoading] = useState(false); // Untuk indikator loading

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const { nama, nik, tanggal, keterangan } = formData;

    if (!nama || !nik || !tanggal || !keterangan) {
      alert("Harap isi semua data termasuk keterangan pembatalan!");
      return;
    }

    setIsLoading(true);

    try {
      // Cek dulu apakah data antriannya ada
      const { data, error: selectError } = await supabase
        .from("layanan")
        .select("*")
        .eq("nama", nama)
        .eq("nik", nik)
        .eq("tanggal", tanggal)
        .single(); // karena kita cek satu data saja

      if (selectError || !data) {
        alert("Data antrian tidak ditemukan atau salah. Pastikan Nama, NIK, dan Tanggal sesuai.");
        setIsLoading(false);
        return;
      }

      // Kalau data ketemu, lanjut update status
      const { error: updateError } = await supabase
        .from("layanan")
        .update({ statusantrian: "dibatalkan", status_kirim: "canceled" })
        .eq("nama", nama)
        .eq("nik", nik)
        .eq("tanggal", tanggal);

      if (updateError) throw updateError;

      // Kirim notifikasi ke WhatsApp
      const phoneNumber = "6281252051628";
      const message = `Halo, saya ingin membatalkan antrian dengan data berikut:\n
- Nama: ${nama}
- NIK: ${nik}
- Tanggal: ${tanggal}
- Alasan Pembatalan: ${keterangan}

Mohon konfirmasi. Terima kasih!`;

      const encodedMessage = encodeURIComponent(message);
      const whatsappURL = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;

      window.location.href = whatsappURL;
    } catch (error) {
      alert("Terjadi kesalahan saat membatalkan antrian. Silakan coba lagi.");
      console.error("Error:", error.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-[#FFD476] min-h-screen">
      <NavbarFitur />
      <div className="container mx-auto p-6 bg-white shadow-md rounded-lg mt-6 text-center max-w-md">
        <h2 className="text-xl font-bold mb-4">Formulir Pembatalan Antrian</h2>
        <p className="text-sm mb-4">
          Form ini untuk membatalkan antrian yang sudah Anda buat.
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-left font-semibold">Nama Lengkap</label>
            <input
              type="text"
              name="nama"
              value={formData.nama}
              onChange={handleChange}
              className="w-full p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Masukkan Nama Lengkap"
              required
            />
          </div>
          <div>
            <label className="block text-left font-semibold">NIK (Nomor KTP/KIA)</label>
            <input
              type="text"
              name="nik"
              value={formData.nik}
              onChange={handleChange}
              className="w-full p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Masukkan NIK/KIA"
              required
            />
          </div>
          <div>
            <label className="block text-left font-semibold">Tanggal</label>
            <input
              type="date"
              name="tanggal"
              value={formData.tanggal}
              onChange={handleChange}
              className="w-full p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          {/* Input Keterangan */}
          <div>
            <label className="block text-left font-semibold">Keterangan Cancel</label>
            <textarea
              name="keterangan"
              value={formData.keterangan}
              onChange={handleChange}
              className="w-full p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Alasan Anda membatalkan antrian..."
              required
            />
          </div>

          <button
            type="submit"
            className="w-full bg-red-600 text-white py-2 rounded-lg hover:bg-red-700 transition"
            disabled={isLoading}
          >
            {isLoading ? "Membatalkan..." : "Konfirmasi Pembatalan via WhatsApp"}
          </button>
        </form>

        <p className="text-xs text-gray-600 mt-4">
          *Pembatalan antrian bersifat permanen dan tidak dapat dikembalikan.
        </p>
      </div>
      <Footer />
    </div>
  );
}
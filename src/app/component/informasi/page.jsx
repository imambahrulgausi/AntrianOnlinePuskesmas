'use client';

import Footer from "../footer/page";
import NavbarFitur from "../navbarlayanan/page";

export default function Informasi() {
  return (
    <div className="bg-[#FFD476] min-h-screen">
      <NavbarFitur/>  
      <div className="container mx-auto p-6 bg-white shadow-md rounded-lg mt-6 text-center">
        <h2 className="text-2xl font-bold mb-4">Informasi</h2>
        <div className="border p-4 rounded-lg bg-gray-100 text-left max-w-3xl mx-auto">
          <h3 className="text-lg font-semibold text-center mb-3">
            Ketentuan Umum Pendaftaran Online Puskesmas Kabat
          </h3>
          <ol className="list-decimal list-inside space-y-3">
            <li>
              <strong>Syarat Pendaftaran:</strong>
              <ul className="list-disc list-inside ml-4">
                <li>Pasien wajib memiliki identitas diri yang sah (KTP/KIA).</li>
                <li>Pendaftaran online hanya berlaku untuk kunjungan rawat jalan.</li>
              </ul>
            </li>
            <li>
              <strong>Waktu Pendaftaran:</strong>
              <ul className="list-disc list-inside ml-4">
                <li>Pendaftaran online dibuka setiap hari mulai pukul 07.00 hingga 12.00 WIB pada hari kunjungan.</li>
                <li>Proses pendaftaran pasien online dilakukan H-1 sebelum tanggal kunjungan.</li>
              </ul>
            </li>
            <li>
              <strong>Proses Pendaftaran:</strong>
              <ul className="list-disc list-inside ml-4">
                <li>Pasien mengisi data diri dengan lengkap dan benar sesuai identitas yang berlaku.</li>
                <li>Pemilihan Layanan dan jadwal kunjungan sesuai dengan ketersediaan yang tertera pada sistem.</li>
              </ul>
            </li>
            <li>
              <strong>Kedatangan dan Verifikasi:</strong>
              <ul className="list-disc list-inside ml-4">
                <li>Pasien yang telah mendaftar online wajib datang 20 menit sebelum jam pelayanan dimulai.</li>
                <li>Lakukan verifikasi ulang di loket pendaftaran dengan menunjukkan bukti pendaftaran online dari sistem.</li>
              </ul>
            </li>
            <li>
              <strong>Pembatalan dan Perubahan Jadwal:</strong>
              <ul className="list-disc list-inside ml-4">
                <li>Pembatalan atau perubahan jadwal kunjungan dapat dilakukan paling lambat 1 jam sebelum jadwal kunjungan yang telah dipilih.</li>
              </ul>
            </li>
            <li>
              <strong>Layanan dan Keluhan:</strong>
              <ul className="list-disc list-inside ml-4">
                <li>Apabila terjadi kendala dalam proses pendaftaran online, pasien dapat menghubungi nomor layanan informasi Puskesmas Kabat yang tercantum di website resmi.</li>
              </ul>
            </li>
          </ol>
        </div>
      </div>
      <Footer/>
    </div>
  )}
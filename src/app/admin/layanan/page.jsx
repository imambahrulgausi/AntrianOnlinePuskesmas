"use client"
import { useEffect, useState } from "react";
import supabase from "../../utils/supabase";
import NavbarAdmin from "../component/navbar";

export default function Layanan() {
  const [dataLayanan, setDataLayanan] = useState([]);
  const [sentStatus, setSentStatus] = useState({});
  const [filterTanggal, setFilterTanggal] = useState("");

  useEffect(() => {
    const fetchData = async () => {
      try {
        let query = supabase.from("layanan").select("id, nama, nik, nohp, jenisKelamin, tanggal, pemeriksaan, noAntrian, status_kirim, statusantrian");
        if (filterTanggal) query = query.eq("tanggal", filterTanggal);

        const { data, error } = await query;
        if (error) throw error;

        setDataLayanan(data || []);
      } catch (error) {
        console.error("Error fetching data:", error.message);
      }
    };

    fetchData();
  }, [filterTanggal]);

  const handleKirimAntrian = async (entry) => {
    const patientPhoneNumber = `62${entry.nohp.toString().replace(/^0/, "")}`;
    const message = `Terimakasih sudah melengkapi data diri secara online, Pasien a/n:\n\nNama : ${entry.nama}\nPemeriksaan : ${entry.pemeriksaan}\nTanggal : ${entry.tanggal}\nDengan No.Antrian : ${entry.noAntrian}\n\nMohon datang tepat waktu dan tunjukkan bukti ini kepada Loket. Terimakasih.`;

    const encodedMessage = encodeURIComponent(message);
    const whatsappURL = `https://wa.me/${patientPhoneNumber}?text=${encodedMessage}`;

    const { error } = await supabase
      .from("layanan")
      .update({ status_kirim: "submitted" })
      .eq("id", entry.id);

    if (error) {
      console.error("Gagal memperbarui status kirim:", error.message);
      return;
    }

    setSentStatus((prevStatus) => ({
      ...prevStatus,
      [entry.id]: "submitted",
    }));

    window.open(whatsappURL, "_blank");
  };

  const handleCancelAntrian = async (entry) => {
    const patientPhoneNumber = `62${entry.nohp.toString().replace(/^0/, "")}`;
    const message = `Terimakasih atas laporan cancel antrian pasien a/n:\n\nNama: ${entry.nama}\nNIK: ${entry.nik}\nTanggal: ${entry.tanggal}\nKami mengonfirmasi pembatalan antrian anda, Terimakasih :)`;

    const encodedMessage = encodeURIComponent(message);
    const whatsappURL = `https://wa.me/${patientPhoneNumber}?text=${encodedMessage}`;

    const { error } = await supabase
      .from("layanan")
      .update({ status_kirim: "cancel" })
      .eq("id", entry.id);

    if (error) {
      console.error("Gagal membatalkan antrian:", error.message);
      return;
    }

    setSentStatus((prevStatus) => ({
      ...prevStatus,
      [entry.id]: "cancel",
    }));

    window.open(whatsappURL, "_blank");
  };

  const handleDokterAbsen = async (entry) => {
    const patientPhoneNumber = `62${entry.nohp.toString().replace(/^0/, "")}`;
    const message = `Mohon maaf, pelayanan pemeriksaan untuk tanggal ${entry.tanggal} atas nama pasien:\n\nNama: ${entry.nama}\nPemeriksaan: ${entry.pemeriksaan}\n\nSaat ini tidak dapat dilakukan karena dokter tidak tersedia. Silakan lakukan pendaftaran ulang di hari berikutnya.`;

    const encodedMessage = encodeURIComponent(message);
    const whatsappURL = `https://wa.me/${patientPhoneNumber}?text=${encodedMessage}`;

    const { error } = await supabase
      .from("layanan")
      .update({ status_kirim: "dokter_absen" })
      .eq("id", entry.id);

    if (error) {
      console.error("Gagal memperbarui status dokter absen:", error.message);
      return;
    }

    setSentStatus((prevStatus) => ({
      ...prevStatus,
      [entry.id]: "dokter_absen",
    }));

    window.open(whatsappURL, "_blank");
  };

  return (
    <div className="bg-gray-100 min-h-screen">
      <NavbarAdmin />
      <div className="max-w-9xl mx-auto p-6 bg-white shadow-lg rounded-lg">
        <h2 className="text-2xl font-bold text-center text-blue-600 mb-4">Daftar Antrian Layanan</h2>
        <div className="flex justify-center gap-4 mb-4">
          <input
            type="date"
            className="border p-2 rounded"
            value={filterTanggal}
            onChange={(e) => setFilterTanggal(e.target.value)}
          />
        </div>

        <div className="overflow-y-auto max-h-96 border border-black-300 rounded-md p-2">
          <table className="w-full text-center border-collapse border border-black-400">
            <thead>
              <tr className="bg-gray-200 border border-black-400">
                <th className="p-2 border border-black-400">No</th>
                <th className="p-2 border border-black-400">Nama</th>
                <th className="p-2 border border-black-400">NIK</th>
                <th className="p-2 border border-black-400">NoHp</th>
                <th className="p-2 border border-black-400">Jenis Kelamin</th>
                <th className="p-2 border border-black-400">Tanggal</th>
                <th className="p-2 border border-black-400">Pemeriksaan</th>
                <th className="p-2 border border-black-400">No. Antrian</th>
                <th className="p-2 border border-black-400">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {dataLayanan.map((entry, index) => (
                <tr key={entry.id} className="border border-black-400">
                  <td className="p-2 border border-black-400">{index + 1}</td>
                  <td className="p-2 border border-black-400">{entry.nama}</td>
                  <td className="p-2 border border-black-400">{entry.nik}</td>
                  <td className="p-2 border border-black-400">{entry.nohp}</td>
                  <td className="p-2 border border-black-400">{entry.jenisKelamin}</td>
                  <td className="p-2 border border-black-400">{entry.tanggal}</td>
                  <td className="p-2 border border-black-400">{entry.pemeriksaan}</td>
                  <td className="p-2 border border-black-400">{entry.noAntrian}</td>
                  <td className="p-2 border border-black-400 flex flex-col items-center gap-2">
                    {/* STATUS: AKTIF */}
                    {entry.statusantrian !== "dibatalkan" && (
                      <>
                        {(entry.status_kirim === "submitted") ? (
                          <span className="text-gray-500">Submit</span>
                        ) : (entry.status_kirim === "dokter_absen") ? (
                          <span className="text-yellow-600">Dokter Absen</span>
                        ) : (
                          <>
                            <button
                              onClick={() => handleKirimAntrian(entry)}
                              className="bg-green-500 text-white px-3 py-1 rounded-md hover:bg-green-600"
                            >
                              Kirim No. Antrian
                            </button>
                            <button
                              onClick={() => handleDokterAbsen(entry)}
                              className="bg-yellow-500 text-white px-3 py-1 rounded-md hover:bg-yellow-600"
                            >
                              Dokter Absen
                            </button>
                          </>
                        )}
                      </>
                    )}

                    {/* STATUS: DIBATALKAN */}
                    {entry.statusantrian === "dibatalkan" && (
                      entry.status_kirim === "cancel" ? (
                        <span className="text-red-500">Cancel</span>
                      ) : (
                        <button
                          onClick={() => handleCancelAntrian(entry)}
                          className="bg-red-500 text-white px-3 py-1 rounded-md hover:bg-red-600"
                        >
                          Cancel Antrian
                        </button>
                      )
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
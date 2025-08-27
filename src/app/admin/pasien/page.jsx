"use client";

import { useEffect, useState } from "react";
import supabase from "../../utils/supabase";
import NavbarAdmin from "../component/navbar";
import * as XLSX from 'xlsx';

export default function Layanan() {
  const [dataLayanan, setDataLayanan] = useState([]);
  const [filteredData, setFilteredData] = useState([]);
  const [filterGender, setFilterGender] = useState("");

  useEffect(() => {
    const fetchData = async () => {
      try {
        const { data, error } = await supabase
          .from("layanan")
          .select("id, nama, nik, nohp, jenisKelamin");

        if (error) throw error;

        const uniqueData = data.reduce((acc, current) => {
          if (!acc.find(item => item.nik === current.nik)) {
            acc.push(current);
          }
          return acc;
        }, []);

        setDataLayanan(uniqueData || []);
        setFilteredData(uniqueData || []);
      } catch (error) {
        console.error("Error fetching data:", error.message);
      }
    };

    fetchData();
  }, []);

  useEffect(() => {
    if (filterGender) {
      setFilteredData(dataLayanan.filter(entry => entry.jenisKelamin === filterGender));
    } else {
      setFilteredData(dataLayanan);
    }
  }, [filterGender, dataLayanan]);

  const downloadExcel = () => {
    const dataToExport = filteredData.map((entry, index) => ({
      ID: index + 1,
      Nama: entry.nama,
      NIK: `${entry.nik}`,
      NoHp: `0${entry.nohp}`,
      "Jenis Kelamin": entry.jenisKelamin,
    }));

    const worksheet = XLSX.utils.json_to_sheet([]);

    // Tambahkan judul di baris pertama
    XLSX.utils.sheet_add_aoa(worksheet, [["Daftar Antrian Online"]], { origin: "A1" });

    // Tambahkan data dimulai dari baris ke-3
    XLSX.utils.sheet_add_json(worksheet, dataToExport, {
      origin: "A3",
      skipHeader: false,
    });

    // Gabungkan sel A1 sampai E1 supaya judul di tengah
    worksheet["!merges"] = [
      { s: { r: 0, c: 0 }, e: { r: 0, c: 4 } } // Merge A1:E1
    ];

    // Atur lebar kolom agar rapi
    worksheet["!cols"] = [
      { wch: 5 },   // ID
      { wch: 20 },  // Nama
      { wch: 20 },  // NIK
      { wch: 15 },  // NoHp
      { wch: 15 },  // Jenis Kelamin
    ];

    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Data Pasien");
    XLSX.writeFile(workbook, "Data_Pasien.xlsx");
  };

  return (
    <div className="bg-gray-100 min-h-screen">
      <NavbarAdmin />
      <div className="max-w-7xl mx-auto p-6 bg-white shadow-lg rounded-lg">
        <h2 className="text-2xl font-bold text-center text-blue-600 mb-4">Data Pasien</h2>

        <div className="flex justify-center mb-4">
          <button
            onClick={downloadExcel}
            className="bg-[#217346] text-white px-4 py-2 rounded hover:bg-[#1a5c37]"
          >
            Download Excel
          </button>
        </div>

        <div className="flex justify-center mb-4">
          <select
            value={filterGender}
            onChange={(e) => setFilterGender(e.target.value)}
            className="border p-2 rounded"
          >
            <option value="">Semua</option>
            <option value="Laki-Laki">Laki-Laki</option>
            <option value="Perempuan">Perempuan</option>
          </select>
        </div>

        <p className="text-lg font-semibold text-center mb-2 text-gray-700">Daftar Antrian Online</p>

        {filteredData.length > 0 ? (
          <div className="overflow-y-auto max-h-96 border border-gray-300 rounded-md p-2">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-200">
                  <th className="p-2 text-center border border-black-300">ID</th>
                  <th className="p-2 text-center border border-black-300">Nama</th>
                  <th className="p-2 text-center border border-black-300">NIK</th>
                  <th className="p-2 text-center border border-black-300">NoHp</th>
                  <th className="p-2 text-center border border-black-300">Jenis Kelamin</th>
                </tr>
              </thead>
              <tbody>
                {filteredData.map((entry, index) => (
                  <tr key={entry.id} className="border-t">
                    <td className="p-2 text-left border border-black-300">{index + 1}</td>
                    <td className="p-2 text-left border border-black-300">{entry.nama}</td>
                    <td className="p-2 text-left border border-black-300">{entry.nik}</td>
                    <td className="p-2 text-left border border-black-300">0{entry.nohp}</td>
                    <td className="p-2 text-left border border-black-300">{entry.jenisKelamin}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="text-center text-gray-500">Tidak ada data...</p>
        )}
      </div>
    </div>
  );
}

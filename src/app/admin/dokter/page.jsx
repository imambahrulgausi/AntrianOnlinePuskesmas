"use client";

import { useState, useEffect } from "react";
import supabase from "../../utils/supabase";
import { CldUploadWidget } from "next-cloudinary";
import NavbarAdmin from "../component/navbar";

export default function Dokter() {
  const [form, setForm] = useState({
    nama: "",
    gambar: "",
  });

  const [dokter, setDokter] = useState([]);

  useEffect(() => {
    fetchDokter();
  }, []);

  const fetchDokter = async () => {
    const { data, error } = await supabase
      .from("dokter")
      .select("*")
      .order("id", { ascending: false });
    if (error) {
      console.error("Error fetching data:", error);
    } else {
      setDokter(data);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { error } = await supabase.from("dokter").insert([
      {
        nama: form.nama,
        gambar: form.gambar,
      },
    ]);

    if (error) {
      console.error("Error inserting data:", error);
    } else {
      alert("Data berhasil disimpan!");
      setForm({ nama: "", gambar: "" });
      fetchDokter(); // refresh data
    }
  };

  
  const handleDelete = async (id) => {
    if (!confirm("Yakin ingin menghapus data ini?")) return;

    const { error } = await supabase.from("dokter").delete().eq("id", id);

    if (error) {
      console.error("Error deleting data:", error);
    } else {
      alert("Data berhasil dihapus!");
      fetchDokter();
    }
  };

  return (
    <>
      <NavbarAdmin />
      <div className="p-6 w-full max-w-6xl mx-auto">
        <h1 className="text-2xl font-bold text-center mb-6">
          Upload Nama & Foto Dokter
        </h1>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="max-w-md mx-auto space-y-4">
            <input
              type="text"
              name="nama"
              placeholder="Masukkan Nama Dokter"
              value={form.nama}
              onChange={handleChange}
              className="w-full p-2 border rounded"
              required
            />

            <CldUploadWidget
              uploadPreset="flzekdtw"
              onSuccess={(result) => {
                setForm({ ...form, gambar: result.info.secure_url });
              }}
            >
              {({ open }) => (
                <button
                  onClick={(e) => {
                    e.preventDefault();
                    open();
                  }}
                  className="w-full bg-indigo-600 text-white py-3 px-6 rounded-lg hover:bg-indigo-700 transition duration-200 transform hover:scale-105"
                >
                  Upload Foto
                </button>
              )}
            </CldUploadWidget>

            {form.gambar && (
              <div className="text-center">
                <p className="text-lg font-medium text-gray-800">Preview Gambar:</p>
                <img
                  src={form.gambar}
                  alt="Preview"
                  className="mx-auto mt-4 rounded-lg shadow object-cover object-top"
                  style={{ width: "200px", aspectRatio: "3 / 4" }}
                />
              </div>
            )}

            <button
              type="submit"
              className="w-full bg-blue-500 text-white py-2 rounded hover:bg-blue-600"
            >
              Simpan
            </button>
          </div>
        </form>

        
        <div className="mt-10">
          <h2 className="text-xl font-semibold mb-4 text-center">Data Dokter Tersimpan</h2>
          <div className="flex flex-wrap gap-4 justify-center">
            {dokter.map((item) => (
              <div
                key={item.id}
                className="w-40 border rounded-lg shadow p-2 text-center bg-white relative"
              >
                <img
                  src={item.gambar}
                  alt={item.nama}
                  className="mx-auto object-cover object-top rounded"
                  style={{ width: "100%", aspectRatio: "3 / 4" }}
                />
                <p className="mt-2 font-medium text-sm">{item.nama}</p>

                
                <button
                  onClick={() => handleDelete(item.id)}
                  className="absolute top-2 right-2 bg-red-600 text-white rounded-full w-6 h-6 flex items-center justify-center hover:bg-red-700 transition"
                  title="Hapus"
                >
                  &times;
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
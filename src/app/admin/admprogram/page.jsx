"use client";

import { useState, useEffect } from "react";
import supabase from "../../utils/supabase";
import { CldUploadWidget } from "next-cloudinary";
import NavbarAdmin from "../component/navbar";

export default function Admprogram() {
  const [form, setForm] = useState({
    judul: "",
    gambar: "",
  });

  const [program, setProgram] = useState([]);

  useEffect(() => {
    fetchProgram();
  }, []);

  const fetchProgram = async () => {
    const { data, error } = await supabase
      .from("program")
      .select("*")
      .order("id", { ascending: false });
    if (error) {
      console.error("Error fetching data:", error);
    } else {
      setProgram(data);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { error } = await supabase.from("program").insert([
      {
        judul: form.judul,
        gambar: form.gambar,
      },
    ]);

    if (error) {
      console.error("Error inserting data:", error);
    } else {
      alert("Data berhasil disimpan!");
      setForm({ judul: "", gambar: "" });
      fetchProgram();
    }
  };

  
  const handleDelete = async (id) => {
    const { error } = await supabase.from("program").delete().eq("id", id);
    if (error) {
      console.error("Error deleting data:", error);
      alert("Gagal menghapus data!");
    } else {
      alert("Data berhasil dihapus!");
      fetchProgram(); 
    }
  };

  return (
    <>
      <NavbarAdmin />
      <div className="p-6 w-full max-w-6xl mx-auto">
        <h1 className="text-2xl font-bold text-center mb-6">Upload Program</h1>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="max-w-md mx-auto space-y-4">
            <input
              type="text"
              name="judul"
              placeholder="Masukkan Judul Program"
              value={form.judul}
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
                  className="mx-auto mt-4 rounded-lg shadow object-cover object-center"
                  style={{ width: "300px", aspectRatio: "4 / 3" }}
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
          <h2 className="text-xl font-semibold mb-4 text-center">Program Tersimpan</h2>
          <div className="flex flex-wrap gap-4 justify-center">
            {program.map((item) => (
              <div
                key={item.id}
                className="w-60 border rounded-lg shadow p-2 text-center bg-white"
              >
                <img
                  src={item.gambar}
                  alt={item.judul}
                  className="mx-auto object-cover object-center rounded"
                  style={{ width: "100%", aspectRatio: "4 / 3" }}
                />
                <p className="mt-2 font-medium text-sm">{item.judul}</p>
                <button
                  onClick={() => handleDelete(item.id)}
                  className="mt-2 w-full bg-red-600 text-white py-1 rounded hover:bg-red-700 transition"
                >
                  Hapus
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
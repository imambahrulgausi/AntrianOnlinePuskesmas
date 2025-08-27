"use client";

import { useState, useEffect } from "react";
import supabase from "../../utils/supabase";
import { CldUploadWidget } from "next-cloudinary";
import NavbarAdmin from "../component/navbar";

export default function AdminPage() {
  const [form, setForm] = useState({
    title: "",
    slug: "",
    date: "",
    description: "",
    image: "",
  });
  const [kegiatan, setKegiatan] = useState([]);

  useEffect(() => {
    fetchKegiatan();
  }, []);

  const fetchKegiatan = async () => {
    const { data, error } = await supabase.from("kegiatan").select("*");
    if (error) {
      console.error("Error fetching data:", error);
    } else {
      setKegiatan(data);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleUpload = (result) => {
    if (result.event === "success") {
      setForm({ ...form, image: result.info.secure_url });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { data, error } = await supabase.from("kegiatan").insert([
      {
        judul: form.title,
        slug: form.slug,
        tanggal: form.date,
        deskripsi: form.description,
        gambar: form.image,
      },
    ]);

    if (error) {
      console.error("Error inserting data:", error);
    } else {
      alert("Data successfully saved!");
      setForm({ title: "", slug: "", date: "", description: "", image: "" });
      fetchKegiatan();
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return "";
    const options = { day: "numeric", month: "long", year: "numeric" };
    return new Date(dateString).toLocaleDateString("id-ID", options);
  };

  return (
    <>
      <NavbarAdmin />
      <div className="p-6 max-w-lg mx-auto">
        <h1 className="text-2xl text-center font-bold mb-4">Upload Kegiatan</h1>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input type="text" name="title" placeholder="Judul" value={form.title} onChange={handleChange} className="w-full p-2 border rounded" required />
          <input type="text" name="slug" placeholder="Slug" value={form.slug} onChange={handleChange} className="w-full p-2 border rounded" required />
          <input type="date" name="date" value={form.date} onChange={handleChange} className="w-full p-2 border rounded" required />
          <p className="text-sm text-gray-600">Tanggal: {formatDate(form.date)}</p>
          <textarea name="description" placeholder="Deskripsi" value={form.description} onChange={handleChange} className="w-full p-2 border rounded" required />
          
          <CldUploadWidget
            uploadPreset="flzekdtw"
            onSuccess={(result) => {
              setForm({ ...form, image: result.info.secure_url });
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

          {form.image && (
            <div className="mb-6 text-center">
              <p className="text-lg font-medium text-gray-800">Preview Gambar:</p>
              <img
                src={form.image}
                alt="Preview"
                className="mx-auto mt-4 max-w-full h-auto rounded-lg shadow-lg"
                style={{ maxWidth: "400px" }}
              />
            </div>
          )}

          <button type="submit" className="w-full bg-blue-500 text-white py-2 rounded">Simpan</button>
        </form>
      </div>
    </>
  );
}

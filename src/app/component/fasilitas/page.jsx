'use client';

import { useEffect, useState } from "react";
import Navbar from "../../component/navbar/page";
import Footer from "../footer/page";
import supabase from "../../utils/supabase";

export default function Fasilitas() {
  const [fasilitas, setFasilitas] = useState([]);

  useEffect(() => {
    fetchFasilitas();
  }, []);

  const fetchFasilitas = async () => {
    const { data, error } = await supabase
      .from("fasilitas")
      .select("*")
      .order("id", { ascending: true });

    if (error) {
      console.error("Gagal mengambil data fasilitas:", error);
    } else {
      setFasilitas(data);
    }
  };

  return (
    <div className="bg-[#FFD476]">
      <Navbar />
      <div className="container mx-auto p-6 bg-white shadow-md rounded-lg mt-6 text-center">
        <h2 className="text-2xl font-bold mb-4">Fasilitas</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {fasilitas.map((item, index) => (
            <div
              key={index}
              className="border rounded-lg shadow-md bg-white cursor-pointer hover:bg-gray-100 transition p-2">
              <img
                src={item.gambar}
                alt={item.nama}
                className="rounded-md w-full h-40 object-cover"
              />
              <p className="text-lg font-semibold flex-grow text-center">{item.nama}</p>
            </div>
          ))}
        </div>
      </div>
      <Footer />
    </div>
  );
}
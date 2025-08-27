"use client";

import { useEffect, useState } from "react";
import supabase from "../../utils/supabase";

export default function Timdokter() {
  const [dokter, setDokter] = useState([]);

  useEffect(() => {
    const fetchDokter = async () => {
      const { data, error } = await supabase
        .from("dokter")
        .select("*")
        .order("id", { ascending: true });

      if (error) {
        console.error("Gagal ambil data dokter:", error);
      } else {
        setDokter(data);
      }
    };

    fetchDokter();
  }, []);

  return (
    <div className="flex justify-center mt-6 px-4">
      <div className="bg-white rounded-[10px] shadow-lg p-6 w-[95%] max-w-6xl flex items-center gap-8">
      <section className="mx-auto mt-8 p-4 rounded-lg w-[90%] max-w-6xl">
        <h2 className="text-3xl font-bold text-center mb-6">Tim Dokter</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 text-center">
          {dokter.map((item) => (
            <div key={item.id}>
              <div className="w-40 h-40 rounded-full mx-auto overflow-hidden relative">
                <img 
                  src={item.gambar}
                  alt={item.nama}
                  className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-auto min-h-full object-cover object-top"
                  style={{ aspectRatio: "3 / 4" }}
                />
              </div>
              <p className="mt-4 text-lg font-semibold">{item.nama}</p>
            </div>
          ))}
        </div>
      </section>
      </div>
    </div>
  );
}
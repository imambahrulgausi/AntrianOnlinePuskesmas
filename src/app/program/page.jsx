'use client';

import { useEffect, useState } from "react";
import Link from "next/link";
import Footer from "../component/footer/page";
import NavbarFitur from "../component/navbarlayanan/page";
import supabase from "../utils/supabase";

export default function Program() {
  const [programs, setPrograms] = useState([]);

  useEffect(() => {
    fetchPrograms();
  }, []);

  const fetchPrograms = async () => {
    const { data, error } = await supabase.from("kegiatan").select("*");
    if (error) {
      console.error("Error fetching data:", error);
    } else {
      setPrograms(data);
    }
  };

  return (
    <div className="bg-[#FFD476] min-h-screen">
      <NavbarFitur />
      <div className="container mx-auto p-6 rounded-lg mt-6">
        <h2 className="text-2xl font-bold text-center mb-6">Kegiatan Puskesmas</h2>
        <div className="flex flex-col space-y-6">
          {programs.map((program) => (
            <div key={program.id} className="flex gap-4 p-4 rounded-lg">
              <img
                src={program.gambar}
                alt={program.judul}
                className="w-40 h-24 object-cover rounded-md"
              />
              <div>
                {/* Pastikan slug ada sebelum menggunakannya */}
                {program.slug ? (
                  <Link href={`/program/${program.slug}`}>
                    <h3 className="text-lg font-bold text-blue-700 cursor-pointer hover:underline">
                      {program.judul}
                    </h3>
                  </Link>
                ) : (
                  <h3 className="text-lg font-bold text-gray-700">{program.judul}</h3>
                )}
                <p className="text-sm text-gray-600">{program.tanggal}</p>
                <p className="text-gray-700">
                  {program.deskripsi.length > 150
                    ? `${program.deskripsi.substring(0, 150)}...`
                    : program.deskripsi}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
      <Footer />
    </div>
  );
}

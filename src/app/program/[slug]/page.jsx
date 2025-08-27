'use client';

import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import supabase from "../../utils/supabase";
import Footer from "../../component/footer/page";
import NavbarFitur from "../../component/navbarlayanan/page";

const formatDate = (dateString) => {
  if (!dateString) return "";
  const options = { day: "numeric", month: "long", year: "numeric" };
  return new Date(dateString).toLocaleDateString("id-ID", options);
};

export default function ProgramDetail() {
  const params = useParams();
  const { slug } = params || {};
  const [program, setProgram] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProgram = async () => {
      if (!slug) return;
      const { data, error } = await supabase
        .from("kegiatan")
        .select("judul, tanggal, gambar, deskripsi") // Pastikan kolom sesuai dengan database
        .eq("slug", slug)
        .single();

      if (error) {
        console.error("Error fetching data:", error);
      } else {
        setProgram(data);
      }
      setLoading(false);
    };

    fetchProgram();
  }, [slug]);

  if (loading) {
    return <div className="text-center text-blue-600">Memuat...</div>;
  }

  if (!program) {
    return <div className="text-center text-red-600">Program tidak ditemukan</div>;
  }

  return (
    <div className="bg-[#FFD476] min-h-screen">
      <NavbarFitur />
      <div className="container mx-auto p-6 rounded-lg mt-6">
        <h2 className="text-2xl font-bold text-center mb-6">{program.judul}</h2>
        <div className="flex flex-col items-center space-y-4">
          <img src={program.gambar} alt={program.judul} className="w-96 h-56 object-cover rounded-md" />
          <p className="text-sm text-gray-600">{formatDate(program.tanggal)}</p>
          <p className="text-gray-700 text-center text-justify px-4">{program.deskripsi}</p>
        </div>
      </div>
      <Footer />
    </div>
  );
}

'use client';

import { useState, useEffect, useRef } from "react";
import supabase from "../../utils/supabase";

export default function ProgramHome() {
  const [program, setProgram] = useState([]);
  const containerRef = useRef(null);

  const cardWidth = 300;
  const cardGap = 50;
  const totalCardWidth = cardWidth + cardGap;

  const duplicatedPrograms = [...program, ...program];

  useEffect(() => {
    fetchProgram();
  }, []);

  useEffect(() => {
    if (program.length === 0 || !containerRef.current) return;

    const container = containerRef.current;
    let index = 0;
    const maxIndex = program.length;

    // Reset posisi awal tanpa animasi
    container.style.transition = "none";
    container.style.transform = `translateX(0px)`;

    const slide = () => {
      index++;
      container.style.transition = "transform 0.5s ease-in-out";
      container.style.transform = `translateX(-${index * totalCardWidth}px)`;

      if (index === maxIndex) {
        setTimeout(() => {
          container.style.transition = "none";
          container.style.transform = `translateX(0px)`;
          index = 0;
        }, 500);
      }
    };

    const interval = setInterval(slide, 2000);

    return () => clearInterval(interval);
  }, [program]);

  const fetchProgram = async () => {
    const { data, error } = await supabase
      .from("program")
      .select("*")
      .order("id", { ascending: false });

    if (error) {
      console.error("Error fetching program:", error);
    } else {
      setProgram(data);
    }
  };

  return (
    <div className="bg-[rgba(255,255,255,0.3)] p-4 w-full box-border flex justify-center mt-6 px-4">
      <section className="container mx-auto mt-8 p-6 rounded-lg">
        <h2 className="text-xl font-bold text-center mb-6">Program Unggulan</h2>

        <div className="relative overflow-hidden w-full h-[250px]">
          <div
            ref={containerRef}
            className="flex gap-[50px]"
            style={{
              width: `${duplicatedPrograms.length * totalCardWidth}px`,
            }}
          >
            {duplicatedPrograms.map((item, index) => (
              <div
                key={index}
                className="w-[300px] bg-gray-100 p-4 rounded-lg shadow-md text-center flex-shrink-0"
              >
                <img
                  src={item.gambar}
                  alt={item.judul}
                  className="w-full h-[180px] rounded-lg object-cover"
                />
                <p className="mt-4 font-semibold">{item.judul}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
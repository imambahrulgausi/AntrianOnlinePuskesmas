"use client";

import { useEffect, useState, useRef } from "react";
import supabase from "../../utils/supabase";

export default function Banner() {
  const [banners, setBanners] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const intervalRef = useRef(null);
  const containerRef = useRef(null);

  useEffect(() => {
    fetchBanners();
  }, []);

  const fetchBanners = async () => {
    const { data, error } = await supabase
      .from("konten")
      .select("gambar")
      .order("id", { ascending: true });

    if (error) {
      console.error("Error fetching banners:", error);
    } else if (data && data.length > 0) {
      setBanners(data.map((item) => item.gambar));
    }
  };

  useEffect(() => {
    if (banners.length === 0) return;

    intervalRef.current = setInterval(() => {
      setCurrentIndex((prevIndex) =>
        prevIndex === banners.length - 1 ? 0 : prevIndex + 1
      );
    }, 5000);

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [banners]);

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev === 0 ? banners.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev === banners.length - 1 ? 0 : prev + 1));
  };

  if (banners.length === 0) {
    return <p className="text-center py-10">Loading banner...</p>;
  }

  return (
    <div className="relative w-full max-w-7xl mx-auto overflow-hidden">
      {/* Slide wrapper */}
      <div
        ref={containerRef}
        className="flex transition-transform duration-700 ease-in-out"
        style={{
          width: `${banners.length * 100}%`,
          transform: `translateX(-${currentIndex * (100 / banners.length)}%)`,
        }}
      >
        {banners.map((banner, index) => (
          <div
            key={index}
            className="w-full flex-shrink-0"
            style={{ width: `${100 / banners.length}%` }}
          >
            <img
              src={banner}
              alt={`banner-${index + 1}`}
              className="w-full h-auto rounded-lg object-cover object-center"
              style={{ aspectRatio: "16 / 9" }}
            />
          </div>
        ))}
      </div>

      {/* Dot Indicators */}
      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-2">
        {banners.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentIndex(index)}
            className={`w-3 h-3 rounded-full ${
              index === currentIndex ? "bg-white" : "bg-white/50"
            } transition-all`}
          />
        ))}
      </div>

      {/* Custom Prev Button */}
      <button
        onClick={prevSlide}
        className="absolute top-1/2 left-4 transform -translate-y-1/2"
        aria-label="Previous Slide"
      >
        <img
          src="https://i.pinimg.com/736x/72/13/29/7213293c98fe4c3a76ac07c36540551e.jpg"
          alt="Previous"
          className="w-10 h-10 object-contain rounded-full shadow-lg hover:scale-110 transition-transform"
        />
      </button>

      {/* Custom Next Button */}
      <button
        onClick={nextSlide}
        className="absolute top-1/2 right-4 transform -translate-y-1/2"
        aria-label="Next Slide"
      >
        <img
          src="https://i.pinimg.com/736x/9a/44/91/9a4491d54d8dac4d9c1fffd5955dc9c9.jpg"
          alt="Next"
          className="w-10 h-10 object-contain rounded-full shadow-lg hover:scale-110 transition-transform"
        />
      </button>
    </div>
  );
}

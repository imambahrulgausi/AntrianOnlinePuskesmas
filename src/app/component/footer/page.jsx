'use client';

export default function Footer() {
  return (
    <div className="flex flex-col">
      <footer className="bg-white text-black text-center md:text-center p-6 mt-6">
        <p className="text-xl font-bold font-[Kreon]">UPTD PUSKESMAS KABAT</p>
        <p className="flex items-center justify-center md:text-center gap-2 mt-2">
          <img
            src="https://res.cloudinary.com/dvafjsboi/image/upload/v1741587904/lokasi-removebg-preview_urijxx.png"
            alt="Lokasi Icon"
            className="w-10 h-10 md:w-12 md:h-12"
          />
          Jl. Raya, Karangrejo, Kabat, Kec. Kabat, Kabupaten Banyuwangi, Jawa Timur
        </p>
        <div className="flex flex-col md:flex-row items-center md:text-center justify-center gap-4 mt-4">
          <a href="mailto:pkm.kabat@gmail.com" className="flex items-center gap-2 underline">
            <img
              src="https://res.cloudinary.com/dvafjsboi/image/upload/v1741587904/gmail-removebg-preview_mtbnft.png"
              alt="Email Icon"
              className="w-8 h-8 md:w-10 md:h-10"
            />
            pkm.kabat@gmail.com
          </a>
          <span className="hidden md:block">|</span>
          <a href="tel:0333631967" className="flex items-center gap-2 underline">
            <img
              src="https://res.cloudinary.com/dvafjsboi/image/upload/v1741587941/telepon-removebg-preview_ldcjzr.png"
              alt="Telepon Icon"
              className="w-8 h-8 md:w-10 md:h-10"
            />
            +6285236093339
          </a>
        </div>
      </footer>
    </div>
  );
}

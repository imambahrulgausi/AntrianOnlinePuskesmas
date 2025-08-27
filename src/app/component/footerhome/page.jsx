'use client';

export default function Footerhome() {
  return (
    <div className="flex flex-col">
      <section className="w-[90%] md:w-[95%] max-w-6xl mx-auto mt-8 p-6 bg-white shadow-md rounded-lg">
        <h2 className="text-xl font-bold text-center mb-4">Lokasi Puskesmas</h2>
        <iframe
          src="https://maps.google.com/maps?q=Puskesmas%20Kabat&t=&z=13&ie=UTF8&iwloc=&output=embed"
          width="100%"
          height="300"
          className="rounded-lg"
          allowFullScreen
          loading="lazy"
        ></iframe>
        <footer className="bg-white text-black text-center md:text-center mt-6">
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
      </section>
    </div>
  );
}

'use client';

import Link from "next/link";
import Navbar from "../navbar/page";
import Footer from "../footer/page";

export default function JadwalLayanan() {
    const layanan = [
        { name: 'Klaster 2', icon: 'https://res.cloudinary.com/dvafjsboi/image/upload/v1747474376/ibu_dan_anak_ovrvzt.jpg ', slug: '/menulayanan/pemeriksaanUmum' },
        { name: 'Klaster 3', icon: 'https://res.cloudinary.com/dvafjsboi/image/upload/v1741834650/dokter_e4jsrp.png', slug: '/menulayanan/pelayananKIA' },
        { name: 'Klaster 4', icon: 'https://res.cloudinary.com/dvafjsboi/image/upload/v1747475884/ChatGPT_Image_17_Mei_2025_16.57.23_lrvxao.png', slug: '/menulayanan/pelayananGigi' },
        { name: 'Lintas Klaster', icon: 'https://res.cloudinary.com/dvafjsboi/image/upload/v1741835873/Customer_Service_Icon_In_Line_Art_-removebg-preview_xykwnf.png', slug: '/menulayanan/konsultasi' },
        { name: 'Kontak Darurat', icon: 'https://res.cloudinary.com/dvafjsboi/image/upload/v1741835763/ambulance-removebg-preview_maromc.png', slug: '/menulayanan/layananDarurat' },
    ];

    return (
        <div className="bg-[#FFD476] min-h-screen">
            <Navbar />
            <div className="container mx-auto p-6 bg-white shadow-md rounded-lg mt-6 text-center">
                <h2 className="text-2xl font-bold mb-4">Menu Layanan</h2>
                <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-6">
                    {layanan.map((item, index) => (
                        <Link key={index} href={item.slug}>
                            <div className="flex items-center gap-4 p-4 border rounded-lg shadow-md bg-white cursor-pointer hover:bg-gray-100 transition">
                                <img src={item.icon} alt={item.name} className="w-12 h-12 object-contain" />
                                <div className="flex-grow text-center">
                                    <p className="text-lg font-semibold">{item.name}</p>
                                    {item.name === 'Klaster 2' && (
                                        <span className="block text-sm font-normal text-gray-600">
                                            (Pelayanan Ibu dan Anak)
                                        </span>
                                    )}
                                    {item.name === 'Klaster 3' && (
                                        <span className="block text-sm font-normal text-gray-600">
                                            (Pelayanan Kesehatan Usia Dewasa dan Lansia)
                                        </span>
                                    )}
                                    {item.name === 'Klaster 4' && (
                                        <span className="block text-sm font-normal text-gray-600">
                                            (Pelayanan Penanggulangan Penyakit Menular)
                                        </span>
                                    )}
                                    {item.name === 'Lintas Klaster' && (
                                        <span className="block text-sm font-normal text-gray-600">
                                            (Pelayanan Gawat Darurat, Farmasi dan Laboratorium)
                                        </span>
                                    )}
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
            <Footer />
        </div>
    );
}
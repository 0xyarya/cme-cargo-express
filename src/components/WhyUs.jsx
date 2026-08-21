export default function WhyUs() {
    const points = [
        {
        title: "Pengiriman Cargo Udara Cepat",
        desc: "Proses pengiriman cargo udara yang cepat dan efisien untuk memastikan barang sampai tepat waktu.",
        },
        {
        title: "Jangkauan Seluruh Indonesia",
        desc: "Melayani pengiriman cargo udara ke berbagai kota besar di Indonesia melalui Bandara Soekarno-Hatta.",
        },
        {
        title: "Tracking Pengiriman Real-Time",
        desc: "Pantau status pengiriman barang Anda secara real-time dengan sistem tracking yang transparan.",
        },
        {
        title: "Customer Service Responsif",
        desc: "Tim customer service kami siap membantu kebutuhan pengiriman cargo Anda dengan cepat dan profesional.",
        },
    ];

    return (
        <section
        className="bg-primary text-white py-24 relative"
        style={{
            backgroundImage: 'url(/images/262836_00_2x.webp)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
        }}
        >
            {/* SEO image */}
            <img
                src="/images/262836_00_2x.webp"
                alt="Keunggulan layanan cargo udara CME Cargo Express"
                className="hidden"
            />

            <div className="absolute inset-0 bg-black opacity-50"></div>

            <div className="max-w-7xl mx-auto px-6 text-center relative z-10">
                <h2 className="text-3xl font-bold mb-4">
                Kenapa Memilih CME Cargo Express?
                </h2>

                <p className="max-w-3xl mx-auto mb-12 text-gray-100">
                CME Cargo Express adalah jasa cargo udara terpercaya yang mengutamakan
                kecepatan, keamanan, dan layanan profesional untuk pengiriman barang
                ke seluruh Indonesia.
                </p>

                <div className="grid md:grid-cols-4 gap-6 text-black">
                {points.map((p, i) => (
                    <div
                    key={i}
                    className="bg-white p-6 rounded-xl shadow hover:shadow-lg hover:scale-105 transition-all duration-300"
                    >
                    <h3 className="font-bold text-lg mb-2">{p.title}</h3>
                    <p className="text-sm text-gray-600">{p.desc}</p>
                    </div>
                ))}
                </div>
            </div>
        </section>
    );
}

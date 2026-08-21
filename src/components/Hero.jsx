export default function Hero() {

    return (
        <section className="pt-44 bg-gradient-to-r from-blue-600 to-blue-800 text-white" 
            style={{
                        backgroundImage: 'url(/images/air-cargo-2_1024x576.avif)',
                        backgroundSize: 'cover', 
                        backgroundPosition: 'center',
                        backgroundRepeat: 'no-repeat',
                        zIndex: '0',
                        position: 'relative',
                    }}
            >
            
            <img
                src="/images/air-cargo-2_1024x576.avif"
                alt="Jasa cargo udara CME Cargo Express"
                className="hidden"
            />

            <div className="absolute inset-0 bg-black opacity-60 z-0"></div>
            <div className="max-w-7xl mx-auto px-6 py-16 grid md:grid-cols-2 gap-10 items-center z-10 relative">
                <div>
                    <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
                        Cargo Bandara – Pengiriman Cargo Via Udara Cepat & Aman
                    </h1>
                    <h2 className="mb-2 text-lg text-blue-100">
                        Pengiriman Cargo dengan Harga Termurah
                    </h2>

                    <p className="text-2xl text-blue-100 mb-4 font-semibold">
                        Pengiriman Cargo via Bandara Soekarno-Hatta
                    </p>
                    {/* <p className="mb-8 text-lg text-blue-100">
                        Solusi pengiriman udara terpercaya untuk dokumen, paket,
                        dan cargo besar dengan jangkauan nasional.
                    </p> */}
                    <p className="mb-8 text-lg text-blue-100">
                        CME Cargo Express melayani cargo bandara dengan pengiriman cargo via udara
                        cepat dan harga termurah. Cocok untuk dokumen, barang industri,
                        elektronik, hingga kebutuhan medis.
                    </p>

                    <div className="flex gap-4 pb-10">
                        {/* <a className="bg-accent px-6 py-3 rounded-lg font-semibold">
                        Cek Ongkir
                        </a> */}
                        <a 
                            href="https://wa.me/6285888268993?text=Halo%20CME%20Cargo%20Express,%20saya%20ingin%20konsultasi%20pengiriman%20cargo%20udara"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="border border-primary bg-primary px-6 py-3 rounded-lg hover:bg-white hover:text-blue-800 font-semibold transition cursor-pointer">
                            Konsultasi Gratis
                        </a>
                    </div>
                </div>
                <img
                    src="/images/Momentum-Warehousing-3PL-FBA-Prep-12-1024x576.webp"
                    alt="Layanan cargo udara dan warehousing CME Cargo Express"
                    className="rounded-xl shadow-lg"
                />
            </div>

        </section>
    );
}

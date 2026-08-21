export default function Coverage() {
    
    return (
        <section
        className="bg-primary text-white py-24 relative"
        style={{
            backgroundImage: 'url(/images/air-cargo-2_1024x576.avif)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
        }}
        >
        {/* SEO image */}
        <img
            src="/images/air-cargo-2_1024x576.avif"
            alt="Jangkauan pengiriman cargo udara CME Cargo Express ke seluruh Indonesia"
            className="hidden"
        />

        <div className="absolute inset-0 bg-black opacity-50"></div>

        <div className="max-w-7xl mx-auto px-6 text-center relative z-10">
            <h2 className="text-3xl font-bold mb-4">
            Jangkauan Pengiriman Cargo Udara Seluruh Indonesia
            </h2>

            <p className="text-gray-100 text-lg max-w-4xl mx-auto">
            CME Cargo Express melayani jasa cargo udara dari Jakarta melalui
            Bandara Soekarno-Hatta ke berbagai kota besar di Indonesia seperti
            Surabaya, Bandung, Medan, Makassar, Balikpapan, Denpasar, dan
            kota-kota lainnya dengan pengiriman cepat dan aman.
            </p>
        </div>
        </section>
    );
}

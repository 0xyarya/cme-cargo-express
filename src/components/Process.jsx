export default function Process() {
  const steps = [
    {
      title: "Booking Pengiriman Cargo",
      desc: "Hubungi tim CME Cargo Express untuk melakukan booking pengiriman cargo udara sesuai kebutuhan Anda.",
    },
    {
      title: "Pickup atau Drop Barang",
      desc: "Barang dapat dijemput oleh tim kami atau diantar langsung ke titik pengumpulan yang telah ditentukan.",
    },
    {
      title: "Proses & Penerbangan",
      desc: "Barang diproses dengan standar keamanan tinggi dan dikirim melalui penerbangan cargo menuju kota tujuan.",
    },
    {
      title: "Barang Tiba di Tujuan",
      desc: "Cargo tiba di kota tujuan dengan aman dan siap diterima sesuai estimasi waktu pengiriman.",
    },
  ];

  return (
    <section className="py-20 bg-gray-100">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <h2 className="text-4xl font-extrabold mb-4 text-primary">
          Alur Pengiriman Cargo Udara
        </h2>

        <p className="max-w-3xl mx-auto mb-12 text-gray-600">
          CME Cargo Express menyediakan proses pengiriman cargo udara yang
          mudah, cepat, dan transparan untuk memastikan barang Anda sampai
          ke tujuan dengan aman.
        </p>

        <div className="grid md:grid-cols-4 gap-10">
          {steps.map((s, i) => (
            <div
              key={i}
              className="border border-gray-300 rounded-xl shadow-lg p-8 transition-transform hover:scale-105 bg-white"
            >
              <span className="text-primary font-bold text-4xl">
                {i + 1}
              </span>

              <h3 className="mt-4 font-semibold text-lg text-gray-800">
                {s.title}
              </h3>

              <p className="mt-2 text-sm text-gray-600">
                {s.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

import doc from "../../public/images/services/doc.jpg";
import elektronik from "../../public/images/services/elektronik.jpg";
import industri from "../../public/images/services/industri.webp";
import sukucadang from "../../public/images/services/sukucadang.avif";
import pertanian from "../../public/images/services/pertanian.jpg";
import medis from "../../public/images/services/medis.jpg";

const services = [
  {
    title: "Dokumen & Paket Kecil",
    body: "Pengiriman dokumen penting dan paket kecil melalui jasa cargo udara cepat dan aman ke seluruh Indonesia.",
    image: doc,
  },
  {
    title: "Pengiriman Barang Elektronik",
    body: "Untuk barang elektronik dengan penanganan khusus",
    image: elektronik,
  },
  {
    title: "Pengiriman Kebutuhan Industri",
    body: "Solusi pengiriman udara seperti suku cadang dan peralatan produksi.",
    image: industri,
  },
  {
    title: "Pengiriman Suku Cadang Mesin",
    body: "Layanan pengiriman cepat untuk suku cadang mesin dan peralatan berat.",
    image: sukucadang,
  },
  {
    title: "Pengiriman Produk Pertanian",
    body: "Pengiriman udara produk pertanian segar dengan kualitas terjaga.",
    image: pertanian,
  },
  {
    title: "Pengiriman Kebutuhan Medis",
    body: "Pengiriman cepat dan aman untuk obat-obatan dan alat kesehatan.",
    image: medis,
  },
];

export default function Services() {
  return (
    <section className="py-20 bg-gray-100">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <h2 className="text-3xl font-bold mb-5">Layanan Kami</h2>
        <p className="max-w-3xl mx-auto mb-10 text-gray-600">
          Layanan pengiriman cargo via udara dari bandara dengan tarif kompetitif dan jangkauan seluruh Indonesia.
        </p>

        <div className="grid md:grid-cols-3 gap-8">
          {services.map((s, i) => (
            <div key={i} 
              className="py-5 px-2 rounded-xl shadow hover:shadow-lg transition" 
              style={{
                        backgroundImage: `url(${s.image})`,
                        backgroundSize: 'cover', 
                        backgroundPosition: 'center',
                        backgroundRepeat: 'no-repeat',
                        zIndex: '0',
                        position: 'relative',
                        borderRadius: '1rem',
                    }}
              >
              <img
                src={s.image}
                alt={`Layanan ${s.title} CME Cargo Express`}
                className="hidden"
              />

              <div className="absolute inset-0 bg-black opacity-50 z-0 rounded-md "></div>
              <div className="text-white max-w-full mx-auto px-4 text-center z-10 relative rounded-xl ">
                <h3 className="font-bold text-xl">{s.title}</h3>
                <p className="mt-2 text-sm text-gray-50">{s.body}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
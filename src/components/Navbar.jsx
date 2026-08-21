export default function Navbar() {
  return (
    <nav className="bg-transparent shadow-sm fixed w-full z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        <span className="text-base md:text-2xl lg:text-2xl font-bold text-white">
          CME CARGO EXPRESS
        </span>
        <a
          href="https://wa.me/6285888268993?text=Halo%20CME%20Cargo%20Express,%20saya%20ingin%20konsultasi%20pengiriman%20cargo%20udara"
          target="_blank"
          className="bg-primary text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition text-xs md:text-base lg:text-base"
        >
          Hubungi Kami
        </a>
      </div>
    </nav>
  );
}

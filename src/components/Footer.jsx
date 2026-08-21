export default function Footer() {
  return (
    <footer className="bg-orange-200 text-slate-900 py-6 text-center">

      <div className="flex justify-center gap-12 my-10 px-10">

        <div className="w-1/3">
          <div className="mb-2 text-start font-bold">Alamat</div>
          <p className="text-justify">Gedung RA Gatrans Jl. Cengkareng Golf Club, Pajang, Benda, Kota Tangerang, Banten 15126</p>
        </div>
        <div className="w-80">
          <div className="mb-2 text-start font-bold">Kontak</div>
          <p className="text-justify">+62 85888268993</p>
        </div>
        <div className="w-80">
          <div className="mb-2 text-start font-bold">Email</div>
          <p className="text-justify">cmecargoexpress@gmail.com</p>
        </div>

      </div>
      
      <div className="pt-4">
        <p>© {new Date().getFullYear()} CME CARGO EXPRESS. All rights reserved.</p>
      </div>

    </footer>
  );
}

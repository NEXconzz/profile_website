import Image from "next/image";

export default function Home() {
  return (
    <div>
      <nav>
        <div className="mx-auto flex justify-between items-center py-5 px-4 md:px-24 bg-gray-900">
          <Image
            className="rounded-full bg-white"
            src="/gambar/Logo.Pesawat2.png"
            alt="Logo"
            width={80}
            height={80}
          />

          <div className="hidden md:flex space-x-6 font-semibold">
            <a href="#" className="text-white hover:text-blue-500 transition">Home</a>
            <a href="#" className="text-white hover:text-blue-500 transition">About</a>
            <a href="#" className="text-white hover:text-blue-500 transition">Skills</a>
            <a href="#" className="text-white hover:text-blue-500 transition">Portfolio</a>
          </div>

          <div className="md:hidden text-white text-3xl cursor-pointer">☰</div>
        </div>
      </nav>



      <section className="relative">
        <div className="mx-auto flex flex-col h-auto md:h-screen text-black relative pt-20 md:px-6">
          <div className="container mx-auto flex flex-col md:flex-row items-center md:items-start gap-8 md:gap-12">
            <div className="w-full md:w-1/2 flex justify-center">
              <Image
                className="rounded-full"
                src="/gambar/p.jpeg"
                alt="Profile Image"
                width={400}
                height={400}
              />
            </div>

            <div className="w-full md:w-1/2 mt-8 md:mt-16">
              <h4 className="text-blue-500 font-semibold text-2xl mb-6 text-center md:text-left">About Me</h4>
              <h1 className="text-2xl md:text-3xl font-bold leading-snug text-center md:text-left">
                My Real Life is Up to You? I am a
              </h1>
              <h1 className="text-2xl md:text-4xl font-bold leading-snug mb-4 text-blue-500 text-center md:text-left">
                Nuryadi Eka Haibah Z H
              </h1>
              <p className="text-gray-700 mb-6 leading-relaxed text-sm md:text-base text-center md:text-left">
                I'm a web developer and content creator. I live in Blitar, Indonesia. I spend my days with my hands in many different areas of web
                development frontend engineering.
              </p>

              <ul className="space-y-3 mb-10 text-sm md:text-base">
                <li className="flex items-center gap-2"><span className="block h-5 w-1 bg-blue-500 rounded ml-1" />Web Development</li>
                <li className="flex items-center gap-2"><span className="block h-5 w-1 bg-blue-500 rounded ml-1" />Graphic Designer</li>
                <li className="flex items-center gap-2"><span className="block h-5 w-1 bg-blue-500 rounded ml-1" />Photographer</li>
                <li className="flex items-center gap-2"><span className="block h-5 w-1 bg-blue-500 rounded ml-1" />Professional Simulation Racer</li>
              </ul>

              <div className="flex justify-center md:justify-start gap-4">
                <button className="bg-blue-500 text-white border-2 border-blue-500 px-8 py-3 rounded-lg hover:bg-transparent hover:text-blue-500 transition">
                  My Project
                </button>
                <button className="bg-transparent text-blue-500 border-2 border-blue-500 px-8 py-3 rounded-lg hover:bg-blue-500 hover:text-white transition">
                  Contact Me
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>


      <section className="text-black px-4 pb-20 md:px-6 relative">
        <div className="container mx-auto text-center mb-12 md:mb-20 relative z-10">
          <h1 className="text-2xl md:text-3xl font-bold mb-2">Skills</h1>
          <div className="flex justify-center">
            <span className="block w-12 md:w-18 h-1 bg-blue-500 mx-auto"></span>
          </div>
        </div>

        <div className="container mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 relative z-10">

          <div className="bg-blue-100 p-6 md:p-8 rounded-lg text-center shadow-sm">
            <div className="w-16 h-16 bg-blue-500 rounded-full flex items-center justify-center mx-auto mb-6">
              <Image src="/gambar/coding.png" alt="Web Dev" width={40} height={40} />
            </div>
            <h3 className="text-lg md:text-xl font-semibold mb-5">Web/App Development</h3>
            <p className="text-gray-600 leading-relaxed text-sm md:text-base">
              Membangun website modern yang cepat, responsif, dan ramah SEO menggunakan teknologi terbaru seperti Next.js dan Tailwind CSS
            </p>
          </div>

          <div className="bg-blue-100 p-6 md:p-8 rounded-lg text-center shadow-sm">
            <div className="w-16 h-16 bg-blue-500 rounded-full flex items-center justify-center mx-auto mb-6">
              <Image src="/gambar/ph_black.png" alt="Photographer" width={50} height={40} />
            </div>
            <h3 className="text-lg md:text-xl font-semibold mb-5">Photographer</h3>
            <p className="text-gray-600 leading-relaxed text-sm md:text-base">
              Menangkap keindahan alam dan objek melalui lensa kamera, menciptakan karya fotografi yang menarik dan bermakna.
            </p>
          </div>

          <div className="bg-blue-100 p-6 md:p-8 rounded-lg text-center shadow-sm">
            <div className="w-16 h-16 bg-blue-500 rounded-full flex items-center justify-center mx-auto mb-6">
              <Image src="/gambar/content-creator.png" alt="Content Creator" width={40} height={40} />
            </div>
            <h3 className="text-lg md:text-xl font-semibold mb-5">Content Creator</h3>
            <p className="text-gray-600 leading-relaxed text-sm md:text-base">
              Membuat konten menarik dan bermakna untuk berbagai platform digital, termasuk sosial media, blog, dan video.
            </p>
          </div>
        </div>
      </section>


      <section className="text-black flex items-center justify-center py-20 px-4 md:px-10">
        <div className="container mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 items-center">

          <div>
            <h4 className="text-sm text-blue-500 mb-4 uppercase tracking-wide font-bold">Code Meets Camera</h4>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Behind the Lens<br />& The Code</h2>
            <div className="w-12 h-1 bg-blue-500 mb-6"></div>
            <p className="text-gray-700 mb-6 text-sm md:text-base leading-relaxed">
              Bagi saya, menulis kode dan mengambil foto memiliki kesamaan: keduanya adalah seni menangkap detail dan menyusun komponen menjadi sebuah karya yang bermakna.
            </p>

            <div className="space-y-4 mb-8 text-sm md:text-base border-l-2 border-blue-100 pl-4">
              <p><span className="text-blue-500 font-bold mr-2">2015 - 2020:</span> Memulai perjalanan di dunia Web Dev & fotografi.</p>
              <p><span className="text-blue-500 font-bold mr-2">2022:</span> Mmembuat project website pertama & memotret foto pertama.</p>
              <p><span className="text-blue-500 font-bold mr-2">2025 - Sekarang:</span> Berfokus pada pengembangan AI, Web Engineering, dan Ide Photografi.</p>
            </div>

            <button className="bg-blue-500 text-white border-2 border-blue-500 px-8 py-3 rounded-lg hover:bg-transparent hover:text-blue-500 transition">
              Lihat Portofolio Foto
            </button>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-4">
              <div className="relative h-48 w-full rounded-lg overflow-hidden shadow-md">
                <Image src="/gambar/DSCN1119.jpg" alt="Hasil Foto 1" layout="fill" objectFit="cover" className="hover:scale-105 transition duration-300" />
              </div>
              <div className="relative h-64 w-full rounded-lg overflow-hidden shadow-md">
                <Image src="/gambar/DSCN1159.jpg" alt="Hasil Foto 2" layout="fill" objectFit="cover" className="hover:scale-105 transition duration-300" />
              </div>
            </div>
            <div className="space-y-4 pt-8">
              <div className="relative h-64 w-full rounded-lg overflow-hidden shadow-md">
                <Image src="/gambar/DSCN1225.jpg" alt="Hasil Foto 3" layout="fill" objectFit="cover" className="hover:scale-105 transition duration-300" />
              </div>
              <div className="relative h-48 w-full rounded-lg overflow-hidden shadow-md">
                <Image src="/gambar/M4.jpg" alt="Hasil Foto 4" layout="fill" objectFit="cover" className="hover:scale-105 transition duration-300" />
              </div>
            </div>
          </div>

        </div>
      </section>


      <footer className="bg-gray-900 text-white pt-16 pb-8 px-4 md:px-24 border-t border-gray-800">
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-16 mb-12">

            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <Image
                  className="rounded-full bg-white p-1"
                  src="/gambar/Logo.Pesawat2.png"
                  alt="Logo"
                  width={50}
                  height={50}
                />
                <span className="font-bold text-xl tracking-wide">Nuryadi Eka H.</span>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed">
                Menyatukan logika pemrograman dan keindahan suatu objek atau keindahan alam.
              </p>
              <div className="text-sm text-gray-400 pt-2">
                <p className="font-semibold text-white">Lokasi:</p>
                <p>Blitar, Jawa Timur, Indonesia 🇮🇩</p>
              </div>
            </div>

            <div className="space-y-4 md:pl-12">
              <h3 className="font-bold text-lg text-blue-400">Navigasi</h3>
              <ul className="space-y-2.5 text-sm text-gray-400">
                <li>
                  <a href="#" className="hover:text-blue-400 transition duration-200">Home</a>
                </li>
                <li>
                  <a href="#" className="hover:text-blue-400 transition duration-200">About Me</a>
                </li>
                <li>
                  <a href="#" className="hover:text-blue-400 transition duration-200">Services</a>
                </li>
                <li>
                  <a href="#" className="hover:text-blue-400 transition duration-200">Portfolio</a>
                </li>
              </ul>
            </div>

            <div className="space-y-4">
              <h3 className="font-bold text-lg text-blue-400">Hubungi Saya</h3>
              <p className="text-sm text-gray-400">
                Tertarik untuk berkolaborasi atau membangun proyek bersama? Yuk, mengobrol!
              </p>

              <div className="text-sm text-gray-400 pb-2">
                <p className="font-semibold text-white">Email:</p>
                <a href="mailto:nuryadi.eka312@gmail.com" className="hover:text-blue-400 transition text-blue-500">
                  nuryadi.eka312@gmail.com
                </a>
              </div>

              <div className="flex gap-4 pt-2">
                <a href="https://github.com/NEXconzz" target="_blank" rel="noopener noreferrer" className="bg-gray-800 p-2.5 rounded-full hover:bg-blue-500 transition duration-300" title="GitHub">
                  <img src="/gambar/github.png" alt="GitHub" width={20} height={20} />
                </a>
                <a href="https://Facebook.com" target="_blank" rel="noopener noreferrer" className="bg-gray-800 p-2.5 rounded-full hover:bg-blue-500 transition duration-300" title="Facebook (Web Development)">
                    <img src="/gambar/facebook.png" alt="Facebook" width={20} height={20} />
                </a>
                <a href="https://instagram.com/nuryadi_ek" target="_blank" rel="noopener noreferrer" className="bg-gray-800 p-2.5 rounded-full hover:bg-blue-500 transition duration-300" title="Instagram (Fotografi)">
                  <img src="/gambar/instagram.png" alt="Instagram" width={20} height={20} />
                </a>
              </div>
            </div>

          </div>

          {/* HAK CIPTA (COPYRIGHT) */}
          <div className="border-t border-gray-800 pt-8 text-center text-sm text-gray-500 flex flex-col sm:flex-row justify-between items-center gap-4">
            <p>© {new Date().getFullYear()} K.A. All rights reserved.</p>
            <p className="text-xs">Built by Nuryadi Eka Haibah Z. H.</p>
          </div>

        </div>
      </footer>
    </div>
  )
}
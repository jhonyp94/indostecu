import Link from "next/link";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full">
      {/* Top Black Section */}
      <div className="bg-black py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col items-center">
          <h2 className="text-white text-2xl md:text-3xl font-bold mb-8">
            Ikuti Kami
          </h2>

          {/* Social Media Icons */}
          <div className="flex gap-4 sm:gap-6 mb-10">
            {/* Facebook */}
            <a href="#" className="w-12 h-12 rounded-full border border-gray-600 flex items-center justify-center text-white hover:border-primary hover:text-primary transition-colors">
              <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 24 24" className="w-6 h-6">
                <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
              </svg>
            </a>
            
            {/* TikTok */}
            <a href="#" className="w-12 h-12 rounded-full border border-gray-600 flex items-center justify-center text-white hover:border-primary hover:text-primary transition-colors">
              <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 24 24" className="w-6 h-6">
                <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
              </svg>
            </a>
            
            {/* YouTube */}
            <a href="#" className="w-12 h-12 rounded-full border border-gray-600 flex items-center justify-center text-white hover:border-primary hover:text-primary transition-colors">
              <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 24 24" className="w-6 h-6">
                <path d="M21.582 6.186a2.66 2.66 0 0 0-1.874-1.892C17.95 3.8 12 3.8 12 3.8s-5.95 0-7.708.494a2.66 2.66 0 0 0-1.874 1.892C1.9 8.01 1.9 12 1.9 12s0 3.99.518 5.814a2.66 2.66 0 0 0 1.874 1.892C6.05 20.2 12 20.2 12 20.2s5.95 0 7.708-.494a2.66 2.66 0 0 0 1.874-1.892C22.1 15.99 22.1 12 22.1 12s0-3.99-.518-5.814zm-11.95 9.04V8.77l5.655 3.228-5.655 3.228z" />
              </svg>
            </a>
            
            {/* Instagram */}
            <a href="#" className="w-12 h-12 rounded-full border border-gray-600 flex items-center justify-center text-white hover:border-primary hover:text-primary transition-colors">
              <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 24 24" className="w-6 h-6">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
              </svg>
            </a>
          </div>

          <p className="text-gray-400 text-sm text-center">
            Dapatkan informasi terkini dan terbaru yang dikirimkan langsung ke Inbox anda
          </p>
        </div>
      </div>

      {/* Middle Gray Section - Legal / Site Links */}
      <div className="bg-gray-600 py-6 border-b border-gray-700">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ul className="flex flex-wrap justify-center gap-x-8 gap-y-4 text-sm text-gray-200">
            <li>
              <Link href="/kebijakan-privasi" className="hover:text-white transition-colors">
                Kebijakan Privasi
              </Link>
            </li>
            <li className="hidden sm:block text-gray-400">|</li>
            <li>
              <Link href="/kode-etik" className="hover:text-white transition-colors">
                Kode Etik Jurnalistik
              </Link>
            </li>
            <li className="hidden sm:block text-gray-400">|</li>
            <li>
              <Link href="/redaksi" className="hover:text-white transition-colors">
                Redaksi
              </Link>
            </li>
            <li className="hidden sm:block text-gray-400">|</li>
            <li>
              <Link href="/visi-misi" className="hover:text-white transition-colors">
                Visi & Misi Indostecu
              </Link>
            </li>
            <li className="hidden sm:block text-gray-400">|</li>
            <li>
              <Link href="/sitemap" className="hover:text-white transition-colors">
                Sitemap
              </Link>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Light Section - Copyright */}
      <div className="bg-gray-100 py-6">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-2">
          <p className="text-center text-sm text-gray-600">
            &copy; {currentYear} Indostecu News - All Rights Reserved.
          </p>
          <p className="text-center text-sm text-gray-500">
            Website by <a href="https://iniwebsitemu.com" target="_blank" rel="noopener noreferrer" className="font-semibold text-gray-700 hover:text-primary transition-colors">iniwebsitemu</a>
          </p>
        </div>
      </div>
    </footer>
  );
}

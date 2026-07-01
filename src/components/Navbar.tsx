// components/Navbar.tsx

import Link from "next/link";

export default function Navbar() {
  return (
    <header className="absolute top-0 left-0 w-full z-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="h-20 flex items-center justify-between">

          {/* Logo */}

          <Link href="/" className="flex items-center gap-2">
            <img
              src="/logo.png"
              alt="MegaHCM"
              className="h-8 w-auto"
            />
          </Link>

          {/* Menu */}

          <nav className="hidden lg:flex items-center gap-10 text-[15px] font-medium text-gray-700">

            <Link href="#">Product</Link>
            <Link href="#">Solutions</Link>
            <Link href="#">Resources</Link>
            <Link href="#">About Us</Link>
            <Link href="#">Partners</Link>
            <Link href="#">Pricing</Link>

          </nav>

          {/* Button */}

          <button className="hidden lg:flex bg-[#1489FF] text-white rounded-full px-7 py-3 font-semibold hover:bg-blue-600 transition">
            Get a free Demo
          </button>

          {/* Mobile */}

          <button className="lg:hidden">
            ☰
          </button>

        </div>
      </div>
    </header>
  );
}

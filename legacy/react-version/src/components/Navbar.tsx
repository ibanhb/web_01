import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { APP_CONTENT } from "../constants";

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <Link to="/" className="flex items-center">
            <span className="text-2xl font-bold tracking-tight">
              <span className="text-[#F27D26]">IHB</span> Virtual Assistant
            </span>
          </Link>
          <div className="hidden md:flex items-center space-x-8">
            {APP_CONTENT.navbar.links.map((link) => (
              <Link key={link.label} to={link.href} className="text-sm font-medium text-gray-600 hover:text-[#F27D26] transition-colors">
                {link.label}
              </Link>
            ))}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-[#2D3748] text-white px-6 py-2.5 rounded-full text-sm font-semibold shadow-lg shadow-[#2D3748]/20"
            >
              {APP_CONTENT.navbar.cta}
            </motion.button>
          </div>
        </div>
      </div>
    </nav>
  );
}

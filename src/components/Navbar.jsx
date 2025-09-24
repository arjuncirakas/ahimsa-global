import React, { useState, useEffect } from 'react'
import { GoArrowUpRight } from "react-icons/go";
import { IoChevronDown } from "react-icons/io5";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape') {
        setIsMenuOpen(false);
      }
    };
    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, []);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    <>
      <div className='w-full h-[10vh] px-4 sm:px-6 lg:px-10 pt-5 flex items-center justify-between'>

          {/* logo */}
          <div className="logo-sec">
              <img src="/logo.png" alt="logo" />
          </div>

          {/* Desktop nav-links - hidden on mobile */}
          <div className="navlinks hidden lg:flex items-center gap-8 bg-white/10 backdrop-blur-sm px-20 py-3 rounded-lg">
              <a href="#home" className="text-white hover:text-[#FF0000] transition-colors duration-300 font-medium">Home</a>
              <div className="flex items-center gap-1 text-white hover:text-[#FF0000] transition-colors duration-300 font-medium cursor-pointer">
                  <span>Solutions</span>
                  <IoChevronDown className="text-sm" />
              </div>
              <a href="#about" className="text-white hover:text-[#FF0000] transition-colors duration-300 font-medium">About Us</a>
          </div>

          {/* Desktop button - hidden on mobile */}
          <div className="btn-sec hidden lg:flex items-center gap-1">
              <button className='bg-[#FF0000] hover:bg-red-800 px-6 py-2 rounded-lg text-white font-medium transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-red-500/25'>Contact Us</button>
              <button className='bg-[#FF0000] hover:bg-red-800 w-10 h-10 rounded-lg text-white flex items-center justify-center transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-red-500/25'>
                  <GoArrowUpRight className="text-lg" />
              </button>
          </div>

          {/* Mobile Menu Button - only visible on mobile */}
          <button
            onClick={toggleMenu}
            className="lg:hidden relative z-50 w-12 h-12 flex items-center justify-center rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 transition-all duration-300 hover:bg-white/20 hover:scale-105 hover:shadow-lg hover:shadow-white/10"
            aria-label="Toggle menu"
          >
            <div className="relative w-6 h-6">
              <span className={`absolute top-1 left-0 w-6 h-0.5 bg-white transition-all duration-500 ease-out ${
                isMenuOpen ? 'rotate-45 top-2.5' : ''
              }`}></span>
              <span className={`absolute top-2.5 left-0 w-6 h-0.5 bg-white transition-all duration-500 ease-out ${
                isMenuOpen ? 'opacity-0 scale-0' : ''
              }`}></span>
              <span className={`absolute top-4 left-0 w-6 h-0.5 bg-white transition-all duration-500 ease-out ${
                isMenuOpen ? '-rotate-45 top-2.5' : ''
              }`}></span>
            </div>
            {/* Glow effect */}
            <div className={`absolute inset-0 rounded-2xl bg-gradient-to-r from-blue-500/20 to-purple-500/20 transition-opacity duration-300 ${
              isMenuOpen ? 'opacity-100' : 'opacity-0'
            }`}></div>
          </button>
      </div>

      {/* Mobile Menu Overlay - only visible on mobile */}
      <div className={`fixed inset-0 z-40 lg:hidden transition-all duration-500 ease-out ${
        isMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible'
      }`}>
        {/* Professional Backdrop */}
        <div 
          className="absolute inset-0 bg-black/70 backdrop-blur-sm transition-all duration-500"
          onClick={closeMenu}
        ></div>
        
        {/* Professional Menu Content */}
        <div className={`absolute top-0 left-0 w-full bg-white shadow-2xl transform transition-all duration-500 ease-out ${
          isMenuOpen ? 'translate-y-0' : '-translate-y-full'
        }`}>
          {/* Header */}
          <div className="px-6 py-6 border-b border-gray-100">
            <div className="flex items-center justify-between">
              <img src="/logo.png" alt="logo" className="h-8 w-auto" />
              <button
                onClick={closeMenu}
                className="w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors duration-200"
              >
                <svg className="w-4 h-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          </div>

          {/* Navigation */}
          <nav className="px-6 py-6">
            <div className="space-y-1">
              <a 
                href="#home" 
                className="block px-4 py-3 text-gray-900 hover:bg-gray-50 hover:text-[#FF0000] rounded-lg transition-colors duration-300 font-medium"
                onClick={closeMenu}
              >
                Home
              </a>
              
              <div className="flex items-center justify-between px-4 py-3 text-gray-900 hover:bg-gray-50 hover:text-[#FF0000] rounded-lg transition-colors duration-300 font-medium cursor-pointer">
                <span>Solutions</span>
                <IoChevronDown className="w-4 h-4 text-gray-400" />
              </div>
              
              <a 
                href="#about" 
                className="block px-4 py-3 text-gray-900 hover:bg-gray-50 hover:text-[#FF0000] rounded-lg transition-colors duration-300 font-medium"
                onClick={closeMenu}
              >
                About Us
              </a>
            </div>
          </nav>

          {/* CTA Button */}
          <div className="px-6 pb-6">
            <button 
              className='w-full bg-[#FF0000] hover:bg-red-800 px-6 py-3 rounded-lg text-white font-semibold transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-red-500/25'
              onClick={closeMenu}
            >
              Contact Us
            </button>
          </div>
        </div>
      </div>

      {/* Prevent body scroll when menu is open */}
      {isMenuOpen && (
        <style jsx global>{`
          body {
            overflow: hidden;
          }
        `}</style>
      )}
    </>
  )
}

export default Navbar
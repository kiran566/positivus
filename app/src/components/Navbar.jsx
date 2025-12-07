import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import logo from '../assets/logo.png';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const navItems = [
    { name: 'About us', href: '#home' },
    { name: 'Services', href: '#services' },
    { name: 'Use Cases', href: '#use-cases' },
    { name: 'Pricing', href: '#home' },
    { name: 'Blog', href: '#blog' }
  ];

  return (
    <nav className="bg-white shadow-sm sticky top-0 z-50">
      <div className="w-full mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 lg:h-20">
          <img src={logo} alt="Logo" className="w-[180px] sm:w-[200px] lg:w-[219px] h-auto" />

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-10 xl:gap-[80px]">
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="text-gray-700 hover:text-black transition duration-200 text-[16px] xl:text-[20px] font-poppins font-medium"
              >
                {item.name}
              </a>
            ))}
          </div>

          {/* Desktop CTA Button */}
          <div className="hidden lg:block">
            <button className="bg-white border-2 border-black text-black px-4 xl:px-6 py-2 xl:py-3 rounded-full font-medium hover:bg-black hover:text-white transition-all duration-300 transform hover:scale-110">
              Request a quote
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden">
            <button
              onClick={toggleMenu}
              className="text-gray-700 hover:text-black focus:outline-none transition duration-200"
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        <div className={`lg:hidden transition-all duration-300 ease-in-out ${
          isMenuOpen ? 'max-h-96 opacity-100 pb-6' : 'max-h-0 opacity-0 overflow-hidden'
        }`}>
          <div className="px-2 pt-2 pb-3 space-y-1 bg-white flex flex-col">
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="px-3 py-3 text-base font-medium text-gray-700 hover:text-black hover:bg-gray-50 rounded-md transition duration-200"
                onClick={() => setIsMenuOpen(false)}
              >
                {item.name}
              </a>
            ))}
            <div className="px-3 pt-4">
              <button className="w-full bg-white border-2 border-black text-black px-4 py-3 rounded-full font-medium hover:bg-black hover:text-white transition duration-300">
                Request a quote
              </button>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

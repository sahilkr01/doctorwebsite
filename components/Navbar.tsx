'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useState } from 'react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { href: '/', label: 'Home' },
    { href: '/about', label: 'About' },
    { href: '/services', label: 'Services' },
    { href: '/booking', label: 'Book Appointment' },
    { href: '/contact', label: 'Contact' },
  ];

  return (
    <nav className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 sm:h-18 lg:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <div className="w-20 h-20 sm:w-16 sm:h-16 lg:w-20 lg:h-20 relative">
              <Image
                src="/logo.png"
                alt="PhysioHeal Logo"
                fill
                className="object-contain"
              />
            </div>
            <span className="text-lg sm:text-xl font-semibold text-gray-800">PhysioHeal</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="relative px-3 xl:px-4 py-2 text-gray-600 font-medium group overflow-hidden text-sm xl:text-base"
              >
                <span className="relative z-10 transition-colors duration-300 group-hover:text-teal-600">
                  {link.label}
                </span>
                <span className="absolute bottom-0 left-1/2 w-0 h-0.5 bg-gradient-to-r from-teal-400 to-teal-600 transition-all duration-300 ease-out group-hover:w-full group-hover:left-0 rounded-full"></span>
                <span className="absolute inset-0 bg-teal-50 rounded-lg scale-0 transition-transform duration-300 ease-out group-hover:scale-100 -z-0"></span>
              </Link>
            ))}
            <Link
              href="/booking"
              className="relative ml-2 xl:ml-4 bg-gradient-to-r from-teal-500 to-teal-600 text-white px-4 xl:px-6 py-2 xl:py-2.5 rounded-full font-medium overflow-hidden group shadow-md hover:shadow-lg hover:shadow-teal-200 transition-all duration-300 text-sm xl:text-base"
            >
              <span className="relative z-10">Get Started</span>
              <span className="absolute inset-0 bg-gradient-to-r from-teal-600 to-teal-700 translate-y-full transition-transform duration-300 ease-out group-hover:translate-y-0"></span>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden p-2 rounded-lg hover:bg-gray-100 active:bg-gray-200 transition-colors"
            aria-label="Toggle menu"
          >
            <svg className="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="lg:hidden py-4 border-t animate-in fade-in slide-in-from-top-2 duration-200">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-1 sm:gap-2">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="block py-3 px-4 text-gray-600 font-medium rounded-lg hover:bg-teal-50 hover:text-teal-600 active:bg-teal-100 transition-all duration-200"
                  onClick={() => setIsOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
            </div>
            <Link
              href="/booking"
              className="block mt-4 bg-gradient-to-r from-teal-500 to-teal-600 text-white px-6 py-3 rounded-full text-center font-medium shadow-md hover:shadow-lg hover:shadow-teal-200 active:scale-[0.98] transition-all duration-300"
              onClick={() => setIsOpen(false)}
            >
              Get Started
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;

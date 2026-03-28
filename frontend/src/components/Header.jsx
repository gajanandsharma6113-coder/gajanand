import React, { useState } from 'react';
import { Phone, Menu, X } from 'lucide-react';
import { businessInfo } from '../data/mockData';

export const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-md shadow-md z-50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-red-500 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xl">G</span>
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">{businessInfo.name}</h1>
              <p className="text-xs text-gray-600">Your Trusted Travel Partner</p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <button onClick={() => scrollToSection('home')} className="text-gray-700 hover:text-orange-600 transition-colors font-medium">
              Home
            </button>
            <button onClick={() => scrollToSection('services')} className="text-gray-700 hover:text-orange-600 transition-colors font-medium">
              Services
            </button>
            <button onClick={() => scrollToSection('pricing')} className="text-gray-700 hover:text-orange-600 transition-colors font-medium">
              Pricing
            </button>
            <button onClick={() => scrollToSection('fleet')} className="text-gray-700 hover:text-orange-600 transition-colors font-medium">
              Our Fleet
            </button>
            <button onClick={() => scrollToSection('tours')} className="text-gray-700 hover:text-orange-600 transition-colors font-medium">
              Tours
            </button>
            <button onClick={() => scrollToSection('contact')} className="text-gray-700 hover:text-orange-600 transition-colors font-medium">
              Contact
            </button>
          </nav>

          <div className="hidden md:flex items-center gap-4">
            <a href={`tel:${businessInfo.phone}`} className="flex items-center gap-2 bg-gradient-to-r from-orange-500 to-red-500 text-white px-6 py-2.5 rounded-lg hover:shadow-lg hover:scale-105 transition-all">
              <Phone className="w-4 h-4" />
              <span className="font-semibold">{businessInfo.phone}</span>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden text-gray-700 hover:text-orange-600 transition-colors"
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="md:hidden mt-4 pb-4 border-t border-gray-200 pt-4">
            <div className="flex flex-col gap-4">
              <button onClick={() => scrollToSection('home')} className="text-gray-700 hover:text-orange-600 transition-colors font-medium text-left">
                Home
              </button>
              <button onClick={() => scrollToSection('services')} className="text-gray-700 hover:text-orange-600 transition-colors font-medium text-left">
                Services
              </button>
              <button onClick={() => scrollToSection('pricing')} className="text-gray-700 hover:text-orange-600 transition-colors font-medium text-left">
                Pricing
              </button>
              <button onClick={() => scrollToSection('fleet')} className="text-gray-700 hover:text-orange-600 transition-colors font-medium text-left">
                Our Fleet
              </button>
              <button onClick={() => scrollToSection('tours')} className="text-gray-700 hover:text-orange-600 transition-colors font-medium text-left">
                Tours
              </button>
              <button onClick={() => scrollToSection('contact')} className="text-gray-700 hover:text-orange-600 transition-colors font-medium text-left">
                Contact
              </button>
              <a href={`tel:${businessInfo.phone}`} className="flex items-center justify-center gap-2 bg-gradient-to-r from-orange-500 to-red-500 text-white px-6 py-2.5 rounded-lg">
                <Phone className="w-4 h-4" />
                <span className="font-semibold">{businessInfo.phone}</span>
              </a>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
};

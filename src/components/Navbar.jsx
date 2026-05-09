import { Menu, X } from 'lucide-react';
import { useState } from 'react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed w-full bg-white shadow-sm z-50 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex-shrink-0 flex items-center">
            <span className="text-3xl font-black text-gym-dark tracking-tighter">FAB THE <span className="text-gym-accent">GYM</span></span>
          </div>
          
          <div className="hidden md:flex items-center space-x-8">
            <a href="#home" className="text-gym-dark hover:text-gym-accent font-semibold transition-colors">Home</a>
            <a href="#about" className="text-gym-dark hover:text-gym-accent font-semibold transition-colors">About</a>
            <a href="#services" className="text-gym-dark hover:text-gym-accent font-semibold transition-colors">Services</a>
            <a href="#transformations" className="text-gym-dark hover:text-gym-accent font-semibold transition-colors">Results</a>
            <a href="https://wa.me/919876543210" target="_blank" rel="noreferrer" className="px-6 py-2 bg-gym-accent text-white font-bold rounded-sm hover:bg-yellow-600 transition-colors shadow-lg">Join Now</a>
          </div>

          <div className="md:hidden flex items-center">
            <button onClick={() => setIsOpen(!isOpen)} className="text-gym-dark focus:outline-none">
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 pb-4 px-4 shadow-xl">
          <div className="flex flex-col space-y-4 pt-4">
            <a href="#home" onClick={() => setIsOpen(false)} className="text-gym-dark font-semibold">Home</a>
            <a href="#about" onClick={() => setIsOpen(false)} className="text-gym-dark font-semibold">About</a>
            <a href="#services" onClick={() => setIsOpen(false)} className="text-gym-dark font-semibold">Services</a>
            <a href="#transformations" onClick={() => setIsOpen(false)} className="text-gym-dark font-semibold">Results</a>
            <a href="https://wa.me/919876543210" target="_blank" rel="noreferrer" onClick={() => setIsOpen(false)} className="text-center px-6 py-3 bg-gym-accent text-white font-bold rounded-sm">Join Now</a>
          </div>
        </div>
      )}
    </nav>
  );
}

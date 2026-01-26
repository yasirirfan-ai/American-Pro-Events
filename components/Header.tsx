
import React, { useState, useEffect, useRef } from 'react';
import { Menu, X, Zap, Sparkles, Box } from 'lucide-react';

interface HeaderProps {
  activeSection: string;
}

const Header: React.FC<HeaderProps> = ({ activeSection }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const menuRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close on Escape and when clicking outside the menu overlay
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsMenuOpen(false);
    };

    const onClickOutside = (e: MouseEvent) => {
      if (!isMenuOpen) return;
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setIsMenuOpen(false);
      }
    };

    document.addEventListener('keydown', onKey);
    document.addEventListener('mousedown', onClickOutside);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('mousedown', onClickOutside);
    };
  }, [isMenuOpen]);

  const navLinks = [
    { name: 'Launch', href: '#home', id: 'home' },
    { name: 'Arsenal', href: '#menu', id: 'menu' },
    { name: 'Warehouse', href: '#about', id: 'about' },
    { name: 'Inventory', href: '#products', id: 'products' },
    { name: 'Displays', href: '#events', id: 'events' },
    { name: 'Location', href: '#contact', id: 'contact' },
  ];

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'py-2' : 'py-6'}`}>
      <div className="container mx-auto px-6">
        <div className={`flex items-center justify-between px-8 py-4 border rounded-full transition-all ${isScrolled ? 'bg-black/80 backdrop-blur-md border-cyan-500/50 shadow-[0_0_20px_rgba(0,245,255,0.2)]' : 'bg-transparent border-transparent'}`}>
          <div className="flex items-center gap-3">
            <div className="bg-cyan-500 p-2 rounded-lg spark-animation">
              <Zap size={20} className="text-black" />
            </div>
            <div className="flex flex-col">
              <h1 className="text-lg font-black tracking-tight leading-none text-white">AMERICAN PROMO</h1>
              <span className="text-[8px] font-bold text-cyan-400 tracking-[.4em] uppercase">Events East | Florence</span>
            </div>
          </div>

          <nav className="hidden lg:flex items-center gap-10">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={link.href}
                className={`text-[10px] font-bold uppercase tracking-[0.25em] transition-all hover:text-cyan-400 ${activeSection === link.id ? 'text-cyan-400 glow-text' : 'text-stone-400'}`}
              >
                {link.name}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            <a href="tel:2567645161" className="hidden md:flex items-center gap-2 border-2 border-cyan-500 text-cyan-500 px-6 py-2.5 rounded-full text-[10px] font-black uppercase tracking-widest hover:bg-cyan-500 hover:text-black transition-all">
              <Box size={14} /> Wholesale Portal
            </a>
            <button
              className="lg:hidden text-white"
              aria-controls="site-menu"
              aria-expanded={isMenuOpen}
              aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
              onClick={() => setIsMenuOpen((s) => !s)}
            >
              <Menu size={28} />
            </button>
          </div>
        </div>
      </div>

      <div
        id="site-menu"
        ref={menuRef}
        className={`fixed inset-0 bg-[#0B0D17] z-[60] transition-all duration-500 flex flex-col ${isMenuOpen ? 'translate-y-0' : '-translate-y-full'}`}
        role="dialog"
        aria-modal="true"
      >
        <div className="p-8 flex justify-between items-center border-b border-white/10">
          <span className="font-black tracking-tighter text-cyan-400">MENU</span>
          <button onClick={() => setIsMenuOpen(false)}><X size={32} /></button>
        </div>
        <div className="flex-1 flex flex-col items-center justify-center gap-10">
          {navLinks.map((link) => (
            <a key={link.id} href={link.href} className="text-4xl font-black uppercase text-white hover:text-cyan-400 transition-all" onClick={() => setIsMenuOpen(false)}>
              {link.name}
            </a>
          ))}
          <a href="tel:2567645161" className="text-2xl font-black text-cyan-400 mt-10">(256) 764-5161</a>
        </div>
      </div>
    </header>
  );
};

export default Header;

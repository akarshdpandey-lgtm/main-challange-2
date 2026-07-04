import React, { useState, useEffect } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { Settings, Compass, Menu, X } from 'lucide-react';
import { SettingsModal } from './SettingsModal';

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location]);

  return (
    <>
      <nav 
        className={`fixed top-0 left-0 w-full z-40 transition-all duration-300 ${
          scrolled 
            ? 'py-4 bg-bg-dark/80 backdrop-blur-md border-b border-white/8 shadow-lg' 
            : 'py-6 bg-transparent border-b border-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          {/* Logo */}
          <Link 
            to="/" 
            className="flex items-center gap-2.5 group text-white tracking-widest text-2xl font-serif font-medium"
          >
            <Compass className="w-6 h-6 text-gold-accent group-hover:rotate-45 transition-transform duration-500 ease-out" />
            <span className="relative">
              AETHERIS
              <span className="absolute -bottom-0.5 left-0 w-0 h-0.5 bg-gold-accent transition-all duration-300 group-hover:w-full"></span>
            </span>
          </Link>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center gap-8">
            <NavLink 
              to="/" 
              className={({ isActive }) => 
                `relative text-sm tracking-widest font-medium uppercase transition-colors duration-200 py-1 hover:text-white ${
                  isActive ? 'text-gold-accent' : 'text-muted-slate'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  Home
                  {isActive && <span className="absolute bottom-0 left-0 w-full h-[1px] bg-gold-accent animate-pulse" />}
                </>
              )}
            </NavLink>

            <NavLink 
              to="/plan" 
              className={({ isActive }) => 
                `relative text-sm tracking-widest font-medium uppercase transition-colors duration-200 py-1 hover:text-white ${
                  isActive ? 'text-gold-accent' : 'text-muted-slate'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  Plan Journey
                  {isActive && <span className="absolute bottom-0 left-0 w-full h-[1px] bg-gold-accent animate-pulse" />}
                </>
              )}
            </NavLink>

            <a 
              href="#about"
              onClick={(e) => {
                if (location.pathname !== '/') {
                  // If not on home page, route to home first
                  return;
                }
                e.preventDefault();
                document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="text-sm tracking-widest font-medium uppercase text-muted-slate hover:text-white transition-colors duration-200 py-1"
            >
              About
            </a>
          </div>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center gap-4">
            <button
              onClick={() => setSettingsOpen(true)}
              className="p-2 text-muted-slate hover:text-gold-accent hover:bg-white/5 rounded-lg transition-all duration-200"
              aria-label="Settings"
            >
              <Settings className="w-5 h-5" />
            </button>
            
            <Link
              to="/plan"
              className="px-5 py-2 text-xs font-semibold tracking-wider uppercase border border-gold-accent text-gold-accent hover:bg-gold-accent hover:text-bg-dark rounded-full transition-all duration-300 shadow-md hover:scale-105 active:scale-95"
            >
              Begin Journey
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden items-center gap-3">
            <button
              onClick={() => setSettingsOpen(true)}
              className="p-2 text-muted-slate hover:text-gold-accent transition-colors"
              aria-label="Settings"
            >
              <Settings className="w-5 h-5" />
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-muted-slate hover:text-white transition-colors"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden fixed inset-0 top-[73px] bg-bg-dark/95 backdrop-blur-lg z-30 border-t border-white/8 animate-fade-in-up">
            <div className="flex flex-col p-6 space-y-6">
              <Link 
                to="/" 
                className="text-lg tracking-widest uppercase font-medium text-white py-2 border-b border-white/5"
              >
                Home
              </Link>
              <Link 
                to="/plan" 
                className="text-lg tracking-widest uppercase font-medium text-white py-2 border-b border-white/5"
              >
                Plan Journey
              </Link>
              <a 
                href="#about"
                onClick={(e) => {
                  setMobileMenuOpen(false);
                  if (location.pathname !== '/') return;
                  e.preventDefault();
                  document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="text-lg tracking-widest uppercase font-medium text-white py-2 border-b border-white/5"
              >
                About
              </a>
              <Link
                to="/plan"
                className="w-full py-3 text-center text-sm font-semibold tracking-widest uppercase bg-gold-accent text-bg-dark rounded-lg transition-all duration-200"
              >
                Begin Journey
              </Link>
            </div>
          </div>
        )}
      </nav>

      {/* Global Settings Modal */}
      <SettingsModal 
        isOpen={settingsOpen}
        onClose={() => setSettingsOpen(false)}
      />
    </>
  );
};

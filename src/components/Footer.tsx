import React from 'react';
import { Link } from 'react-router-dom';
import { Compass, Mail, Globe, Feather } from 'lucide-react';


export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-white/8 bg-bg-dark/40 pt-16 pb-8 px-6 no-print">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
        {/* Brand column */}
        <div className="space-y-4">
          <Link to="/" className="flex items-center gap-2.5 text-white tracking-widest text-xl font-serif font-medium">
            <Compass className="w-5 h-5 text-gold-accent" />
            AETHERIS
          </Link>
          <p className="text-xs text-muted-slate leading-relaxed">
            Curating luxury journeys and mapping custom travel chronicles. Powered by state-of-the-art Generative AI to guide your wanderlust.
          </p>
          <div className="flex items-center gap-3 pt-2">
            <a href="#" className="p-2 bg-white/5 hover:bg-white/10 hover:text-gold-accent rounded-full text-muted-slate transition-all" aria-label="World Globe">
              <Globe className="w-4 h-4" />
            </a>
            <a href="#" className="p-2 bg-white/5 hover:bg-white/10 hover:text-gold-accent rounded-full text-muted-slate transition-all" aria-label="Feather Write">
              <Feather className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Explore Links */}
        <div>
          <h4 className="text-xs font-semibold uppercase tracking-widest text-white mb-4">Explore</h4>
          <ul className="space-y-2.5">
            <li>
              <Link to="/" className="text-xs text-muted-slate hover:text-white transition-colors duration-150">
                Home Portfolio
              </Link>
            </li>
            <li>
              <Link to="/plan" className="text-xs text-muted-slate hover:text-white transition-colors duration-150">
                AI Journey Planner
              </Link>
            </li>
            <li>
              <a href="#features" className="text-xs text-muted-slate hover:text-white transition-colors duration-150">
                Exquisite Features
              </a>
            </li>
          </ul>
        </div>

        {/* Featured Destinations */}
        <div>
          <h4 className="text-xs font-semibold uppercase tracking-widest text-white mb-4">Chronicles</h4>
          <ul className="space-y-2.5">
            <li>
              <Link to="/plan" className="text-xs text-muted-slate hover:text-white transition-colors duration-150">
                Kyoto Temple Trails
              </Link>
            </li>
            <li>
              <Link to="/plan" className="text-xs text-muted-slate hover:text-white transition-colors duration-150">
                Parisian Art Strolls
              </Link>
            </li>
            <li>
              <Link to="/plan" className="text-xs text-muted-slate hover:text-white transition-colors duration-150">
                Roman Baroque Chronicles
              </Link>
            </li>
          </ul>
        </div>

        {/* Newsletter / Contact */}
        <div className="space-y-4">
          <h4 className="text-xs font-semibold uppercase tracking-widest text-white mb-4">Enquire</h4>
          <p className="text-xs text-muted-slate leading-relaxed">
            Subscribe to our seasonal chronicles for hidden gems and exclusive cultural narratives.
          </p>
          <form onSubmit={(e) => e.preventDefault()} className="flex gap-2">
            <input
              type="email"
              placeholder="Your email address"
              className="w-full px-3 py-2 text-xs bg-surface-dark border border-white/8 rounded focus:outline-none focus:border-gold-accent text-white placeholder-white/20"
              required
            />
            <button
              type="submit"
              className="px-3 py-2 bg-gold-accent text-bg-dark rounded hover:bg-gold-hover transition-colors duration-150"
              aria-label="Subscribe"
            >
              <Mail className="w-3.5 h-3.5" />
            </button>
          </form>
        </div>
      </div>

      {/* Under footer */}
      <div className="max-w-7xl mx-auto border-t border-white/8 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-[10px] text-muted-slate tracking-wider uppercase">
          &copy; {currentYear} AETHERIS Travel Technologies. All Rights Reserved.
        </p>
        <div className="flex gap-6 text-[10px] text-muted-slate tracking-wider uppercase">
          <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          <a href="#" className="hover:text-white transition-colors">Accessibility Charter</a>
        </div>
      </div>
    </footer>
  );
};

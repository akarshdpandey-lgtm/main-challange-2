import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Search, ArrowRight, Sparkles, Map, Compass, BookOpen, ShieldCheck, Landmark, Heart, Utensils, Accessibility, FileText } from 'lucide-react';


export const Home: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/plan?dest=${encodeURIComponent(searchQuery.trim())}`);
    } else {
      navigate('/plan');
    }
  };

  const handleChipClick = (destination: string) => {
    navigate(`/plan?dest=${encodeURIComponent(destination)}`);
  };

  // Trending locations
  const trendingChips = ['Kyoto', 'Paris', 'Rome', 'Cairo', 'Machu Picchu'];

  // Featured destinations for image gallery
  const featuredDestinations = [
    {
      name: 'Kyoto',
      country: 'Japan',
      image: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?q=80&w=600&auto=format&fit=crop',
      tagline: 'Eternal Capital of Zen & Cherry Blossoms. Contemplate imperial gardens, bamboo grove paths, and tea ceremonies.',
      tag: 'Zen Heritage'
    },
    {
      name: 'Paris',
      country: 'France',
      image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?q=80&w=600&auto=format&fit=crop',
      tagline: 'The City of Light, Art & Grand Boulevards. Explore the Louvre, Claude Monet’s Water Lilies, and Seine river walks.',
      tag: 'Art & Fashion'
    },
    {
      name: 'Rome',
      country: 'Italy',
      image: 'https://images.unsplash.com/photo-1552832230-c0197dd311b5?q=80&w=600&auto=format&fit=crop',
      tagline: 'The Eternal City of Gladiators & Baroque Domes. Walk the Forum and enjoy authentic local street foods.',
      tag: 'Antiquity'
    },
    {
      name: 'Cairo',
      country: 'Egypt',
      image: 'https://images.unsplash.com/photo-1503177119275-0aa32b3a9368?q=80&w=600&auto=format&fit=crop',
      tagline: 'Cradle of Civilizations & Golden Pharaohs. Stand beneath the Great Pyramids and explore old Islamic bazaars.',
      tag: 'Pharaonic Heritage'
    }
  ];

  // Features list

  const features = [
    {
      icon: Sparkles,
      title: 'Personalized Picks',
      description: 'AI algorithms synthesize your specific budget and travel style to curate tailored lists of hotels, cafes, and activities.'
    },
    {
      icon: Compass,
      title: 'Hidden Gems',
      description: 'Discover lesser-known spots, quiet moss sanctuaries, and private view points omitted from standard tourist guides.'
    },
    {
      icon: BookOpen,
      title: 'Cultural Stories',
      description: 'Dive deep into local life with rich narratives detailing the history, folklore, and traditions of each destination.'
    },
    {
      icon: Map,
      title: 'Interactive Maps',
      description: 'Visualize your daily route with high-end, dark-themed maps tracing pins, coordinates, and walking distances.'
    },
    {
      icon: Landmark,
      title: 'Heritage Preservation',
      description: 'Uncover UNESCO registries, conservation notes, and profiles of historical architectural styles.'
    },
    {
      icon: Utensils,
      title: 'Food Discovery',
      description: 'Find authentic culinary treasures, from busy night markets to multi-course traditional Kaiseki houses.'
    },
    {
      icon: Heart,
      title: 'AI Storytelling',
      description: 'Immerse yourself in Story Mode where AI narrates historical dramas and legendary lore with premium text-to-speech.'
    },
    {
      icon: Accessibility,
      title: 'Accessibility Check',
      description: 'Filter destinations and attractions that guarantee wheelchair access, low-floor transit, and flat paved routes.'
    },
    {
      icon: FileText,
      title: 'Offline Planning',
      description: 'Save, bookmark, and download detailed PDFs of your itineraries to keep them accessible without internet.'
    },
    {
      icon: ShieldCheck,
      title: 'Budget Optimizer',
      description: 'Break down daily estimations dynamically, tracking accommodation, transport, activities, and local currency.'
    }
  ];

  return (
    <div className="relative min-h-screen bg-bg-dark overflow-hidden flex flex-col">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center pt-24 pb-16 px-6">
        {/* Background Image with Dark Overlay */}
        <div className="absolute inset-0 z-0 overflow-hidden">
          <div 
            className="absolute inset-0 bg-cover bg-center bg-no-repeat scale-105 animate-slow-pan"
            style={{ 
              backgroundImage: 'url("https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?q=80&w=1600&auto=format&fit=crop")',
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-bg-dark/60 via-bg-dark/85 to-bg-dark z-10" />
        </div>

        {/* Hero Content */}
        <div className="relative max-w-5xl mx-auto text-center z-20 space-y-8 px-4 mt-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="space-y-4"
          >
            <span className="text-[10px] tracking-[0.3em] font-semibold text-gold-accent uppercase inline-flex items-center gap-2 px-3 py-1 rounded-full border border-gold-accent/20 bg-gold-accent/5 backdrop-blur-sm">
              <Sparkles className="w-3.5 h-3.5" />
              The Art of AI Concierge
            </span>
            <h1 className="text-4xl sm:text-6xl md:text-7xl font-serif text-white tracking-wide leading-none">
              Chronicles of <span className="serif-italics text-gold-accent">unforgettable</span> Journeys
            </h1>
            <p className="max-w-2xl mx-auto text-sm sm:text-base text-muted-slate font-sans font-light leading-relaxed">
              Synthesize tailor-made travel itineraries filled with heritage stories, coordinate-perfect route maps, hidden local landmarks, and custom narrations.
            </p>
          </motion.div>

          {/* Search Box */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
            className="max-w-xl mx-auto"
          >
            <form onSubmit={handleSearchSubmit} className="flex flex-col sm:flex-row items-center gap-3 p-2 rounded-xl bg-surface-dark/80 backdrop-blur-md border border-white/8 shadow-2xl">
              <div className="relative w-full flex items-center pl-3">
                <Search className="w-5 h-5 text-muted-slate" />
                <input
                  type="text"
                  placeholder="Where does your wanderlust lead you? (e.g. Kyoto, Paris, Cairo...)"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-3 pr-2 py-3 bg-transparent text-sm text-white focus:outline-none focus:ring-0 placeholder-white/20 font-sans"
                />
              </div>
              <button
                type="submit"
                className="w-full sm:w-auto px-6 py-3 rounded-lg text-xs tracking-wider font-semibold uppercase bg-gold-accent hover:bg-gold-hover text-bg-dark flex items-center justify-center gap-2 shrink-0 transition-all duration-300 font-sans"
              >
                Begin Journey
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>

            {/* Trending Chips */}
            <div className="flex flex-wrap items-center justify-center gap-2 mt-4">
              <span className="text-[11px] text-muted-slate uppercase tracking-wider mr-1">Trending:</span>
              {trendingChips.map((chip) => (
                <button
                  key={chip}
                  onClick={() => handleChipClick(chip)}
                  className="px-3 py-1 text-[11px] font-medium text-muted-slate hover:text-white rounded-full bg-white/5 border border-white/5 hover:border-gold-accent/25 hover:bg-gold-accent/5 transition-all duration-200"
                >
                  {chip}
                </button>
              ))}
            </div>
          </motion.div>

          {/* Stats Bar */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="grid grid-cols-3 gap-4 max-w-3xl mx-auto pt-10 border-t border-white/5"
          >
            <div className="text-center">
              <h3 className="text-2xl sm:text-3xl font-serif text-white font-medium">50K+</h3>
              <p className="text-[10px] sm:text-xs tracking-widest text-muted-slate uppercase">Curated Routes</p>
            </div>
            <div className="text-center border-x border-white/5">
              <h3 className="text-2xl sm:text-3xl font-serif text-white font-medium">120+</h3>
              <p className="text-[10px] sm:text-xs tracking-widest text-muted-slate uppercase">UNESCO Sights</p>
            </div>
            <div className="text-center">
              <h3 className="text-2xl sm:text-3xl font-serif text-white font-medium">99.8%</h3>
              <p className="text-[10px] sm:text-xs tracking-widest text-muted-slate uppercase">Satisfaction</p>
            </div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2 pointer-events-none">
          <span className="text-[9px] tracking-[0.2em] text-muted-slate uppercase font-semibold">Scroll to explore</span>
          <div className="w-5 h-8 border border-white/20 rounded-full flex justify-center p-1">
            <motion.div 
              animate={{ y: [0, 10, 0] }}
              transition={{ repeat: Infinity, duration: 1.5 }}
              className="w-1.5 h-1.5 bg-gold-accent rounded-full"
            />
          </div>
        </div>
      </section>

      {/* Featured Chronicles Gallery Section */}
      <section className="relative py-20 px-6 max-w-7xl mx-auto w-full z-20 border-t border-white/5">
        <div className="text-left space-y-3 mb-12">
          <span className="text-[10px] tracking-[0.3em] font-semibold text-gold-accent uppercase">Curated Portfolios</span>
          <h2 className="text-3xl sm:text-5xl font-serif text-white">
            Featured <span className="serif-italics text-gold-accent">Chronicles</span>
          </h2>
          <p className="max-w-xl text-xs sm:text-sm text-muted-slate leading-relaxed">
            Browse our hand-curated collections of itineraries featuring professional photography, coordinates, and cultural chronicles.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredDestinations.map((dest, i) => (
            <motion.div
              key={i}
              onClick={() => handleChipClick(dest.name)}
              className="group cursor-pointer rounded-xl overflow-hidden border border-white/5 bg-card-dark hover:border-gold-accent/20 hover:bg-surface-dark transition-all duration-300 shadow-xl"
              whileHover={{ y: -6 }}
            >
              <div className="h-48 overflow-hidden relative">
                <img 
                  src={dest.image} 
                  alt={dest.name} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-bg-dark/80 via-transparent to-transparent" />
                <span className="absolute top-3 right-3 px-2 py-0.5 rounded text-[8px] font-bold tracking-widest uppercase bg-gold-accent text-bg-dark">
                  {dest.tag}
                </span>
              </div>
              <div className="p-5 space-y-3 text-left">
                <div>
                  <h3 className="text-sm font-semibold text-white tracking-wide">
                    {dest.name}, <span className="text-gold-accent font-serif italic">{dest.country}</span>
                  </h3>
                  <p className="text-[11px] text-muted-slate mt-1 leading-relaxed line-clamp-3">{dest.tagline}</p>
                </div>
                <div className="pt-2 border-t border-white/5 flex items-center justify-between text-[10px] text-gold-accent font-semibold uppercase tracking-wider">
                  <span>Explore Chronicle</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Features Grid Section */}
      <section id="features" className="relative py-24 px-6 max-w-7xl mx-auto w-full z-20">

        <div className="text-center space-y-3 mb-16">
          <span className="text-[10px] tracking-[0.3em] font-semibold text-gold-accent uppercase">Artisanal Blueprint</span>
          <h2 className="text-3xl sm:text-5xl font-serif text-white">
            Designed for <span className="serif-italics text-gold-accent">elite</span> itineraries
          </h2>
          <p className="max-w-xl mx-auto text-xs sm:text-sm text-muted-slate leading-relaxed">
            Every screen is customized, every layout respects the classic guidelines of editorial typography, and every route details local life.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              className="p-6 rounded-xl border border-white/5 bg-card-dark hover:border-gold-accent/20 hover:bg-surface-dark group transition-all duration-300 shadow-md"
            >
              <div className="w-10 h-10 rounded-lg bg-gold-accent/10 border border-gold-accent/20 flex items-center justify-center mb-5 group-hover:bg-gold-accent group-hover:text-bg-dark transition-all duration-300">
                <feature.icon className="w-5 h-5 text-gold-accent group-hover:text-bg-dark transition-all duration-300" />
              </div>
              <h3 className="text-base font-semibold text-white tracking-wide mb-2">{feature.title}</h3>
              <p className="text-xs text-muted-slate leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Luxury CTA Banner */}
      <section className="py-16 px-6 max-w-7xl mx-auto w-full z-20 no-print">
        <div className="relative rounded-2xl overflow-hidden border border-gold-accent/20 bg-card-dark py-12 px-8 sm:px-16 flex flex-col md:flex-row items-center justify-between gap-8 shadow-2xl">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(212,175,55,0.1),transparent_50%)] z-0" />
          <div className="relative z-10 space-y-3 max-w-xl text-left">
            <h3 className="text-2xl sm:text-4xl font-serif text-white leading-tight">
              Ready to map your next <span className="serif-italics text-gold-accent">historical</span> chronicle?
            </h3>
            <p className="text-xs sm:text-sm text-muted-slate leading-relaxed">
              No forms, no placeholders. Enter a destination and customize your interests. Our AI handles the details.
            </p>
          </div>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate('/plan')}
            className="relative z-10 px-8 py-3 rounded-full text-xs font-semibold tracking-wider uppercase bg-gold-accent hover:bg-gold-hover text-bg-dark flex items-center gap-2 transition-all duration-200 font-sans shrink-0 shadow-lg"
          >
            Create Your Itinerary
            <ArrowRight className="w-4 h-4" />
          </motion.button>
        </div>
      </section>
    </div>
  );
};

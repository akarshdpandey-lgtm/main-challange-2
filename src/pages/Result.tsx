import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, BookOpen, Printer, Share2, Heart, MapPin, Calendar, Clock, Landmark, Sparkles, Accessibility, ExternalLink } from 'lucide-react';
import { LeafletMap } from '../components/LeafletMap';
import type { TravelPlan } from '../types';
import { getOfflinePlan } from './../services/mockData';
import { toast } from 'react-hot-toast';


export const Result: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [plan, setPlan] = useState<TravelPlan | null>(null);
  const [activeTab, setActiveTab] = useState<'attractions' | 'heritage' | 'experiences' | 'events' | 'itinerary' | 'map'>('attractions');
  const [activeDay, setActiveDay] = useState<number>(1);
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [mapRouteDay, setMapRouteDay] = useState<number | 'all'>('all');

  // Load plan from router state, fallback to localStorage history, or ultimate default to Kyoto
  useEffect(() => {
    let selectedPlan: TravelPlan | null = null;

    if (location.state && (location.state as any).plan) {
      selectedPlan = (location.state as any).plan;
    } else {
      const stored = localStorage.getItem('aetheris_recent_journeys');
      if (stored) {
        try {
          const list = JSON.parse(stored);
          if (list.length > 0) selectedPlan = list[0];
        } catch (e) {}
      }
    }

    // Ultimate fallback if no state and no localStorage
    if (!selectedPlan) {
      selectedPlan = getOfflinePlan({
        destination: 'Kyoto',
        duration: 2,
        currency: 'JPY',
        budget: 'luxury',
        travelStyle: 'couple',
        interests: ['History', 'Food', 'Culture'],
        accessibility: false
      });
    }

    setPlan(selectedPlan);

    // Check if bookmarked
    const bookmarks = localStorage.getItem('aetheris_bookmarked_journeys');
    if (bookmarks && selectedPlan) {
      try {
        const list: TravelPlan[] = JSON.parse(bookmarks);
        const exists = list.some(item => item.destinationName.toLowerCase() === selectedPlan?.destinationName.toLowerCase());
        setIsBookmarked(exists);
      } catch (e) {}
    }
  }, [location.state]);

  if (!plan) return null;

  const handleBookmarkToggle = () => {
    const bookmarksStored = localStorage.getItem('aetheris_bookmarked_journeys');
    let currentBookmarks: TravelPlan[] = [];
    if (bookmarksStored) {
      try {
        currentBookmarks = JSON.parse(bookmarksStored);
      } catch (e) {}
    }

    if (isBookmarked) {
      const updated = currentBookmarks.filter(item => item.destinationName.toLowerCase() !== plan.destinationName.toLowerCase());
      localStorage.setItem('aetheris_bookmarked_journeys', JSON.stringify(updated));
      setIsBookmarked(false);
      toast.success('Removed from bookmarks.', {
        style: { background: '#151A22', color: '#FFF', border: '1px solid rgba(255, 255, 255, 0.08)' }
      });
    } else {
      const updated = [plan, ...currentBookmarks];
      localStorage.setItem('aetheris_bookmarked_journeys', JSON.stringify(updated));
      setIsBookmarked(true);
      toast.success('Saved to bookmarks!', {
        icon: '❤️',
        style: { background: '#151A22', color: '#FFF', border: '1px solid rgba(255, 255, 255, 0.08)' }
      });
    }
  };

  const handleShare = () => {
    // Copy a dummy/shareable link to clipboard
    const shareUrl = `${window.location.origin}/result?dest=${encodeURIComponent(plan.destinationName)}`;
    navigator.clipboard.writeText(shareUrl).then(() => {
      toast.success('Shareable link copied to clipboard!', {
        icon: '🔗',
        style: { background: '#151A22', color: '#FFF', border: '1px solid rgba(255, 255, 255, 0.08)' }
      });
    }).catch(() => {
      toast.error('Failed to copy link.');
    });
  };

  const handlePrint = () => {
    window.print();
  };

  // Compile Map Markers based on selector (all attractions, or single day itinerary pins)
  const getMapMarkers = () => {
    if (mapRouteDay === 'all') {
      return plan.attractions.map(item => ({
        id: item.id,
        name: item.name,
        lat: item.lat,
        lng: item.lng,
        description: item.description,
        type: item.type
      }));
    } else {
      const dayData = plan.itinerary.find(d => d.dayNumber === mapRouteDay);
      if (!dayData) return [];
      return dayData.activities.map((act, index) => ({
        id: `act-${dayData.dayNumber}-${index}`,
        name: act.activityName,
        lat: act.lat,
        lng: act.lng,
        description: act.description,
        time: act.time,
        type: act.transport
      }));
    }
  };

  return (
    <div className="relative min-h-screen bg-bg-dark pt-24 pb-16 px-6">
      {/* Editorial Header Banner */}
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Navigation / Action bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/8 pb-4 no-print">
          <button
            onClick={() => navigate('/plan')}
            className="flex items-center gap-2 text-xs font-semibold tracking-wider uppercase text-muted-slate hover:text-white transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Config
          </button>
          
          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate('/story', { state: { plan } })}
              className="px-4 py-2 bg-gold-accent hover:bg-gold-hover text-bg-dark font-sans font-semibold rounded-lg text-xs tracking-wider uppercase flex items-center gap-1.5 transition-all shadow-md animate-gold-glow"
            >
              <BookOpen className="w-4 h-4 fill-current" />
              Story Mode
            </button>
            
            <button
              onClick={handleBookmarkToggle}
              className={`p-2 rounded-lg border transition-all ${
                isBookmarked 
                  ? 'border-rose-500/20 bg-rose-500/10 text-rose-400' 
                  : 'border-white/8 bg-surface-dark text-muted-slate hover:text-white'
              }`}
              title={isBookmarked ? 'Unsave' : 'Save'}
            >
              <Heart className={`w-4 h-4 ${isBookmarked ? 'fill-current' : ''}`} />
            </button>

            <button
              onClick={handleShare}
              className="p-2 rounded-lg border border-white/8 bg-surface-dark text-muted-slate hover:text-white transition-all"
              title="Share Journey"
            >
              <Share2 className="w-4 h-4" />
            </button>

            <button
              onClick={handlePrint}
              className="p-2 rounded-lg border border-white/8 bg-surface-dark text-muted-slate hover:text-white transition-all"
              title="Print Journey"
            >
              <Printer className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Cinematic Cover Card */}
        <div className="relative rounded-2xl overflow-hidden border border-white/8 bg-surface-dark shadow-2xl">
          <div className="h-60 sm:h-80 w-full overflow-hidden relative">
            <img 
              src={plan.imageUrl} 
              alt={plan.destinationName} 
              className="w-full h-full object-cover brightness-[0.45]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-bg-dark via-transparent to-transparent z-10" />
            
            <div className="absolute bottom-6 left-6 right-6 z-20 space-y-2 text-left">
              <span className="text-[10px] tracking-[0.3em] font-semibold text-gold-accent uppercase flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" />
                Custom AI Chronicle
              </span>
              <h1 className="text-3xl sm:text-5xl font-serif text-white tracking-wide leading-tight">
                {plan.destinationName}, <span className="serif-italics text-gold-accent">{plan.country}</span>
              </h1>
              <p className="text-sm font-serif italic text-gold-accent">{plan.tagline}</p>
            </div>
          </div>
          
          {/* Summary Row */}
          <div className="p-6 grid grid-cols-1 md:grid-cols-4 gap-6 text-left">
            <div className="md:col-span-3 space-y-3">
              <h3 className="text-xs font-semibold uppercase tracking-widest text-white border-b border-white/5 pb-2">Chronicle Summary</h3>
              <p className="text-xs text-muted-slate leading-relaxed font-sans">{plan.summary}</p>
              <p className="text-[10px] text-gold-accent leading-relaxed flex items-center gap-1.5 pt-1.5">
                <Accessibility className="w-4 h-4 shrink-0" />
                <span className="font-semibold uppercase tracking-wider">Accessibility:</span>
                {plan.accessibilitySummary}
              </p>
            </div>
            
            {/* Financial Overview */}
            <div className="p-4 rounded-xl bg-bg-dark/50 border border-white/5 space-y-3">
              <div className="flex items-center justify-between border-b border-white/5 pb-2">
                <span className="text-[10px] font-semibold uppercase tracking-wider text-muted-slate">Estimated Cost</span>
                <span className="text-sm font-semibold text-gold-accent">{plan.budgetBreakdown.totalEstimatedCost}</span>
              </div>
              <ul className="space-y-1.5 text-[10px] text-muted-slate leading-relaxed font-sans">
                <li><strong className="text-white">Stay:</strong> {plan.budgetBreakdown.accommodation}</li>
                <li><strong className="text-white">Food:</strong> {plan.budgetBreakdown.food}</li>
                <li><strong className="text-white">Transit:</strong> {plan.budgetBreakdown.transport}</li>
                <li><strong className="text-white">Tours:</strong> {plan.budgetBreakdown.activities}</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex border-b border-white/8 no-print overflow-x-auto scrollbar-none py-1">
          {[
            { id: 'attractions', label: 'Attractions', icon: Landmark },
            { id: 'heritage', label: 'Heritage', icon: BookOpen },
            { id: 'experiences', label: 'Experiences', icon: Sparkles },
            { id: 'events', label: 'Events', icon: Calendar },
            { id: 'itinerary', label: 'Itinerary', icon: Clock },
            { id: 'map', label: 'Map View', icon: MapPin }
          ].map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex items-center gap-2 px-5 py-3 text-xs tracking-wider uppercase font-semibold border-b-2 transition-all shrink-0 ${
                  active 
                    ? 'border-gold-accent text-gold-accent bg-gold-accent/5' 
                    : 'border-transparent text-muted-slate hover:text-white hover:bg-white/5'
                }`}
              >
                <Icon className="w-4 h-4" />
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Tab Contents */}
        <div className="py-4">
          <AnimatePresence mode="wait">
            {/* ATTRACTIONS TAB */}
            {activeTab === 'attractions' && (
              <motion.div
                key="attractions"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left"
              >
                {plan.attractions.map((att) => (
                  <div key={att.id} className="rounded-xl overflow-hidden border border-white/8 bg-surface-dark flex flex-col sm:flex-row hover:border-gold-accent/25 transition-all print-card">
                    {att.imageUrl && (
                      <div className="w-full sm:w-44 h-48 sm:h-full relative overflow-hidden shrink-0">
                        <img src={att.imageUrl} alt={att.name} className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
                        {att.isHiddenGem && (
                          <span className="absolute top-3 left-3 px-2 py-0.5 rounded text-[8px] font-bold tracking-widest uppercase bg-gold-accent text-bg-dark shadow-md flex items-center gap-1 animate-pulse">
                            <Sparkles className="w-2.5 h-2.5 fill-current" />
                            Hidden Gem
                          </span>
                        )}
                      </div>
                    )}
                    <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                      <div className="space-y-2">
                        <div className="flex items-center justify-between gap-2">
                          <h4 className="text-sm font-semibold tracking-wide text-white font-sans">{att.name}</h4>
                          <span className="px-2 py-0.5 rounded bg-white/5 text-[9px] text-muted-slate uppercase tracking-wider font-semibold border border-white/5">{att.type}</span>
                        </div>
                        <p className="text-[11px] text-muted-slate leading-relaxed font-sans">{att.description}</p>
                        <p className="text-[11px] italic text-gold-accent leading-relaxed">
                          "Why Visit: {att.whyVisit}"
                        </p>
                      </div>
                      
                      <div className="border-t border-white/5 pt-3 space-y-1.5 text-[10px] text-slate-300">
                        <div className="flex justify-between"><span><strong>Fees:</strong> {att.cost}</span><span><strong>Hours:</strong> {att.openingHours}</span></div>
                        <div><strong>Location:</strong> {att.location}</div>
                        <div className="text-[9px] text-gold-accent/80 flex items-center gap-1">
                          <Accessibility className="w-3.5 h-3.5 text-gold-accent" />
                          <span>{att.accessibility}</span>
                        </div>
                        <div className="pt-2 flex justify-end no-print">
                          <button
                            onClick={() => {
                              setActiveTab('map');
                              // Anchor coordinates near it
                            }}
                            className="text-[9px] font-semibold text-gold-accent hover:underline flex items-center gap-1"
                          >
                            View on Map &rarr;
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </motion.div>
            )}

            {/* HERITAGE TIMELINE TAB */}
            {activeTab === 'heritage' && (
              <motion.div
                key="heritage"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className="space-y-8 text-left"
              >
                {/* Historical Timeline */}
                <div className="space-y-4">
                  <h3 className="text-xs font-semibold uppercase tracking-widest text-white border-b border-white/5 pb-2">Historical Eras</h3>
                  <div className="relative border-l border-white/8 pl-6 ml-3 space-y-8 py-2">
                    {plan.heritageTimeline.map((item, idx) => (
                      <div key={idx} className="relative">
                        {/* Timeline Bullet */}
                        <span className="absolute -left-[31px] top-1.5 w-4.5 h-4.5 rounded-full border-2 border-gold-accent bg-bg-dark flex items-center justify-center">
                          <span className="w-1.5 h-1.5 bg-gold-accent rounded-full"></span>
                        </span>
                        
                        <div className="space-y-2">
                          <div className="flex items-center gap-3">
                            <h4 className="text-base font-semibold text-white tracking-wide font-sans">{item.era}</h4>
                            <span className="px-2 py-0.5 rounded bg-gold-accent/10 text-[9px] text-gold-accent uppercase font-bold tracking-wider">{item.dynasty}</span>
                          </div>
                          <p className="text-xs text-muted-slate leading-relaxed font-sans">{item.historicalSignificance}</p>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-[10px] bg-surface-dark/50 p-3 rounded-lg border border-white/5 mt-3">
                            <div><strong className="text-white">Architecture Style:</strong> {item.architectureStyle}</div>
                            <div><strong className="text-white">Conservation Notes:</strong> {item.conservationNotes}</div>
                            {item.isUnesco && (
                              <div className="sm:col-span-2 text-gold-accent/90 flex items-center gap-1 pt-1.5 border-t border-white/5">
                                <Landmark className="w-3.5 h-3.5" />
                                <span><strong>UNESCO World Heritage Site:</strong> {item.unescoDetails || 'Registered Heritage Site'}</span>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Artisan Spotlight */}
                <div className="p-6 rounded-xl border border-white/8 bg-surface-dark space-y-4">
                  <h3 className="text-sm font-semibold uppercase tracking-widest text-white border-b border-white/5 pb-2">Local Artisan Spotlight</h3>
                  <div className="space-y-3">
                    <h4 className="text-base font-semibold text-gold-accent font-serif">{plan.artisanSpotlight.traditionName}</h4>
                    <p className="text-xs text-slate-300 leading-relaxed font-sans">{plan.artisanSpotlight.description}</p>
                    <div className="text-xs text-muted-slate"><strong>Guild Workshop Center:</strong> {plan.artisanSpotlight.artisanLocation}</div>
                    
                    <div className="flex flex-wrap gap-2 pt-2">
                      {plan.artisanSpotlight.craftTraditions.map((trad, idx) => (
                        <span key={idx} className="px-3 py-1 rounded bg-white/5 text-[10px] text-muted-slate border border-white/5">
                          {trad}
                        </span>
                      ))}
                    </div>

                    <div className="pt-4 border-t border-white/5 space-y-2 no-print">
                      <p className="text-[10px] text-muted-slate uppercase tracking-wider font-semibold">Exquisite Archives &amp; Museum Links:</p>
                      <div className="flex flex-wrap gap-4">
                        {plan.artisanSpotlight.museumLinks.map((link, idx) => (
                          <a 
                            key={idx} 
                            href={link.url} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="text-xs text-gold-accent hover:underline flex items-center gap-1.5"
                          >
                            {link.name}
                            <ExternalLink className="w-3 h-3" />
                          </a>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {/* EXPERIENCES TAB */}
            {activeTab === 'experiences' && (
              <motion.div
                key="experiences"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left"
              >
                {plan.experiences.map((exp) => (
                  <div key={exp.id} className="p-6 rounded-xl border border-white/8 bg-surface-dark space-y-4 hover:border-gold-accent/20 transition-all print-card">
                    <div className="flex items-center justify-between border-b border-white/5 pb-2.5">
                      <h4 className="text-sm font-semibold tracking-wide text-white font-sans">{exp.name}</h4>
                      <span className="px-2 py-0.5 rounded bg-gold-accent/10 text-gold-accent text-[9px] uppercase tracking-wider font-bold">{exp.category}</span>
                    </div>
                    <p className="text-xs text-muted-slate leading-relaxed font-sans">{exp.description}</p>
                    <div className="flex justify-between text-[11px] text-slate-300 pt-2 border-t border-white/5">
                      <span><strong>Duration:</strong> {exp.duration}</span>
                      <span><strong>Cost:</strong> {exp.cost}</span>
                    </div>
                    <div className="text-[10px] text-gold-accent/90 italic pt-1 flex items-start gap-1">
                      <Sparkles className="w-3.5 h-3.5 shrink-0" />
                      <span>💡 <strong>Pro Tip:</strong> {exp.tip}</span>
                    </div>
                  </div>
                ))}
              </motion.div>
            )}

            {/* EVENTS TAB */}
            {activeTab === 'events' && (
              <motion.div
                key="events"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left"
              >
                {plan.events.map((evt) => (
                  <div key={evt.id} className="p-6 rounded-xl border border-white/8 bg-surface-dark space-y-4 hover:border-gold-accent/20 transition-all print-card">
                    <div className="flex items-center justify-between border-b border-white/5 pb-2.5">
                      <h4 className="text-sm font-semibold tracking-wide text-white font-sans">{evt.name}</h4>
                      <span className="px-2 py-0.5 rounded bg-white/5 text-muted-slate text-[9px] uppercase tracking-wider font-semibold border border-white/5">{evt.season}</span>
                    </div>
                    <p className="text-xs text-muted-slate leading-relaxed font-sans">{evt.description}</p>
                    <div className="grid grid-cols-2 gap-2 text-[10px] text-slate-300 bg-bg-dark/50 p-3 rounded-lg border border-white/5">
                      <div><strong>Date:</strong> {evt.date}</div>
                      <div><strong>Location:</strong> {evt.location}</div>
                      <div><strong>Fees:</strong> {evt.entryFee}</div>
                      <div><strong>Duration:</strong> {evt.duration}</div>
                    </div>
                    <div className="text-[9px] text-gold-accent/90 flex items-center gap-1">
                      <Accessibility className="w-3.5 h-3.5" />
                      <span>{evt.accessibility}</span>
                    </div>
                  </div>
                ))}
              </motion.div>
            )}

            {/* ITINERARY TAB */}
            {activeTab === 'itinerary' && (
              <motion.div
                key="itinerary"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className="space-y-6 text-left"
              >
                {/* Day selector tabs */}
                <div className="flex gap-2 border-b border-white/5 pb-3 no-print overflow-x-auto">
                  {plan.itinerary.map((day) => (
                    <button
                      key={day.dayNumber}
                      onClick={() => setActiveDay(day.dayNumber)}
                      className={`px-4 py-2 rounded-lg text-xs font-semibold uppercase tracking-wider border transition-all ${
                        activeDay === day.dayNumber
                          ? 'border-gold-accent bg-gold-accent/10 text-gold-accent'
                          : 'border-white/5 bg-surface-dark text-muted-slate hover:text-white'
                      }`}
                    >
                      Day {day.dayNumber}
                    </button>
                  ))}
                </div>

                {/* Day Content */}
                {plan.itinerary.map((day) => {
                  if (day.dayNumber !== activeDay) return null;
                  return (
                    <div key={day.dayNumber} className="space-y-6">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-xl border border-white/8 bg-surface-dark/40 print-card">
                        <div>
                          <span className="text-[9px] font-semibold text-gold-accent tracking-widest uppercase">Chronicle Path</span>
                          <h3 className="text-lg font-semibold text-white tracking-wide font-sans">{day.theme}</h3>
                        </div>
                        <div className="text-right">
                          <span className="text-[9px] text-muted-slate uppercase tracking-wider block">Estimated Cost</span>
                          <span className="text-sm font-semibold text-gold-accent">{day.estimatedDailyCost}</span>
                        </div>
                      </div>

                      {/* Day Activities Timeline */}
                      <div className="relative border-l border-white/8 pl-6 ml-3 space-y-6 py-2">
                        {day.activities.map((act, actIdx) => (
                          <div key={actIdx} className="relative">
                            {/* Bullet */}
                            <span className="absolute -left-[31px] top-1.5 w-4.5 h-4.5 rounded-full border border-gold-accent/40 bg-bg-dark flex items-center justify-center text-[8px] font-bold text-gold-accent">
                              {actIdx + 1}
                            </span>
                            
                            <div className="p-5 rounded-xl border border-white/8 bg-surface-dark space-y-4 hover:border-gold-accent/15 transition-all print-card">
                              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/5 pb-2">
                                <div className="flex items-center gap-2">
                                  <span className="px-2 py-0.5 rounded bg-gold-accent/10 text-gold-accent text-[9px] font-bold font-sans tracking-wide">
                                    {act.time}
                                  </span>
                                  <h4 className="text-sm font-semibold text-white tracking-wide font-sans">{act.activityName}</h4>
                                </div>
                                <span className="text-[10px] text-slate-400">Duration: {act.duration}</span>
                              </div>

                              <p className="text-xs text-muted-slate leading-relaxed font-sans">{act.description}</p>

                              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-[10px] text-slate-300 bg-bg-dark/50 p-3 rounded-lg border border-white/5">
                                <div><strong>Cost:</strong> {act.cost}</div>
                                <div><strong>Transport:</strong> {act.transport}</div>
                                <div><strong>Walk Gap:</strong> {act.walkingDistance}</div>
                                <div className="text-right no-print">
                                  <button
                                    onClick={() => {
                                      setMapRouteDay(day.dayNumber);
                                      setActiveTab('map');
                                    }}
                                    className="text-[9px] text-gold-accent hover:underline font-semibold"
                                  >
                                    Track Pin &rarr;
                                  </button>
                                </div>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </motion.div>
            )}

            {/* MAP VIEW TAB */}
            {activeTab === 'map' && (
              <motion.div
                key="map"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-4 text-left"
              >
                {/* Map Filters */}
                <div className="flex flex-wrap items-center justify-between gap-4 bg-surface-dark p-4 rounded-xl border border-white/8">
                  <div className="space-y-1">
                    <h4 className="text-xs font-semibold uppercase tracking-widest text-white">Route Filter</h4>
                    <p className="text-[10px] text-muted-slate">Toggle coordinates for attractions or daily paths.</p>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => setMapRouteDay('all')}
                      className={`px-3 py-1.5 rounded text-[10px] font-semibold uppercase tracking-wider border transition-all ${
                        mapRouteDay === 'all'
                          ? 'border-gold-accent bg-gold-accent/15 text-gold-accent'
                          : 'border-white/5 bg-bg-dark text-muted-slate hover:text-white'
                      }`}
                    >
                      All Attractions
                    </button>
                    {plan.itinerary.map((day) => (
                      <button
                        key={day.dayNumber}
                        onClick={() => setMapRouteDay(day.dayNumber)}
                        className={`px-3 py-1.5 rounded text-[10px] font-semibold uppercase tracking-wider border transition-all ${
                          mapRouteDay === day.dayNumber
                            ? 'border-gold-accent bg-gold-accent/15 text-gold-accent'
                            : 'border-white/5 bg-bg-dark text-muted-slate hover:text-white'
                        }`}
                      >
                        Day {day.dayNumber} path
                      </button>
                    ))}
                  </div>
                </div>

                {/* Leaflet Map Component */}
                <LeafletMap 
                  markers={getMapMarkers()} 
                  showRoute={mapRouteDay !== 'all'} 
                  height="480px"
                />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

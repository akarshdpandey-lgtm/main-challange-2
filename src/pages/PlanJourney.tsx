import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Sparkles, Sliders, DollarSign, Users, Globe, BookOpen, Compass, ChevronRight, Clock, MapPin, Accessibility } from 'lucide-react';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { generateTravelPlan } from '../services/gemini';
import type { TravelPlan } from '../types';
import { toast } from 'react-hot-toast';

// Zod Validation Schema
const schema = z.object({
  destination: z.string().min(1, 'Please enter a destination city or country.'),
  duration: z.number().min(1).max(7),
  currency: z.string(),
  budget: z.enum(['budget', 'mid-range', 'luxury']),
  travelStyle: z.enum(['solo', 'couple', 'family', 'group']),
  interests: z.array(z.string()).min(1, 'Please select at least one interest to customize your trip.'),
  accessibility: z.boolean()
});

type FormValues = z.infer<typeof schema>;

const interestList = [
  'History', 'Food', 'Nature', 'Architecture', 'Photography', 
  'Adventure', 'Markets', 'Culture', 'Museums', 'Temples', 
  'Art', 'Music', 'Nightlife'
];

export const PlanJourney: React.FC = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [loading, setLoading] = useState(false);
  const [loadingStep, setLoadingStep] = useState(0);
  const [recentJourneys, setRecentJourneys] = useState<TravelPlan[]>([]);

  // Pull initial destination from query if passed (e.g. from trending chips)
  const initialDest = searchParams.get('dest') || '';

  const { control, handleSubmit, register, setValue, formState: { errors } } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      destination: initialDest,
      duration: 3,
      currency: 'USD',
      budget: 'mid-range',
      travelStyle: 'solo',
      interests: ['History', 'Food', 'Culture'],
      accessibility: false
    }
  });

  // Sync destination if query changes
  useEffect(() => {
    if (initialDest) {
      setValue('destination', initialDest);
    }
  }, [initialDest, setValue]);

  // Load recent searches from localStorage on mount
  useEffect(() => {
    const stored = localStorage.getItem('aetheris_recent_journeys');
    if (stored) {
      try {
        setRecentJourneys(JSON.parse(stored).slice(0, 3));
      } catch (e) {
        console.warn('Failed to parse recent journeys:', e);
      }
    }
  }, []);

  // Loading screen simulated steps for immersive feeling
  const loadingMessages = [
    'Initializing Aetheris AI engine...',
    'Analyzing regional cultural archives...',
    'Sieving historical timelines and UNESCO databases...',
    'Curating local hidden gems and artisan spotlights...',
    'Mapping travel coordinates and walking intervals...',
    'Drafting custom editorial chronicles and narratives...',
    'Finalizing travel blueprint...'
  ];

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout> | undefined;
    if (loading) {
      const runLoadingSteps = () => {
        setLoadingStep((prev) => {
          if (prev < loadingMessages.length - 1) {
            timer = setTimeout(runLoadingSteps, 1200);
            return prev + 1;
          }
          return prev;
        });
      };
      timer = setTimeout(runLoadingSteps, 1200);
    }
    return () => {
      if (timer) clearTimeout(timer);
    };
  }, [loading]);


  const onSubmit = async (data: FormValues) => {
    setLoading(true);
    setLoadingStep(0);

    try {
      const plan = await generateTravelPlan(data);
      
      // Save to recent journeys list in localStorage
      const stored = localStorage.getItem('aetheris_recent_journeys');
      let currentList: TravelPlan[] = [];
      if (stored) {
        try {
          currentList = JSON.parse(stored);
        } catch (e) {}
      }
      
      // Prevent duplicates by removing previous instances of the same destination name
      const filteredList = currentList.filter(
        item => item.destinationName.toLowerCase() !== plan.destinationName.toLowerCase()
      );
      
      const newList = [plan, ...filteredList].slice(0, 10);
      localStorage.setItem('aetheris_recent_journeys', JSON.stringify(newList));
      
      // Navigate to results
      navigate('/result', { state: { plan } });
    } catch (error) {
      console.error(error);
      toast.error('Could not compile itinerary. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleRecentClick = (plan: TravelPlan) => {
    navigate('/result', { state: { plan } });
  };

  return (
    <div className="relative min-h-screen bg-bg-dark pt-28 pb-16 px-6 max-w-4xl mx-auto flex flex-col">
      <AnimatePresence mode="wait">
        {loading ? (
          /* IMMERSIVE AI LOADER */
          <motion.div
            key="loader"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex-1 flex flex-col items-center justify-center space-y-8 py-20 text-center"
          >
            {/* Spinning Mandala Loader */}
            <div className="relative w-28 h-28 flex items-center justify-center">
              <div className="absolute inset-0 rounded-full border-2 border-dashed border-gold-accent/20 animate-spin" style={{ animationDuration: '10s' }}></div>
              <div className="absolute w-20 h-20 rounded-full border border-gold-accent/40 animate-spin" style={{ animationDuration: '6s', animationDirection: 'reverse' }}></div>
              <Compass className="w-10 h-10 text-gold-accent animate-pulse" />
            </div>

            <div className="space-y-3 max-w-md">
              <span className="text-[10px] tracking-[0.3em] font-semibold text-gold-accent uppercase">Aetheris Synthesis</span>
              <h3 className="text-xl sm:text-2xl font-serif text-white h-8 overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={loadingStep}
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -20, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="block italic"
                  >
                    {loadingMessages[loadingStep]}
                  </motion.span>
                </AnimatePresence>
              </h3>
              <p className="text-[11px] text-muted-slate leading-relaxed">
                Synthesizing coordinates, historical conservation notes, local artisan centers, and daily timelines. This may take a moment.
              </p>
            </div>

            {/* Immersive Loading Bar */}
            <div className="w-64 h-[2px] bg-white/5 rounded-full overflow-hidden relative">
              <motion.div
                initial={{ width: '0%' }}
                animate={{ width: `${((loadingStep + 1) / loadingMessages.length) * 100}%` }}
                transition={{ duration: 0.8 }}
                className="h-full bg-gold-accent"
              />
            </div>
          </motion.div>
        ) : (
          /* TRAVEL WIZARD FORM */
          <motion.div
            key="wizard"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            className="space-y-8 flex-1"
          >
            {/* Back to Home Header */}
            <div className="flex items-center gap-3">
              <button
                onClick={() => navigate('/')}
                className="p-2 rounded-lg border border-white/5 bg-white/5 text-muted-slate hover:text-white transition-colors"
                aria-label="Back to home"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <div>
                <span className="text-[9px] tracking-widest text-gold-accent uppercase font-semibold">Itinerary Architect</span>
                <h2 className="text-2xl sm:text-4xl font-serif text-white">Plan Your Journey</h2>
              </div>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 bg-surface-dark border border-white/8 rounded-2xl p-6 sm:p-8 shadow-2xl">
              {/* Destination & Duration Row */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Destination */}
                <div className="space-y-2 text-left">
                  <label className="text-xs font-semibold uppercase tracking-wider text-white flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-gold-accent" />
                    Where to?
                  </label>
                  <input
                    type="text"
                    {...register('destination')}
                    placeholder="Enter city, region or country (e.g. Kyoto, Paris...)"
                    className="w-full px-4 py-3 bg-bg-dark rounded-xl border border-white/8 focus:border-gold-accent focus:outline-none text-sm text-white placeholder-white/20 transition-all font-sans"
                  />
                  {errors.destination && (
                    <p className="text-[11px] text-rose-400 font-medium">{errors.destination.message}</p>
                  )}
                </div>

                {/* Duration Slider */}
                <div className="space-y-2 text-left">
                  <label className="text-xs font-semibold uppercase tracking-wider text-white flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-gold-accent" />
                    Duration
                  </label>
                  <Controller
                    control={control}
                    name="duration"
                    render={({ field }) => (
                      <div className="space-y-3 pt-2">
                        <input
                          type="range"
                          min="1"
                          max="7"
                          value={field.value}
                          onChange={(e) => field.onChange(parseInt(e.target.value))}
                          className="w-full h-1 bg-white/5 rounded-lg appearance-none cursor-pointer accent-gold-accent"
                        />
                        <div className="flex items-center justify-between text-xs text-muted-slate font-sans">
                          <span>1 Day</span>
                          <span className="text-white font-semibold">{field.value} {field.value === 1 ? 'Day' : 'Days'}</span>
                          <span>7 Days</span>
                        </div>
                      </div>
                    )}
                  />
                </div>
              </div>

              {/* Currency & Budget & Style Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                {/* Currency */}
                <div className="space-y-2 text-left">
                  <label className="text-xs font-semibold uppercase tracking-wider text-white flex items-center gap-1.5">
                    <Globe className="w-3.5 h-3.5 text-gold-accent" />
                    Currency
                  </label>
                  <select
                    {...register('currency')}
                    className="w-full px-4 py-3 bg-bg-dark rounded-xl border border-white/8 focus:border-gold-accent focus:outline-none text-sm text-white transition-all font-sans"
                  >
                    <option value="USD">USD ($)</option>
                    <option value="EUR">EUR (€)</option>
                    <option value="JPY">JPY (¥)</option>
                    <option value="GBP">GBP (£)</option>
                    <option value="CAD">CAD (C$)</option>
                    <option value="AUD">AUD (A$)</option>
                  </select>
                </div>

                {/* Budget */}
                <div className="space-y-2 text-left">
                  <label className="text-xs font-semibold uppercase tracking-wider text-white flex items-center gap-1.5">
                    <DollarSign className="w-3.5 h-3.5 text-gold-accent" />
                    Budget Level
                  </label>
                  <select
                    {...register('budget')}
                    className="w-full px-4 py-3 bg-bg-dark rounded-xl border border-white/8 focus:border-gold-accent focus:outline-none text-sm text-white transition-all font-sans"
                  >
                    <option value="budget">Budget</option>
                    <option value="mid-range">Mid-range</option>
                    <option value="luxury">Luxury</option>
                  </select>
                </div>

                {/* Travel Style */}
                <div className="space-y-2 text-left">
                  <label className="text-xs font-semibold uppercase tracking-wider text-white flex items-center gap-1.5">
                    <Users className="w-3.5 h-3.5 text-gold-accent" />
                    Travel Style
                  </label>
                  <select
                    {...register('travelStyle')}
                    className="w-full px-4 py-3 bg-bg-dark rounded-xl border border-white/8 focus:border-gold-accent focus:outline-none text-sm text-white transition-all font-sans"
                  >
                    <option value="solo">Solo Traveler</option>
                    <option value="couple">Couple</option>
                    <option value="family">Family Mode</option>
                    <option value="group">Group / Friends</option>
                  </select>
                </div>
              </div>

              {/* Interests Multi-Select Chips */}
              <div className="space-y-2 text-left">
                <label className="text-xs font-semibold uppercase tracking-wider text-white flex items-center gap-1.5">
                  <Sliders className="w-3.5 h-3.5 text-gold-accent" />
                  Tailored Interests
                </label>
                <p className="text-[11px] text-muted-slate">Select the themes you want the AI to emphasize when creating your itinerary.</p>
                <Controller
                  control={control}
                  name="interests"
                  render={({ field }) => (
                    <div className="flex flex-wrap gap-2 pt-2">
                      {interestList.map((interest) => {
                        const isSelected = field.value.includes(interest);
                        return (
                          <button
                            type="button"
                            key={interest}
                            onClick={() => {
                              if (isSelected) {
                                field.onChange(field.value.filter((i) => i !== interest));
                              } else {
                                field.onChange([...field.value, interest]);
                              }
                            }}
                            className={`px-4 py-1.5 text-xs font-medium rounded-full border transition-all duration-200 ${
                              isSelected
                                ? 'border-gold-accent bg-gold-accent/15 text-gold-accent'
                                : 'border-white/5 hover:border-white/10 text-muted-slate hover:text-white bg-bg-dark'
                            }`}
                          >
                            {interest}
                          </button>
                        );
                      })}
                    </div>
                  )}
                />
                {errors.interests && (
                  <p className="text-[11px] text-rose-400 font-medium pt-1">{errors.interests.message}</p>
                )}
              </div>

              {/* Accessibility Checkbox */}
              <div className="flex items-center gap-3 pt-3 border-t border-white/5 text-left">
                <Controller
                  control={control}
                  name="accessibility"
                  render={({ field }) => (
                    <input
                      type="checkbox"
                      id="accessibility-check"
                      checked={field.value}
                      onChange={(e) => field.onChange(e.target.checked)}
                      className="w-4.5 h-4.5 text-gold-accent focus:ring-gold-accent border-white/8 bg-bg-dark rounded cursor-pointer"
                    />
                  )}
                />
                <label htmlFor="accessibility-check" className="text-xs font-medium text-white cursor-pointer select-none flex items-center gap-1.5">
                  <Accessibility className="w-4 h-4 text-gold-accent" />
                  Prioritize wheelchair accessibility &amp; flat paths
                </label>
              </div>

              {/* Submit Button */}
              <div className="pt-4">
                <button
                  type="submit"
                  className="w-full py-3.5 rounded-xl text-sm tracking-widest font-semibold uppercase bg-gold-accent hover:bg-gold-hover text-bg-dark flex items-center justify-center gap-2 transition-all duration-300 shadow-lg hover:scale-[1.01] active:scale-95 animate-gold-glow"
                >
                  <Sparkles className="w-4.5 h-4.5 fill-current" />
                  Generate Journey Chronicle
                </button>
              </div>
            </form>

            {/* Recent searches history banner */}
            {recentJourneys.length > 0 && (
              <div className="space-y-4 pt-4 text-left">
                <h4 className="text-xs font-semibold uppercase tracking-widest text-white flex items-center gap-2">
                  <BookOpen className="w-4 h-4 text-gold-accent" />
                  Recent Travel Chronicles
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {recentJourneys.map((plan) => (
                    <button
                      key={plan.destinationName}
                      onClick={() => handleRecentClick(plan)}
                      className="group flex flex-col text-left p-4 rounded-xl border border-white/5 bg-card-dark hover:border-gold-accent/25 hover:bg-surface-dark transition-all duration-200 shadow-md"
                    >
                      <span className="text-xs font-semibold text-white tracking-wide group-hover:text-gold-accent transition-colors">
                        {plan.destinationName}, {plan.country}
                      </span>
                      <span className="text-[10px] text-muted-slate mt-1 italic line-clamp-1">
                        {plan.tagline}
                      </span>
                      <span className="flex items-center gap-1 text-[9px] text-gold-accent font-semibold tracking-wider uppercase mt-3 group-hover:gap-2 transition-all">
                        View Chronicle <ChevronRight className="w-3 h-3" />
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

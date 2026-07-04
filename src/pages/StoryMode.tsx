import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { ArrowLeft, Compass } from 'lucide-react';

import type { TravelPlan } from '../types';
import { AudioNarrator } from '../components/AudioNarrator';
import { getOfflinePlan } from '../services/mockData';


type StorySectionKey = 'history' | 'culture' | 'legends' | 'architecture' | 'foodStories' | 'traditionalLife' | 'folklore' | 'importantPersonalities';

interface SectionConfig {
  key: StorySectionKey;
  label: string;
  emoji: string;
}

const sectionsList: SectionConfig[] = [
  { key: 'history', label: 'Historical Rise', emoji: '🏛️' },
  { key: 'culture', label: 'Cultural Soul', emoji: '🍵' },
  { key: 'legends', label: 'Myth & Legends', emoji: '🐉' },
  { key: 'architecture', label: 'Architectural Craft', emoji: '🪵' },
  { key: 'foodStories', label: 'Culinary Lore', emoji: '🍜' },
  { key: 'traditionalLife', label: 'Traditional Ways', emoji: '🏡' },
  { key: 'folklore', label: 'Local Folklore', emoji: '🦊' },
  { key: 'importantPersonalities', label: 'Key Figures', emoji: '✨' },
];

export const StoryMode: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [plan, setPlan] = useState<TravelPlan | null>(null);
  const [activeSection, setActiveSection] = useState<StorySectionKey>('history');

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
  }, [location.state]);

  if (!plan) return null;

  const currentStorySegment = plan.travelStory[activeSection];
  const sectionLabel = sectionsList.find(s => s.key === activeSection)?.label || 'Chronicle';

  return (
    <div className="relative min-h-screen bg-bg-dark pt-28 pb-16 px-6">
      <div className="max-w-4xl mx-auto space-y-8 flex flex-col md:flex-row gap-8 items-start">
        {/* LEFT COLUMN: Section Directory */}
        <div className="w-full md:w-64 space-y-4 shrink-0 no-print">
          <button
            onClick={() => navigate('/result', { state: { plan } })}
            className="flex items-center gap-2 text-xs font-semibold tracking-wider uppercase text-muted-slate hover:text-white transition-colors pb-2 border-b border-white/5 w-full text-left"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Dashboard
          </button>

          <div className="space-y-1">
            <span className="text-[9px] tracking-widest text-gold-accent uppercase font-semibold">Narrative Vault</span>
            <h4 className="text-sm font-semibold text-white tracking-wide font-sans">Story Chapters</h4>
          </div>

          <div className="flex md:flex-col gap-2 overflow-x-auto md:overflow-x-visible pb-2 md:pb-0 scrollbar-none">
            {sectionsList.map((sec) => (
              <button
                key={sec.key}
                onClick={() => setActiveSection(sec.key)}
                className={`flex items-center gap-2.5 px-4 py-3 text-xs tracking-wider uppercase font-semibold rounded-lg border text-left shrink-0 transition-all ${
                  activeSection === sec.key
                    ? 'border-gold-accent/40 bg-gold-accent/10 text-gold-accent font-medium shadow-md'
                    : 'border-white/5 bg-surface-dark text-muted-slate hover:text-white hover:border-white/10'
                }`}
              >
                <span>{sec.emoji}</span>
                <span>{sec.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* RIGHT COLUMN: Reading Room */}
        <div className="flex-1 space-y-6 w-full text-left">
          {/* Active section header info */}
          <div className="p-6 rounded-2xl border border-white/8 bg-surface-dark relative overflow-hidden">
            <div className="absolute right-0 top-0 w-48 h-48 bg-[radial-gradient(circle_at_top_right,rgba(212,175,55,0.08),transparent_70%)] pointer-events-none" />
            
            <div className="space-y-2">
              <span className="text-[9px] tracking-widest text-gold-accent uppercase font-semibold flex items-center gap-1">
                <Compass className="w-3.5 h-3.5" />
                {plan.destinationName} Travel Story
              </span>
              <h2 className="text-2xl sm:text-3xl font-serif text-white tracking-wide">
                {currentStorySegment.title}
              </h2>
              <p className="text-[10px] text-muted-slate font-sans uppercase tracking-widest italic">
                Chapter: {sectionLabel}
              </p>
            </div>
          </div>

          {/* Core text reading board */}
          <div className="p-8 rounded-2xl border border-white/8 bg-surface-dark/40 shadow-2xl leading-relaxed text-slate-200 text-sm sm:text-base space-y-6 font-serif">
            {/* Drop Cap Simulation */}
            <p className="first-letter:text-5xl first-letter:font-serif first-letter:font-bold first-letter:text-gold-accent first-letter:float-left first-letter:mr-3 first-letter:mt-1.5 first-letter:leading-none text-justify whitespace-pre-line leading-loose text-slate-100">
              {currentStorySegment.narrative}
            </p>
          </div>

          {/* Interactive Voice Player panel */}
          <AudioNarrator 
            textToSpeak={currentStorySegment.narrative} 
            title={currentStorySegment.title}
          />
        </div>
      </div>
    </div>
  );
};

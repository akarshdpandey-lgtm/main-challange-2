import React, { useState, useEffect } from 'react';
import { X, Key, Trash2, Sliders, Eye, EyeOff } from 'lucide-react';

import { hasGeminiApiKey, getGeminiApiKey, saveGeminiApiKey, clearGeminiApiKey } from '../services/gemini';
import { toast } from 'react-hot-toast';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({ isOpen, onClose }) => {
  const [apiKey, setApiKey] = useState('');
  const [showKey, setShowKey] = useState(false);
  const [ttsSpeed, setTtsSpeed] = useState(1);
  const [hasKey, setHasKey] = useState(false);

  useEffect(() => {
    if (isOpen) {
      const key = getGeminiApiKey() || '';
      setApiKey(key);
      setHasKey(hasGeminiApiKey());
      
      const storedSpeed = localStorage.getItem('tts_speed');
      if (storedSpeed) {
        setTtsSpeed(parseFloat(storedSpeed));
      }
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleSaveKey = (e: React.FormEvent) => {
    e.preventDefault();
    if (apiKey.trim()) {
      saveGeminiApiKey(apiKey.trim());
      setHasKey(true);
      toast.success('Gemini API Key saved successfully!', {
        icon: '🔑',
        style: {
          background: '#151A22',
          color: '#FFF',
          border: '1px solid rgba(255, 255, 255, 0.08)'
        }
      });
    } else {
      clearGeminiApiKey();
      setHasKey(false);
      toast.success('Gemini API Key removed. Using fallbacks.', {
        icon: '⚠️',
        style: {
          background: '#151A22',
          color: '#FFF',
          border: '1px solid rgba(255, 255, 255, 0.08)'
        }
      });
    }
  };

  const handleClearHistory = () => {
    if (window.confirm('Are you sure you want to delete all saved journeys? This cannot be undone.')) {
      localStorage.removeItem('aetheris_recent_journeys');
      localStorage.removeItem('aetheris_bookmarked_journeys');
      toast.success('Saved history cleared.', {
        icon: '🗑️',
        style: {
          background: '#151A22',
          color: '#FFF',
          border: '1px solid rgba(255, 255, 255, 0.08)'
        }
      });
      // Force reload to update UI
      setTimeout(() => window.location.reload(), 800);
    }
  };

  const handleSpeedChange = (speed: number) => {
    setTtsSpeed(speed);
    localStorage.setItem('tts_speed', speed.toString());
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
      <div className="relative w-full max-w-md overflow-hidden rounded-xl border border-white/85/10 glass-panel animate-fade-in-up">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/8">
          <h3 className="text-xl font-medium tracking-wide text-white font-serif flex items-center gap-2">
            <Sliders className="w-5 h-5 text-gold-accent" />
            Preferences <span className="serif-italics text-gold-accent">&amp;</span> Keys
          </h3>
          <button 
            onClick={onClose}
            className="p-1 text-muted-slate hover:text-white transition-colors duration-150 rounded-lg hover:bg-white/5"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* API Key Form */}
          <form onSubmit={handleSaveKey} className="space-y-3">
            <div className="flex items-center justify-between">
              <label className="text-sm font-medium text-white flex items-center gap-2">
                <Key className="w-4 h-4 text-gold-accent" />
                Gemini API Key
              </label>
              {hasKey && (
                <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                  Active
                </span>
              )}
            </div>
            
            <p className="text-xs text-muted-slate leading-relaxed">
              Required for live custom destination generation. If no key is provided, the planner loads curated offline itineraries.
            </p>

            <div className="relative flex items-center mt-1">
              <input
                type={showKey ? 'text' : 'password'}
                value={apiKey}
                onChange={(e) => setApiKey(e.target.value)}
                placeholder="AIzaSy..."
                className="w-full px-4 py-2.5 pr-10 text-sm bg-bg-dark rounded-lg border border-white/8 focus:border-gold-accent focus:outline-none text-white placeholder-white/20 transition-all"
              />
              <button
                type="button"
                onClick={() => setShowKey(!showKey)}
                className="absolute right-3 text-muted-slate hover:text-white transition-colors"
              >
                {showKey ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>

            <div className="flex justify-end pt-1">
              <button
                type="submit"
                className="px-4 py-2 text-xs font-semibold bg-gold-accent hover:bg-gold-hover text-bg-dark rounded-lg transition-all duration-200 shadow-md font-sans"
              >
                Save API Key
              </button>
            </div>
          </form>

          {/* Divider */}
          <div className="border-t border-white/8"></div>

          {/* Audio Settings */}
          <div className="space-y-3">
            <label className="text-sm font-medium text-white flex items-center gap-2">
              <Sliders className="w-4 h-4 text-gold-accent" />
              Story Narrator Speed
            </label>
            <p className="text-xs text-muted-slate">
              Adjust the speaking pace for the AI narrative voice inside Story Mode.
            </p>
            <div className="flex gap-2 pt-1">
              {[0.8, 1, 1.2, 1.5].map((speed) => (
                <button
                  key={speed}
                  onClick={() => handleSpeedChange(speed)}
                  className={`flex-1 py-1.5 text-xs font-semibold rounded-lg border transition-all duration-150 ${
                    ttsSpeed === speed
                      ? 'border-gold-accent bg-gold-accent/10 text-gold-accent'
                      : 'border-white/8 hover:border-white/20 text-muted-slate hover:text-white bg-bg-dark/50'
                  }`}
                >
                  {speed === 1 ? 'Normal' : `${speed}x`}
                </button>
              ))}
            </div>
          </div>

          {/* Divider */}
          <div className="border-t border-white/8"></div>

          {/* Clear Storage */}
          <div className="space-y-3">
            <label className="text-sm font-medium text-white flex items-center gap-2">
              <Trash2 className="w-4 h-4 text-rose-400" />
              Reset Cache &amp; History
            </label>
            <p className="text-xs text-muted-slate">
              Permanently clear your cached searches, favorited attractions, and recent itineraries.
            </p>
            <button
              onClick={handleClearHistory}
              className="w-full flex items-center justify-center gap-2 py-2.5 text-xs font-semibold text-rose-400 hover:text-white border border-rose-500/25 hover:bg-rose-500/10 rounded-lg transition-all duration-200"
            >
              <Trash2 className="w-4 h-4" />
              Wipe Saved Journeys
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

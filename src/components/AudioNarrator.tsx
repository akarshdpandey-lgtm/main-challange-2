import React, { useState, useEffect, useRef } from 'react';
import { Play, Pause, Square, Volume2, Sliders, ChevronDown } from 'lucide-react';
import { toast } from 'react-hot-toast';

interface AudioNarratorProps {
  textToSpeak: string;
  title: string;
}

export const AudioNarrator: React.FC<AudioNarratorProps> = ({ textToSpeak, title }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [selectedVoice, setSelectedVoice] = useState<string>('');
  const [speed, setSpeed] = useState<number>(1);
  const [pitch] = useState<number>(1);
  const [showVoiceSelect, setShowVoiceSelect] = useState(false);


  const synthRef = useRef<SpeechSynthesis | null>(null);
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);

  useEffect(() => {
    if (typeof window !== 'undefined' && window.speechSynthesis) {
      synthRef.current = window.speechSynthesis;
      
      // Load voices
      const loadVoices = () => {
        const availableVoices = window.speechSynthesis.getVoices();
        // Filter English voices or general voices
        const filtered = availableVoices.filter(v => v.lang.startsWith('en') || v.lang.startsWith('it') || v.lang.startsWith('fr') || v.lang.startsWith('ja'));
        setVoices(filtered.length > 0 ? filtered : availableVoices);
        
        // Pick default
        const defaultVoice = filtered.find(v => v.default || v.name.includes('Google') || v.name.includes('Natural')) || filtered[0] || availableVoices[0];
        if (defaultVoice) {
          setSelectedVoice(defaultVoice.name);
        }
      };

      loadVoices();
      if (window.speechSynthesis.onvoiceschanged !== undefined) {
        window.speechSynthesis.onvoiceschanged = loadVoices;
      }

      // Check stored TTS speed
      const storedSpeed = localStorage.getItem('tts_speed');
      if (storedSpeed) {
        setSpeed(parseFloat(storedSpeed));
      }
    }

    return () => {
      if (synthRef.current) {
        synthRef.current.cancel();
      }
    };
  }, []);

  // Sync speed change from settings modal
  useEffect(() => {
    const handleStorageChange = () => {
      const storedSpeed = localStorage.getItem('tts_speed');
      if (storedSpeed) {
        setSpeed(parseFloat(storedSpeed));
      }
    };
    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  const handlePlay = () => {
    if (!synthRef.current) {
      toast.error('Web Speech API is not supported in your browser.');
      return;
    }

    if (isPaused) {
      synthRef.current.resume();
      setIsPaused(false);
      setIsPlaying(true);
      return;
    }

    // Cancel current reading
    synthRef.current.cancel();

    // Clean text: strip HTML and clean spacing
    const cleanText = textToSpeak.replace(/<[^>]*>/g, '');

    const utterance = new SpeechSynthesisUtterance(cleanText);
    
    // Set chosen voice
    if (selectedVoice) {
      const voiceObj = voices.find(v => v.name === selectedVoice);
      if (voiceObj) utterance.voice = voiceObj;
    }

    utterance.rate = speed;
    utterance.pitch = pitch;

    utterance.onend = () => {
      setIsPlaying(false);
      setIsPaused(false);
    };

    utterance.onerror = (e) => {
      console.error('Speech synthesis error:', e);
      setIsPlaying(false);
      setIsPaused(false);
    };

    utteranceRef.current = utterance;
    synthRef.current.speak(utterance);
    setIsPlaying(true);
    setIsPaused(false);
  };

  const handlePause = () => {
    if (synthRef.current && isPlaying) {
      synthRef.current.pause();
      setIsPaused(true);
      setIsPlaying(false);
    }
  };

  const handleStop = () => {
    if (synthRef.current) {
      synthRef.current.cancel();
      setIsPlaying(false);
      setIsPaused(false);
    }
  };

  const activeVoiceLabel = voices.find(v => v.name === selectedVoice)?.name || 'Default System Voice';

  return (
    <div className="flex flex-col md:flex-row items-center justify-between gap-4 p-4 rounded-xl border border-white/8 bg-surface-dark/90 backdrop-blur-md shadow-2xl no-print">
      {/* Track Label */}
      <div className="flex items-center gap-3">
        <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-gold-accent/10 border border-gold-accent/20">
          <Volume2 className="w-5 h-5 text-gold-accent animate-pulse" />
        </div>
        <div className="text-left">
          <p className="text-[10px] uppercase tracking-widest text-muted-slate">Now Narrating</p>
          <h5 className="text-xs font-semibold text-white max-w-[200px] truncate">{title}</h5>
        </div>
      </div>

      {/* Control Buttons */}
      <div className="flex items-center gap-3">
        <button
          onClick={handleStop}
          disabled={!isPlaying && !isPaused}
          className="p-2.5 rounded-lg border border-white/8 bg-bg-dark text-muted-slate hover:text-white hover:border-white/20 disabled:opacity-30 disabled:pointer-events-none transition-all"
          title="Stop"
        >
          <Square className="w-4 h-4 fill-current" />
        </button>

        {isPlaying ? (
          <button
            onClick={handlePause}
            className="p-3 rounded-full bg-gold-accent text-bg-dark hover:bg-gold-hover shadow-lg hover:scale-105 active:scale-95 transition-all"
            title="Pause"
          >
            <Pause className="w-5 h-5 fill-current" />
          </button>
        ) : (
          <button
            onClick={handlePlay}
            className="p-3 rounded-full bg-gold-accent text-bg-dark hover:bg-gold-hover shadow-lg hover:scale-105 active:scale-95 transition-all animate-gold-glow"
            title="Play Narration"
          >
            <Play className="w-5 h-5 fill-current" />
          </button>
        )}
      </div>

      {/* Preferences (Voice & Speed) */}
      <div className="flex items-center gap-4 text-xs">
        {/* Voice Selector */}
        <div className="relative">
          <button
            onClick={() => setShowVoiceSelect(!showVoiceSelect)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-white/8 bg-bg-dark hover:bg-white/5 text-muted-slate hover:text-white transition-all text-[11px]"
          >
            <span className="max-w-[120px] truncate">{activeVoiceLabel.split(' (')[0]}</span>
            <ChevronDown className="w-3.5 h-3.5" />
          </button>
          
          {showVoiceSelect && (
            <div className="absolute right-0 bottom-full mb-2 w-64 max-h-48 overflow-y-auto rounded-lg border border-white/8 bg-card-dark shadow-2xl z-50 py-1">
              {voices.map((voice) => (
                <button
                  key={voice.name}
                  onClick={() => {
                    setSelectedVoice(voice.name);
                    setShowVoiceSelect(false);
                    if (isPlaying || isPaused) {
                      // Restart narration with new voice
                      setTimeout(() => handlePlay(), 100);
                    }
                  }}
                  className={`w-full text-left px-3 py-2 text-[11px] hover:bg-white/5 transition-colors ${
                    selectedVoice === voice.name ? 'text-gold-accent bg-gold-accent/5 font-medium' : 'text-muted-slate'
                  }`}
                >
                  {voice.name} [{voice.lang}]
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Speed Slider */}
        <div className="flex items-center gap-2">
          <Sliders className="w-3.5 h-3.5 text-muted-slate" />
          <span className="text-[10px] text-muted-slate">Speed:</span>
          <select
            value={speed}
            onChange={(e) => {
              const val = parseFloat(e.target.value);
              setSpeed(val);
              localStorage.setItem('tts_speed', val.toString());
              if (isPlaying || isPaused) {
                setTimeout(() => handlePlay(), 100);
              }
            }}
            className="px-2 py-1 bg-bg-dark border border-white/8 rounded-lg text-white text-[11px] focus:outline-none focus:border-gold-accent"
          >
            <option value="0.75">0.75x</option>
            <option value="1">1.0x</option>
            <option value="1.25">1.25x</option>
            <option value="1.5">1.5x</option>
          </select>
        </div>
      </div>
    </div>
  );
};

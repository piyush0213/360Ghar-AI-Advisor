import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Search, Sparkles, ArrowRight, Building, MapPin, Sun } from 'lucide-react';

const SUGGESTED_PROMPTS = [
  { label: 'Family home near schools', icon: <Building size={16} /> },
  { label: 'Investment near metro', icon: <MapPin size={16} /> },
  { label: 'Luxury appt with sunlight', icon: <Sun size={16} /> },
];

export default function HeroSearch({ onSearch, loading }) {
  const [input, setInput] = useState('');
  const [focused, setFocused] = useState(false);
  const inputRef = useRef(null);

  useEffect(() => {
    const timer = setTimeout(() => inputRef.current?.focus(), 800);
    return () => clearTimeout(timer);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (input.trim() && !loading) onSearch(input.trim());
  };

  const handlePromptClick = (prompt) => {
    setInput(prompt);
    onSearch(prompt);
  };

  return (
    <section className="relative min-h-[85vh] flex flex-col items-center justify-center overflow-x-hidden py-24 px-4 sm:px-6">
      {/* Animated Background Blobs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div 
          animate={{ scale: [1, 1.1, 1], opacity: [0.3, 0.5, 0.3] }} 
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-20 -right-20 w-[40rem] h-[40rem] rounded-full bg-emerald-100/40 blur-3xl" 
        />
        <motion.div 
          animate={{ scale: [1, 1.2, 1], opacity: [0.4, 0.6, 0.4] }} 
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -bottom-32 -left-20 w-[30rem] h-[30rem] rounded-full bg-emerald-50/60 blur-3xl" 
        />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative z-10 w-full max-w-5xl mx-auto flex flex-col items-center gap-10"
      >
        {/* Brand Badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/90 backdrop-blur-md border border-emerald-200/50 shadow-sm"
        >
          <Sparkles size={16} className="text-emerald-600" />
          <span className="text-sm font-bold text-emerald-800 tracking-wide uppercase">The Future of Real Estate</span>
        </motion.div>

        {/* Headlines and Text */}
        <div className="flex flex-col items-center gap-6 text-center">
          <h1 className="text-4xl sm:text-5xl md:text-7xl font-extrabold tracking-tight text-gray-900 leading-tight" style={{ fontFamily: "'Playfair Display', serif" }}>
            Find Your Perfect
            <br className="hidden sm:block" />
            <span className="bg-gradient-to-r from-emerald-600 to-emerald-400 bg-clip-text text-transparent ml-2 sm:ml-0">
              Home in Gurgaon
            </span>
          </h1>

          <p className="text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Describe your dream home naturally. Our AI matches your lifestyle, budget, and exact preferences to the perfect property.
          </p>
        </div>

        {/* Search Bar Container */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="w-full max-w-3xl"
        >
          <form
            onSubmit={handleSubmit}
            className={`relative flex flex-col sm:flex-row items-center bg-white/95 backdrop-blur-xl rounded-2xl border-2 transition-all duration-300 shadow-2xl p-2 gap-2 sm:gap-0 ${
              focused ? 'border-emerald-400 shadow-emerald-200/50 scale-[1.02]' : 'border-gray-200 shadow-gray-200/50 scale-100'
            }`}
          >
            <div className="hidden sm:flex pl-4 pr-2">
              <Search size={24} className={focused ? 'text-emerald-500' : 'text-gray-400'} />
            </div>
            
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onFocus={() => setFocused(true)}
              onBlur={() => setFocused(false)}
              placeholder="e.g. 3BHK in Sector 57 under 1.2 Cr..."
              className="flex-1 w-full min-w-0 py-4 px-4 sm:px-2 text-lg sm:text-xl bg-transparent outline-none text-gray-800 placeholder-gray-400 font-medium truncate text-center sm:text-left"
              disabled={loading}
            />
            
            <button
              type="submit"
              disabled={!input.trim() || loading}
              className="w-full sm:w-auto px-8 py-4 rounded-xl bg-emerald-600 text-white font-bold flex items-center justify-center gap-2 hover:bg-emerald-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 shadow-md hover:shadow-xl"
            >
              {loading ? (
                <div className="typing-indicator !p-0">
                  <span /><span /><span />
                </div>
              ) : (
                <>
                  <span className="text-lg">Search</span>
                  <ArrowRight size={20} />
                </>
              )}
            </button>
          </form>
        </motion.div>

        {/* Suggested Prompts */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="flex flex-wrap justify-center gap-4"
        >
          {SUGGESTED_PROMPTS.map((prompt, i) => (
            <button
              key={i}
              onClick={() => handlePromptClick(prompt.label)}
              disabled={loading}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white border border-gray-200 text-sm font-medium text-gray-700 hover:border-emerald-400 hover:bg-emerald-50 hover:text-emerald-800 transition-all shadow-sm disabled:opacity-50 hover:-translate-y-0.5"
            >
              <span className="text-emerald-600">{prompt.icon}</span>
              <span>{prompt.label}</span>
            </button>
          ))}
        </motion.div>

        {/* Stats Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="grid grid-cols-3 gap-6 sm:gap-16 w-full max-w-3xl pt-8 border-t border-gray-200"
        >
          <div className="flex flex-col items-center">
            <div className="text-3xl sm:text-4xl font-black text-gray-900 mb-2">12+</div>
            <div className="text-xs sm:text-sm font-bold text-gray-500 uppercase tracking-widest text-center">Premium<br className="sm:hidden"/> Properties</div>
          </div>
          <div className="flex flex-col items-center">
            <div className="text-3xl sm:text-4xl font-black text-gray-900 mb-2">8</div>
            <div className="text-xs sm:text-sm font-bold text-gray-500 uppercase tracking-widest text-center">Top<br className="sm:hidden"/> Sectors</div>
          </div>
          <div className="flex flex-col items-center">
            <div className="text-3xl sm:text-4xl font-black text-emerald-600 mb-2">AI</div>
            <div className="text-xs sm:text-sm font-bold text-gray-500 uppercase tracking-widest text-center">Smart<br className="sm:hidden"/> Matching</div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}

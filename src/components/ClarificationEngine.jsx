import { useState } from 'react';
import { motion } from 'framer-motion';
import { MessageCircle, Send, SkipForward, Sparkles } from 'lucide-react';

export default function ClarificationEngine({ clarification, onAnswer, onSkip, loading }) {
  const [answer, setAnswer] = useState('');

  if (!clarification) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (answer.trim()) {
      onAnswer(answer.trim());
      setAnswer('');
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.5, type: 'spring' }}
      className="container-app mb-8"
    >
      <div className="max-w-2xl mx-auto">
        <div className="relative bg-white rounded-2xl border-2 border-emerald-200 p-6 shadow-lg shadow-emerald-50">
          {/* Decorative corner */}
          <div className="absolute -top-3 left-6 px-3 py-1 bg-emerald-600 rounded-full flex items-center gap-1.5">
            <Sparkles size={12} className="text-white" />
            <span className="text-xs font-semibold text-white">AI Clarification</span>
          </div>

          {/* AI Avatar + Question */}
          <div className="flex items-start gap-4 mt-2">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-emerald-400 to-emerald-600 flex items-center justify-center flex-shrink-0 shadow-md shadow-emerald-200">
              <MessageCircle size={18} className="text-white" />
            </div>
            <div className="flex-1">
              <p className="text-sm font-semibold text-gray-800 mb-1">
                Just to help me find the best match for you...
              </p>
              <p className="text-base text-gray-700 leading-relaxed">
                {clarification.question}
              </p>
            </div>
          </div>

          {/* Answer input */}
          <form onSubmit={handleSubmit} className="mt-5 flex gap-3">
            <input
              type="text"
              value={answer}
              onChange={(e) => setAnswer(e.target.value)}
              placeholder="Type your preference..."
              className="flex-1 px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-emerald-400 outline-none text-sm transition-colors"
              disabled={loading}
              autoFocus
            />
            <button
              type="submit"
              disabled={!answer.trim() || loading}
              className="px-5 py-3 rounded-xl bg-emerald-600 text-white font-medium hover:bg-emerald-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center gap-2"
            >
              <Send size={16} />
              <span className="hidden sm:inline">Answer</span>
            </button>
            <button
              type="button"
              onClick={onSkip}
              disabled={loading}
              className="px-4 py-3 rounded-xl border-2 border-gray-200 text-gray-500 font-medium hover:border-gray-300 hover:text-gray-700 transition-colors flex items-center gap-2"
            >
              <SkipForward size={16} />
              <span className="hidden sm:inline">Skip</span>
            </button>
          </form>
        </div>
      </div>
    </motion.div>
  );
}
